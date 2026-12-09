# Ohmio — consignes pour les agents

## Projet
Site vitrine et futur back-office d'Ohmio (électricien, Wallonie et Flandre, siège à Maulde, Tournai). Next.js 16 (App Router) + Vercel + Supabase. Commence par lire `docs/HANDOFF.md`, puis le brief qui concerne ta tâche dans `docs/briefs/`.

## Documents de référence
- `docs/HANDOFF.md` : état actuel, décisions prises, prochaines étapes.
- `docs/briefs/01-brief-maitre.md` : vue d'ensemble, phases, règles d'autonomie.
- `docs/briefs/03-brief-back-office.md` : modèle de données, pipeline, attribution, automatisations, agents. Référence pour tout le back-end.
- `docs/briefs/02-brief-site-vitrine-et-marketing.md`, `04-brief-agents-immobiliers.md`, `05-brief-campagnes-par-canal.md`, `06-skill-visuels-publicitaires.md`.
- `docs/design-system/README.md` et `tokens.json` : couleurs, typos, règles du logo.

## Règles
- Le design suit le design system Ohmio : couleurs, typographies, icônes (`public/icons/`). Ne pas inventer de couleur ni redessiner le logo ; les fichiers sont dans `public/`.
- Le vert `volt` (#2BD97C) n'est jamais utilisé pour du texte sur fond clair (utiliser `volt-700` #13804A).
- Chaque page service × ville doit avoir un contenu réellement unique (prix locaux, réglementation régionale, FAQ). Pas de pages dupliquées en masse.
- Aucune donnée inventée : prix, délais, mentions légales et avis restent entre crochets (ex. [VOTRE PRIX], [DÉLAI]) tant que Maxance ne les a pas fournis.
- Textes en FR et NL, vouvoiement (« u » en néerlandais), relus par un humain avant publication.
- Secrets : uniquement dans les variables d'environnement Vercel et Supabase, jamais dans le code, les journaux ni le chat.
- Toute nouvelle table Supabase a la RLS activée. La clé service role reste côté serveur.
- Back-office : aucun devis, prix ou facture n'est envoyé à un client sans validation humaine ; chaque envoi (mail, SMS, Billit) et chaque action d'agent est journalisé.
- Pas de n8n : les automatisations sont codées (Edge Functions, déclencheurs, pg_cron).
- Coordonnées de l'entreprise : uniquement via `src/content/company.ts`.

## Commandes
- `npm install` (le lockfile n'est pas encore versionné : le générer et le committer)
- `npm run dev`, `npm run build`, `npm run typecheck`
- Migrations : `supabase/migrations/`, appliquées avec `npx supabase db push`
