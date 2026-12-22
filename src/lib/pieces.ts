import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { piecesLocales } from '../data/pieces';
import { parametresLocaux } from '../data/parametres';
import { CATEGORIES } from './types';
import type { Categorie, ParametresSite, Piece } from './types';

/**
 * Couche d'accès aux données — le seul endroit qui sait d'où vient le contenu.
 *
 * - Si SANITY_PROJECT_ID est défini : lecture des pièces et des paramètres
 *   publiés dans Sanity, au moment du build. BÉA publie dans le Studio,
 *   le webhook Netlify reconstruit le site, les nouveautés apparaissent.
 * - Sinon (ou si Sanity est vide / injoignable) : repli sur les données
 *   locales de src/data/, pour que le site build toujours.
 *
 * Les pages appellent getPieces() / getParametresSite() sans se soucier de la source.
 */

const projectId = import.meta.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.SANITY_DATASET || 'production';

const client = projectId
  ? createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: true })
  : null;

const builder = client ? createImageUrlBuilder(client) : null;

interface PieceSanity {
  ref?: string;
  slug?: string;
  nom?: string;
  categorie?: string;
  description?: string;
  prix?: number | null;
  prixPromo?: number | null;
  promoDebut?: string | null;
  promoFin?: string | null;
  nouveaute?: boolean;
  misEnAvant?: boolean;
  disponibilite?: string;
  ordre?: number;
  image?: unknown;
  imageAlt?: string;
}

const FALLBACK_PAR_CATEGORIE: Record<Categorie, string> = {
  Boubous: '/images/placeholders/piece-boubou.svg',
  'Kaftans & ensembles': '/images/placeholders/piece-kaftan.svg',
  Kimonos: '/images/placeholders/piece-kimono.svg',
};

function normaliserCategorie(valeur?: string): Categorie {
  return (CATEGORIES as string[]).includes(valeur ?? '')
    ? (valeur as Categorie)
    : 'Kaftans & ensembles';
}

function versPiece(brut: PieceSanity, index: number): Piece {
  const categorie = normaliserCategorie(brut.categorie);
  const fallback = FALLBACK_PAR_CATEGORIE[categorie];
  let image = fallback;
  if (builder && brut.image) {
    try {
      image = builder.image(brut.image as never).width(1200).auto('format').url();
    } catch {
      image = fallback;
    }
  }
  const disponibilites = ['disponible', 'sur-commande', 'rupture'];
  return {
    ref: brut.ref ?? '',
    slug: brut.slug ?? `piece-${index + 1}`,
    nom: brut.nom ?? 'Pièce BEA',
    categorie,
    description: brut.description ?? '',
    prix: typeof brut.prix === 'number' ? brut.prix : null,
    prixPromo: typeof brut.prixPromo === 'number' ? brut.prixPromo : null,
    promoDebut: brut.promoDebut ?? null,
    promoFin: brut.promoFin ?? null,
    nouveaute: brut.nouveaute ?? false,
    misEnAvant: brut.misEnAvant ?? false,
    disponibilite: disponibilites.includes(brut.disponibilite ?? '')
      ? (brut.disponibilite as Piece['disponibilite'])
      : 'sur-commande',
    ordre: typeof brut.ordre === 'number' ? brut.ordre : index + 1,
    image,
    imageFallback: fallback,
    imageAlt: brut.imageAlt ?? brut.nom ?? 'Pièce BEA',
  };
}

const REQUETE_PIECES = `*[_type == "piece"] | order(ordre asc, _createdAt asc) {
  ref, "slug": slug.current, nom, categorie, description,
  prix, prixPromo, promoDebut, promoFin,
  nouveaute, misEnAvant, disponibilite, ordre, image, imageAlt
}`;

const REQUETE_PARAMETRES = `*[_id == "siteSettings"][0] {
  bandeauPromo { actif, texte, lien }
}`;

let cachePieces: Promise<Piece[]> | null = null;
let cacheParametres: Promise<ParametresSite> | null = null;

export function getPieces(): Promise<Piece[]> {
  cachePieces ??= (async () => {
    if (!client) return piecesLocales;
    try {
      const brutes = await client.fetch<PieceSanity[]>(REQUETE_PIECES);
      if (!brutes?.length) {
        console.warn('[BEA] Sanity ne contient aucune pièce publiée : repli sur les pièces locales.');
        return piecesLocales;
      }
      return brutes.map(versPiece);
    } catch (erreur) {
      console.warn('[BEA] Lecture Sanity impossible, repli sur les pièces locales.', erreur);
      return piecesLocales;
    }
  })();
  return cachePieces;
}

export function getParametresSite(): Promise<ParametresSite> {
  cacheParametres ??= (async () => {
    if (!client) return parametresLocaux;
    try {
      const brut = await client.fetch<ParametresSite | null>(REQUETE_PARAMETRES);
      if (!brut?.bandeauPromo) return parametresLocaux;
      return {
        bandeauPromo: {
          actif: brut.bandeauPromo.actif ?? false,
          texte: brut.bandeauPromo.texte ?? '',
          lien: brut.bandeauPromo.lien ?? null,
        },
      };
    } catch (erreur) {
      console.warn('[BEA] Paramètres Sanity illisibles, repli local.', erreur);
      return parametresLocaux;
    }
  })();
  return cacheParametres;
}
