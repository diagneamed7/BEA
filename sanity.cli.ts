import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'a-remplacer-par-votre-project-id',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  // Nom d'hôte du Studio hébergé : https://bea-bamba.sanity.studio
  // (à ajuster si le nom est déjà pris, Sanity le signalera au déploiement)
  studioHost: 'bea-bamba',
});
