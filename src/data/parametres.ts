import type { ParametresSite } from '../lib/types';

/**
 * Paramètres locaux de repli (utilisés sans Sanity).
 * Le bandeau promo est désactivé par défaut : BÉA l'activera depuis Sanity,
 * ou en passant actif à true ici en attendant.
 */
export const parametresLocaux: ParametresSite = {
  bandeauPromo: {
    actif: false,
    texte: '',
    lien: null,
  },
};
