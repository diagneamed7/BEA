import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemaTypes';

/**
 * Configuration du Studio Sanity : l'interface où BÉA gère ses produits.
 * Déployer avec : npm run studio:deploy
 * (voir README, section « Donner la main à BÉA »)
 */
export default defineConfig({
  name: 'bea',
  title: 'BEA — Bamba Élégance Africaine',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'a-remplacer-par-votre-project-id',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Contenu du site')
          .items([
            S.listItem()
              .title('Pièces')
              .child(S.documentTypeList('piece').title('Pièces')),
            S.divider(),
            S.listItem()
              .title('Paramètres du site')
              .id('siteSettings')
              .child(
                S.document().schemaType('siteSettings').documentId('siteSettings'),
              ),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    // Empêche de créer plusieurs documents « Paramètres du site ».
    templates: (templates) => templates.filter((t) => t.id !== 'siteSettings'),
  },
});
