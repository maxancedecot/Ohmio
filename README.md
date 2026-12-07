# Ohmio — site vitrine

Site d'Ohmio, électricité générale et mise en conformité en Wallonie et en Flandre. Une page par service et par ville, en français et en néerlandais, avec un formulaire de devis qui enregistre chaque demande et sa source dans Supabase.

## Stack
- **Next.js 16** (App Router, TypeScript), pages générées à la compilation
- **Vercel** pour l'hébergement et les déploiements
- **Supabase** pour la base de données (demandes de devis, puis back-office)
- **Cloudflare Turnstile** contre le spam du formulaire (optionnel en développement)

## Démarrer en local
```bash
npm install
cp .env.example .env.local   # puis remplir les valeurs
npm run dev                   # http://localhost:3000
```

## Variables d'environnement
Voir `.env.example`. En production, elles se règlent dans Vercel (Project Settings > Environment Variables). La clé `SUPABASE_SERVICE_ROLE_KEY` ne doit jamais être exposée côté client ni committée.

## Base de données (Supabase)
Les migrations sont dans `supabase/migrations/`.
```bash
npx supabase link --project-ref <ref>
npx supabase db push
```
La table `demandes` a la sécurité par ligne (RLS) activée sans accès public : seul le serveur écrit, via `/api/leads`.

## Déployer sur Vercel
1. Importer ce dépôt dans Vercel (framework détecté : Next.js).
2. Renseigner les variables d'environnement.
3. Chaque push sur `main` déploie la production ; chaque branche a son aperçu.

## Contenu
- Services, villes et textes : `src/content/data.ts`. Ajouter une ville ou un service crée automatiquement toutes ses pages et l'ajoute au sitemap.
- Les valeurs entre crochets (`[VOTRE PRIX]`, `[DÉLAI]`, `[NUMÉRO BCE]`) sont à compléter. Ne jamais inventer un prix, un délai ou une mention légale.

## Structure
```
src/app/[lang]/page.tsx                    Accueil FR / NL
src/app/[lang]/[service]/[ville]/page.tsx  Pages service × ville
src/app/api/leads/route.ts                 Réception des demandes de devis
src/components/                            En-tête, pied de page, carte de service, formulaire
src/content/data.ts                        Services, villes, textes FR / NL
src/styles/globals.css                     Tokens du design system Ohmio
public/                                    Logos, favicon, icônes métier
supabase/migrations/                       Schéma de la base
```

## Références
- Design system Ohmio : https://claude.ai/artifact/SZFh3QihQjNpnAygZkbUXJ
- Brief maître : https://claude.ai/artifact/2jkbBtmVVMSLd57YCw5D7V
- Brief vitrine et marketing : https://claude.ai/artifact/TKabRbUrKk2HX591pCcifR
- Brief back-office : https://claude.ai/artifact/U8sV94S7EVK25uZnPNd6qz
