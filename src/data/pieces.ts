import type { Piece } from '../lib/types';

/**
 * Pièces locales de démonstration / repli.
 *
 * Elles s'affichent tant que Sanity n'est pas branché (variables
 * SANITY_PROJECT_ID absentes), pour que le site build et se présente
 * à la cliente dès maintenant. Dès que Sanity est configuré et contient
 * au moins une pièce publiée, ce fichier n'est plus utilisé.
 *
 * Prix : tous à null car aucun prix n'est connu. Ne jamais inventer de prix.
 * Photos : fichiers attendus dans public/images/pieces/ (voir README).
 * Tant qu'une photo n'est pas copiée, le placeholder de sa catégorie s'affiche.
 */
export const piecesLocales: Piece[] = [
  {
    ref: 'BEA-001',
    slug: 'boubou-damier',
    nom: 'Boubou Damier',
    categorie: 'Boubous',
    description:
      "Un grand boubou bicolore où la bande brodée descend du col jusqu'à l'ourlet. Le damier en bas de panneau est réalisé point par point : deux jours de travail pour cette seule finition. Porté ici avec un pantalon assorti. Matière : tissu tissé main, empiècements rayés et motif damier.",
    prix: null,
    prixPromo: null,
    promoDebut: null,
    promoFin: null,
    nouveaute: false,
    misEnAvant: true,
    disponibilite: 'sur-commande',
    ordre: 1,
    image: '/images/pieces/bea-001-1.jpg',
    imageFallback: '/images/placeholders/piece-boubou.svg',
    imageAlt: 'Boubou Damier BEA',
  },
  {
    ref: 'BEA-002',
    slug: 'grand-boubou-brode',
    nom: 'Grand Boubou Brodé',
    categorie: 'Boubous',
    description:
      "Le plastron brodé main sur fond noir, avec des bordures dentelées argent sur les manches et l'ourlet. Une pièce de cérémonie qui se porte avec un foulard assorti. Matière : coton noir, broderie plastron et bordures argent.",
    prix: null,
    prixPromo: null,
    promoDebut: null,
    promoFin: null,
    nouveaute: false,
    misEnAvant: true,
    disponibilite: 'sur-commande',
    ordre: 2,
    image: '/images/pieces/bea-002-1.jpg',
    imageFallback: '/images/placeholders/piece-boubou.svg',
    imageAlt: 'Grand Boubou Brodé BEA',
  },
  {
    ref: 'BEA-003',
    slug: 'kaftan-capuche-ecru',
    nom: 'Kaftan Capuche Écru',
    categorie: 'Kaftans & ensembles',
    description:
      "Une coupe courte et large, à capuche, avec l'emblème BEA brodé sur la poitrine. La version contemporaine du kaftan, pensée pour tous les jours. Matière : coton gaufré écru, capuche, emblème brodé.",
    prix: null,
    prixPromo: null,
    promoDebut: null,
    promoFin: null,
    nouveaute: false,
    misEnAvant: false,
    disponibilite: 'sur-commande',
    ordre: 3,
    image: '/images/pieces/bea-003-1.jpg',
    imageFallback: '/images/placeholders/piece-kaftan.svg',
    imageAlt: 'Kaftan Capuche Écru BEA',
  },
  {
    ref: 'BEA-004',
    slug: 'ensemble-motifs-sahel',
    nom: 'Ensemble Motifs Sahel',
    categorie: 'Kaftans & ensembles',
    description:
      "Motifs géométriques répétés sur toute la pièce, coupe volontairement ample, manches trois-quarts. Se porte avec un saroual noir ou un pantalon droit. Matière : tissu à motifs géométriques, coupe ample, capuche.",
    prix: null,
    prixPromo: null,
    promoDebut: null,
    promoFin: null,
    nouveaute: false,
    misEnAvant: false,
    disponibilite: 'sur-commande',
    ordre: 4,
    image: '/images/pieces/bea-004-1.jpg',
    imageFallback: '/images/placeholders/piece-kaftan.svg',
    imageAlt: 'Ensemble Motifs Sahel BEA',
  },
  {
    ref: 'BEA-005',
    slug: 'kimono-imprime',
    nom: 'Kimono Imprimé',
    categorie: 'Kimonos',
    description:
      "Un kimono ouvert en soie imprimée, bordé de bandes tissées colorées. Se jette sur un ensemble sombre pour transformer une tenue simple. Matière : soie imprimée, bandes tissées, doublure unie.",
    prix: null,
    prixPromo: null,
    promoDebut: null,
    promoFin: null,
    nouveaute: false,
    misEnAvant: false,
    disponibilite: 'sur-commande',
    ordre: 5,
    image: '/images/pieces/bea-005-1.jpg',
    imageFallback: '/images/placeholders/piece-kimono.svg',
    imageAlt: 'Kimono Imprimé BEA',
  },
  {
    ref: 'BEA-006',
    slug: 'kimono-indigo',
    nom: 'Kimono Indigo',
    categorie: 'Kimonos',
    description:
      "Teinture indigo aux nuances irrégulières : chaque pièce est unique. Les rubans de finition et la ceinture se nouent selon le tombé recherché. Matière : teinture indigo, finitions rubans, ceinture nouée.",
    prix: null,
    prixPromo: null,
    promoDebut: null,
    promoFin: null,
    nouveaute: false,
    misEnAvant: true,
    disponibilite: 'sur-commande',
    ordre: 6,
    image: '/images/pieces/bea-006-1.jpg',
    imageFallback: '/images/placeholders/piece-kimono.svg',
    imageAlt: 'Kimono Indigo BEA',
  },
];
