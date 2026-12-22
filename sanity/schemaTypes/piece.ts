import { defineField, defineType } from 'sanity';

/**
 * Schéma « Pièce » : ce que BÉA remplit dans le Studio pour chaque produit.
 * Libellés en français simple, pensés pour une non-technicienne.
 */
export const piece = defineType({
  name: 'piece',
  title: 'Pièce',
  type: 'document',
  fields: [
    defineField({
      name: 'nom',
      title: 'Nom de la pièce',
      type: 'string',
      description: 'Ex. : Kimono Indigo',
      validation: (rule) => rule.required().error('Le nom est obligatoire.'),
    }),
    defineField({
      name: 'ref',
      title: 'Référence',
      type: 'string',
      description: 'Ex. : BEA-006. Elle apparaît dans le message WhatsApp de commande.',
      validation: (rule) => rule.required().error('La référence est obligatoire.'),
    }),
    defineField({
      name: 'slug',
      title: 'Adresse de la page',
      type: 'slug',
      description: 'Cliquez sur « Generate » pour la créer à partir du nom. Ne plus la changer ensuite.',
      options: { source: 'nom', maxLength: 80 },
      validation: (rule) => rule.required().error("L'adresse de la page est obligatoire."),
    }),
    defineField({
      name: 'categorie',
      title: 'Catégorie',
      type: 'string',
      options: {
        list: [
          { title: 'Boubous', value: 'Boubous' },
          { title: 'Kaftans & ensembles', value: 'Kaftans & ensembles' },
          { title: 'Kimonos', value: 'Kimonos' },
        ],
        layout: 'radio',
      },
      initialValue: 'Kimonos',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Photo de la pièce',
      type: 'image',
      description: 'Photo verticale de préférence (format portrait).',
      options: { hotspot: true },
    }),
    defineField({
      name: 'imageAlt',
      title: 'Description de la photo (pour Google)',
      type: 'string',
      description: 'Ex. : Kimono indigo porté, vue de face. Optionnel.',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Quelques phrases sur la pièce : matière, coupe, occasion…',
    }),
    defineField({
      name: 'prix',
      title: 'Prix',
      type: 'number',
      description: 'Laisser vide pour afficher « Prix sur demande ».',
      validation: (rule) => rule.min(0).error('Le prix ne peut pas être négatif.'),
    }),
    defineField({
      name: 'prixPromo',
      title: 'Prix promo',
      type: 'number',
      description: 'Laisser vide s\'il n\'y a pas de promo. Doit être inférieur au prix normal.',
      validation: (rule) =>
        rule.custom((valeur, contexte) => {
          if (valeur === undefined || valeur === null) return true;
          const prix = (contexte.document as { prix?: number } | undefined)?.prix;
          if (typeof prix === 'number' && valeur >= prix) {
            return 'Le prix promo doit être inférieur au prix normal.';
          }
          return true;
        }),
    }),
    defineField({
      name: 'promoDebut',
      title: 'Début de la promo',
      type: 'datetime',
      description: 'Optionnel. Avant cette date, la promo ne s\'affiche pas.',
    }),
    defineField({
      name: 'promoFin',
      title: 'Fin de la promo',
      type: 'datetime',
      description: 'Optionnel. Après cette date, la promo disparaît toute seule du site.',
    }),
    defineField({
      name: 'nouveaute',
      title: 'Nouveauté',
      type: 'boolean',
      description: 'Affiche un badge « Nouveau » sur la pièce.',
      initialValue: false,
    }),
    defineField({
      name: 'misEnAvant',
      title: 'Mettre en avant sur la page d\'accueil',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'disponibilite',
      title: 'Disponibilité',
      type: 'string',
      options: {
        list: [
          { title: 'Disponible', value: 'disponible' },
          { title: 'Sur commande', value: 'sur-commande' },
          { title: 'Rupture de stock', value: 'rupture' },
        ],
        layout: 'radio',
      },
      initialValue: 'sur-commande',
    }),
    defineField({
      name: 'ordre',
      title: 'Ordre d\'affichage',
      type: 'number',
      description: 'Petit chiffre = affiché en premier dans la collection. Ex. : 1, 2, 3…',
      initialValue: 10,
    }),
  ],
  preview: {
    select: { title: 'nom', subtitle: 'ref', media: 'image' },
  },
});
