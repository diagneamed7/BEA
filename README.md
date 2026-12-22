# BEA — Bamba Élégance Africaine (site Astro)

Site vitrine + catalogue de la marque sénégalaise **BEA**, avec commande sur WhatsApp.
**BÉA gère elle-même ses produits et ses promos** depuis Sanity, sans toucher au code
(voir la section « Donner la main à BÉA » plus bas).

- **Stack** : Astro + TypeScript + Tailwind CSS, déployé sur Netlify.
- **Contenu** : Sanity CMS (plan gratuit) quand il est branché ; sinon, les 6 pièces
  locales de démonstration de `src/data/pieces.ts` s'affichent automatiquement,
  pour que le site fonctionne dès maintenant, sans compte Sanity.
- **Commande** : bouton WhatsApp sur chaque pièce, message pré-rempli avec le nom
  et la référence (ex. BEA-006).

## Démarrer en local

Prérequis : Node.js 22.23.4 ou plus récent (Node 24 recommandé).

```bash
npm install
npm run dev        # site en local, http://localhost:4321
npm run build      # build de production dans dist/
npm run preview    # prévisualiser le build
npm run check      # vérification TypeScript / Astro
```

Sans fichier `.env`, le site utilise les pièces locales : c'est normal, et c'est
fait exprès pour présenter le site à BÉA avant même de créer le compte Sanity.

## Copier les photos depuis l'ancien projet

Le squelette attend les photos de l'ancien site dans `public/images/`, avec
exactement ces noms. Tant qu'une photo n'est pas copiée, un placeholder clair
élégant s'affiche à la place (aucune image cassée).

| Fichier à copier | Où le mettre |
|---|---|
| Photo d'ouverture (hero) | `public/images/ouverture.jpg` |
| Photo sur mesure | `public/images/sur-mesure.jpg` |
| BEA-001 Boubou Damier | `public/images/pieces/bea-001-1.jpg` |
| BEA-002 Grand Boubou Brodé | `public/images/pieces/bea-002-1.jpg` |
| BEA-003 Kaftan Capuche Écru | `public/images/pieces/bea-003-1.jpg` |
| BEA-004 Ensemble Motifs Sahel | `public/images/pieces/bea-004-1.jpg` |
| BEA-005 Kimono Imprimé | `public/images/pieces/bea-005-1.jpg` |
| BEA-006 Kimono Indigo | `public/images/pieces/bea-006-1.jpg` |

Si les fichiers de l'ancien projet portent d'autres noms, renomme-les comme
ci-dessus en les copiant. Photos verticales (portrait) de préférence pour les
pièces, et la plus haute résolution possible pour la photo d'ouverture :
c'est elle qui fait l'effet « waouh » en plein écran.

> Deux pièces de l'ancien site (BEA-007 Boubou Cérémonie Crème, BEA-008 Boubou Col
> Cravate) sont gardées, non publiées, dans `archives/photos-non-publiees/`.

> Une fois Sanity branché, BÉA enverra ses photos directement dans le Studio :
> ces fichiers locaux ne serviront plus que pour les pièces de démonstration.

## Modifier le site sans Sanity (en attendant)

- **Numéro WhatsApp, Instagram, slogan, devise** : un seul fichier,
  `src/config/site.ts`.
- **Ajouter une pièce en local** : ajouter un objet dans `src/data/pieces.ts`
  (copier une pièce existante, changer ref, slug, nom, catégorie, image…).
  La fiche `/piece/<slug>` est générée automatiquement.
- **Ajouter les prix** : mettre le prix dans le champ `prix` de la pièce
  (ex. `prix: 45000`). Tant que `prix` vaut `null`, le site affiche
  « Prix sur demande ». **Ne jamais inventer un prix** : attendre les tarifs de BÉA.
- **Promo en local** : remplir `prixPromo`, et si besoin `promoDebut` / `promoFin`
  (dates ISO, ex. `'2026-12-24T00:00:00'`). Le prix barré, le prix promo et le
  badge « -X % » s'affichent uniquement pendant la période, et disparaissent
  tout seuls après la date de fin, même sans rebuild.

## Donner la main à BÉA (Sanity, pas à pas)

Objectif : BÉA ajoute, modifie, retire ses pièces, change photos et prix, lance
des promos avec dates et active le bandeau promo du site — depuis une interface
simple, avec son e-mail, **sans compte GitHub et sans code**.

### Ce qui est déjà codé dans ce projet

