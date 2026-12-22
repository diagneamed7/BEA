/**
 * Configuration du site BEA — LE seul endroit à modifier pour le nom,
 * le numéro WhatsApp, les réseaux sociaux et la devise.
 *
 * Les produits et le bandeau promo, eux, se gèrent dans Sanity (voir README).
 * Sans compte Sanity, ce sont les données locales de src/data/ qui sont utilisées.
 */
export const site = {
  nom: 'BEA',
  nomComplet: 'BEA — Bamba Élégance Africaine',
  slogan: 'Tradition revisited, modern attitude',
  sloganLong: 'Tradition revisited, modern attitude, from Senegal to the world',
  description:
    "BEA, Bamba Élégance Africaine : des vêtements qui racontent une histoire, coupés, brodés et assemblés à la main, à vos mesures. Tradition africaine revisitée, du Sénégal vers le monde.",

  // Numéro WhatsApp de commande (format international, chiffres uniquement pour wa.me)
  whatsappNumero: '221772524984',
  whatsappAffichage: '+221 77 252 49 84',
  // Lien WhatsApp de la bio Instagram (secours / contact général)
  whatsappBio: 'https://wa.me/message/LIKC2LNJK46OH1',

  instagram: 'https://www.instagram.com/bea_bambaeleganceafricaine/',
  instagramPseudo: '@bea_bambaeleganceafricaine',
  tiktok: 'https://www.tiktok.com/@bambaeleganceafricaine',
  facebook: 'https://www.facebook.com/share/1GGdEbryMR/',
  // Lien de l'interview. null = lien masqué. L'ancien lien (youtu.be/AgNiCB0Pqas)
  // affiche « Cette vidéo n'est pas disponible » : remettre une adresse valide ici.
  interviewYoutube: null as string | null,

  // Devise affichée quand un prix est renseigné (dans Sanity ou en local).
  // Changer ici si BÉA affiche ses prix en euros par exemple : devise: '€'
  devise: 'FCFA',

  // Logo officiel (Logo BEA Version 3). Jamais recoloré, étiré, ni surchargé d'effet.
  logo: '/images/logo-bea.svg',

  // Photos principales attendues dans public/images/ (voir README).
  // Tant qu'elles ne sont pas copiées, un placeholder élégant s'affiche.
  imageHero: '/images/ouverture.jpg',
  imageHeroFallback: '/images/placeholders/hero.svg',
  imageSurMesure: '/images/sur-mesure.jpg',
  imageSurMesureFallback: '/images/placeholders/sur-mesure.svg',
} as const;

/** Lien WhatsApp avec message pré-rempli. */
export function lienWhatsApp(message: string): string {
  return `https://wa.me/${site.whatsappNumero}?text=${encodeURIComponent(message)}`;
}

/** Message de commande pré-rempli pour une pièce. */
export function messageCommande(nom: string, ref: string): string {
  return `Bonjour BEA, je suis intéressé(e) par la pièce ${nom} (${ref}). Pouvez-vous me donner le prix et les informations pour commander ?`;
}

/** Affiche un prix, ou « Prix sur demande » si aucun prix n'est connu. */
export function formaterPrix(prix: number | null | undefined): string {
  if (prix === null || prix === undefined) return 'Prix sur demande';
  return `${prix.toLocaleString('fr-FR')} ${site.devise}`;
}
