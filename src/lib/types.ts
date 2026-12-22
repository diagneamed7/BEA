export type Categorie = 'Boubous' | 'Kaftans & ensembles' | 'Kimonos';

export const CATEGORIES: Categorie[] = ['Boubous', 'Kaftans & ensembles', 'Kimonos'];

export type Disponibilite = 'disponible' | 'sur-commande' | 'rupture';

export interface Piece {
  /** Référence produit, ex. BEA-001 */
  ref: string;
  slug: string;
  nom: string;
  categorie: Categorie;
  description: string;
  /** Prix normal. null = inconnu, on affiche « Prix sur demande ». Ne jamais inventer. */
  prix: number | null;
  /** Prix promo. null = pas de promo. */
  prixPromo: number | null;
  /** Début de la promo (ISO). null = dès maintenant. */
  promoDebut: string | null;
  /** Fin de la promo (ISO). null = sans date de fin. */
  promoFin: string | null;
  nouveaute: boolean;
  misEnAvant: boolean;
  disponibilite: Disponibilite;
  /** Ordre d'affichage dans la collection (petit = en premier). */
  ordre: number;
  image: string;
  imageFallback: string;
  imageAlt: string;
}

export interface ParametresSite {
  bandeauPromo: {
    actif: boolean;
    texte: string;
    lien: string | null;
  };
}
