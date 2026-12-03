# MPONZI — Landing page Next.js

Landing page responsive en français, construite avec Next.js App Router, React, TypeScript et CSS personnalisé.

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Construire pour la production

```bash
npm run build
npm start
```

## Personnalisation

- Couleurs : variables CSS dans `app/globals.css` (`--blue`, `--gold`).
- Texte et sections : `app/page.tsx`.
- Visuel du panier : `public/panier-mponzi.png`.
- Coordonnées : remplacer `contact@mponzi.com` dans `app/page.tsx` par l'adresse officielle avant publication.

## Périmètre présenté

La page décrit le lancement actuel : mini-sites vendeurs, catalogue, commandes, alertes dans le tableau de bord et sur WhatsApp, paiement directement auprès du vendeur. Elle ne présente pas la marketplace ni le paiement en ligne comme des fonctionnalités déjà disponibles.
