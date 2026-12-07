# Ohmio — consignes pour les agents

## Projet
Site vitrine d'Ohmio (électricien, Wallonie et Flandre). Next.js 16 + Vercel + Supabase. Voir README.md.

## Règles
- Le design suit le design system Ohmio (README.md, section Références) : couleurs, typographies, icônes. Ne pas inventer de couleur ni redessiner le logo ; les fichiers sont dans `public/`.
- Le vert `volt` (#2BD97C) n'est jamais utilisé pour du texte sur fond clair.
- Chaque page service × ville doit avoir un contenu réellement unique (prix locaux, réglementation régionale, FAQ). Pas de pages dupliquées en masse.
- Aucune donnée inventée : prix, délais, mentions légales et avis restent entre crochets tant que Maxance ne les a pas fournis.
- Textes en FR et NL, vouvoiement, relus par un humain avant publication.
- Secrets : uniquement dans les variables d'environnement Vercel et Supabase, jamais dans le code ni dans le chat.
- Toute nouvelle table Supabase a la RLS activée.

## Commandes
- `npm run dev`, `npm run build`, `npm run typecheck`
- Migrations : `supabase/migrations/`, appliquées avec `npx supabase db push`
