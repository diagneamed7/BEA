import { defineField, defineType } from 'sanity';

/**
 * Paramètres du site (document unique) : le bandeau promo en haut du site.
 * BÉA l'active pendant une promotion, le désactive après.
 */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Paramètres du site',
  type: 'document',
  fields: [
    defineField({
      name: 'bandeauPromo',
      title: 'Bandeau promo (en haut du site)',
      type: 'object',
      fields: [
        defineField({
          name: 'actif',
          title: 'Afficher le bandeau',
          type: 'boolean',
          initialValue: false,
        }),
        defineField({
          name: 'texte',
          title: 'Texte du bandeau',
          type: 'string',
          description: 'Ex. : -20 % sur les kimonos jusqu\'à dimanche !',
        }),
        defineField({
          name: 'lien',
          title: 'Lien quand on clique (optionnel)',
          type: 'string',
          description: 'Ex. : /collection',
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Paramètres du site' }),
  },
});
