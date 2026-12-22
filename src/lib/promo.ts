import type { Piece } from './types';

/** Une promo n'existe que si prix et prix promo sont renseignés et cohérents. */
export function aUnePromo(piece: Piece): boolean {
  return (
    piece.prix !== null &&
    piece.prixPromo !== null &&
    piece.prixPromo > 0 &&
    piece.prixPromo < piece.prix
  );
}

/**
 * La promo est-elle active à la date donnée ?
 * Vérifiée au build, puis revérifiée côté navigateur (voir BaseLayout)
 * pour qu'une promo expirée disparaisse même sans rebuild du site.
 */
export function promoActive(piece: Piece, maintenant: Date = new Date()): boolean {
  if (!aUnePromo(piece)) return false;
  if (piece.promoDebut && maintenant < new Date(piece.promoDebut)) return false;
  if (piece.promoFin && maintenant > new Date(piece.promoFin)) return false;
  return true;
}

/** Pourcentage de réduction arrondi, ex. 25 pour -25 %. null si pas de promo. */
export function pourcentagePromo(piece: Piece): number | null {
  if (!aUnePromo(piece)) return null;
  return Math.round((1 - (piece.prixPromo as number) / (piece.prix as number)) * 100);
}

export const LIBELLES_DISPONIBILITE: Record<Piece['disponibilite'], string> = {
  disponible: 'Disponible',
  'sur-commande': 'Sur commande',
  rupture: 'Rupture de stock',
};
