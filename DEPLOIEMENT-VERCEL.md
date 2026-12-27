# Déployer le portfolio sur Vercel

Cette version est configurée pour un déploiement Next.js standard sur Vercel.

1. Envoyer le contenu de ce dossier dans un dépôt GitHub.
2. Sur https://vercel.com/new, importer ce dépôt.
3. Laisser Vercel détecter le framework **Next.js**.
4. Garder les réglages par défaut :
   - Root Directory : `./`
   - Build Command : `next build` (ou `npm run build`)
   - Output Directory : réglage automatique de Vercel (`.next`)
   - Install Command : `npm install` / détection automatique
5. Cliquer sur **Deploy**.

Après connexion du dépôt, chaque `git push` sur la branche de production déclenchera un nouveau déploiement.