- Les schémas Sanity prêts à l'emploi, libellés en français simple :
  `sanity/schemaTypes/piece.ts` (nom, référence, photo, prix, prix promo,
  dates de promo, nouveauté, mise en avant, disponibilité, ordre) et
  `sanity/schemaTypes/siteSettings.ts` (bandeau promo du site).
- La configuration du Studio : `sanity.config.ts` et `sanity.cli.ts`.
- La lecture du contenu Sanity au build, avec repli automatique sur les pièces
  locales si Sanity n'est pas configuré, vide ou injoignable :
  `src/lib/pieces.ts` (les pages ne savent pas d'où viennent les données).

### Ce qu'il reste à faire par Mouhamed (une seule fois, ~30 minutes)

1. **Créer le compte et le projet Sanity (gratuit)**
   - Aller sur https://www.sanity.io et créer un compte (avec ton e-mail).
   - Créer un projet, par exemple « BEA », avec un dataset nommé `production`.
   - Noter le **Project ID** (visible dans le tableau de bord du projet).
   - Le plan gratuit suffit largement pour ce site.
2. **Brancher le projet en local**
   - Copier `.env.example` en `.env` et remplir :
     `SANITY_PROJECT_ID`, `SANITY_STUDIO_PROJECT_ID` (le même ID),
     `SANITY_DATASET=production`, `SANITY_STUDIO_DATASET=production`.
   - Lancer `npm run dev` : le site lit maintenant Sanity. Tant qu'aucune pièce
     n'est publiée dans Sanity, les pièces locales de démonstration restent affichées.
3. **Déployer le Studio (l'interface de BÉA)**
   - `npm run studio:deploy`
   - Le Studio sera hébergé gratuitement par Sanity, par exemple sur
     `https://bea-bamba.sanity.studio` (nom réglable dans `sanity.cli.ts`,
     `studioHost`). C'est ce lien que tu donneras à BÉA.
   - Pour tester le Studio en local avant : `npm run studio:dev`.
4. **Inviter BÉA**
   - Dans https://www.sanity.io/manage, ouvrir le projet, onglet « Members »,
     inviter l'e-mail de BÉA avec le rôle **Editor**.
   - Elle accepte l'invitation, crée son mot de passe, et se connecte au Studio.
     Aucun compte GitHub nécessaire.
5. **Saisir les vraies pièces dans le Studio**
   - Créer les 6 pièces (ou laisser BÉA le faire avec le mini-guide ci-dessous),
     avec photos et prix réels. Publier chaque pièce (bouton « Publish »).
   - Dès qu'au moins une pièce est publiée, le site utilise Sanity et les pièces
     locales de démonstration disparaissent.
6. **Variables d'environnement sur Netlify**
   - Netlify > ton site > Site configuration > Environment variables, ajouter :
     `SANITY_PROJECT_ID`, `SANITY_DATASET=production`, et `SITE_URL`
     (le domaine final, ex. `https://bea-bamba.com`, quand il sera connu).
   - Redéployer le site une fois pour vérifier que le contenu Sanity s'affiche.
7. **Webhook : chaque publication reconstruit le site**
   - Netlify > Site configuration > Build & deploy > Build hooks :
     créer un hook nommé par exemple « Sanity », copier son URL.
   - Sanity > https://www.sanity.io/manage > ton projet > API > Webhooks :
     créer un webhook avec cette URL, déclenché sur création, mise à jour et
     suppression de documents (tous les types, ou au minimum `piece` et
     `siteSettings`).
   - Résultat : BÉA clique « Publish », Netlify reconstruit le site en
     1 à 2 minutes, la nouveauté est en ligne. Elle n'a rien d'autre à faire.

### Mini-guide à transmettre à BÉA

> **Gérer tes produits sur le site**
>
> 1. Va sur le lien du Studio que Mouhamed t'a envoyé et connecte-toi.
> 2. **Ajouter une pièce** : menu « Pièces » → bouton de création → remplis le
>    nom, la référence (ex. BEA-007), clique « Generate » pour l'adresse de la
>    page, choisis la catégorie, envoie la photo, écris la description et le prix.
>    Clique **Publish** : la pièce apparaît sur le site en 1 à 2 minutes.
> 3. **Modifier** : clique sur la pièce, change ce que tu veux (photo, prix,
>    description…), puis **Publish**.
> 4. **Retirer une pièce** : ouvre-la, menu « … » → **Delete**, ou mets sa
>    disponibilité sur « Rupture de stock » si elle revient bientôt.
> 5. **Lancer une promo** : sur la pièce, remplis « Prix promo » (inférieur au
>    prix normal), et si tu veux, les dates de début et de fin. Le site affiche
>    le prix barré et le badge « -X % » uniquement pendant la promo, puis tout
>    disparaît tout seul à la date de fin.
> 6. **Bandeau promo du site** : menu « Paramètres du site » → écris le texte
>    (ex. « -20 % sur les kimonos jusqu'à dimanche ! »), active « Afficher le
>    bandeau », **Publish**. Désactive-le quand la promo est finie.
> 7. **Mettre une pièce en avant** : coche « Mettre en avant sur la page
>    d'accueil ». **Nouveauté** : coche la case du même nom pour le badge « Nouveau ».
> 8. Tant que tu n'as pas cliqué **Publish**, rien ne change sur le site :
>    tu peux préparer tes modifications tranquillement.

## Déployer sur Netlify

Le fichier `netlify.toml` est déjà configuré (commande `npm run build`,
dossier publié `dist`, Node 24).

- **Via Git** (recommandé) : pousser le projet sur GitHub, puis Netlify >
  Add new site > Import an existing project. Chaque push redéploie.
- **En manuel** : `npm run build`, puis glisser le dossier `dist/` dans Netlify.
  (Dans ce cas, le webhook Sanity ne pourra pas reconstruire le site tout seul :
  préfère la méthode Git pour que BÉA soit vraiment autonome.)

Penser à ajouter les variables d'environnement Netlify (étape 6 ci-dessus).

## Arborescence

```
bea-astro/
├── astro.config.mjs          # Astro + Tailwind (plugin Vite), SITE_URL
├── netlify.toml              # déploiement Netlify
├── sanity.config.ts          # Studio Sanity (interface de BÉA)
├── sanity.cli.ts             # déploiement du Studio
├── sanity/schemaTypes/       # schémas : piece.ts, siteSettings.ts
├── public/images/            # photos (à copier) + placeholders/
└── src/
    ├── config/site.ts        # nom, WhatsApp, Instagram, devise — 1 seul endroit
    ├── data/pieces.ts        # 6 pièces locales de repli / démonstration
    ├── data/parametres.ts    # bandeau promo local de repli
    ├── lib/pieces.ts         # lecture Sanity ou repli local (source unique)
    ├── lib/promo.ts          # promo active ? badge -X %, disponibilités
    ├── lib/types.ts          # types Piece, ParametresSite…
    ├── components/           # Header, Footer, Hero, PieceCard, Prix, WhatsAppButton
    ├── layouts/BaseLayout.astro  # SEO/Open Graph, bandeau promo, scripts
    └── pages/                # index, collection, piece/[slug], sur-mesure, la-maison, 404
```

## Palette (direction claire « marron doré », définie par BÉA)

Déclarée une seule fois, dans `src/styles/global.css` (`@theme`).

| Token | Couleur | Rôle |
|---|---|---|
| `blanc` | `#FFFFFF` | en-tête, cartes, champs, texte des boutons pleins |
| `creme` | `#F8F1E4` | fond du site |
| `sable` | `#EAD7B0` | pied de page, bandes |
| `or` | `#9A6B27` | or caramel du logo : détails, filets, losanges |
| `or-clair` | `#D9B46A` | **uniquement** sur la photo d'ouverture (`Hero.astro`) |
| `or-texte` | `#7C5418` | petits libellés dorés |
| `marron` | `#6B4423` | certains titres |
| `marron-fonce` | `#34210F` | titres, texte principal, boutons pleins |
| `texte` | `#5A4632` | texte secondaire |
| `ligne` | `#E3CFA6` | filets fins |
| `ligne-forte` | `#C9AE7C` | bordures de champs, séparateurs |

- Ne jamais revenir à un design sombre. Seul voile sombre autorisé : le dégradé
  `marron-fonce` sur la photo d'ouverture, pour la lisibilité.
- Sur cette photo, les boutons sont crème (un bouton marron foncé y serait invisible).

## Règles du projet

- **Aucun prix inventé.** Prix inconnu = `null` = « Prix sur demande ».
- Commande uniquement via WhatsApp, message pré-rempli avec nom + référence.
- Site en français, mobile d'abord, design clair « marron doré » éditorial.
- BÉA doit pouvoir tout gérer (produits, promos, bandeau) sans code :
  toute nouvelle fonctionnalité de contenu passe par Sanity.
