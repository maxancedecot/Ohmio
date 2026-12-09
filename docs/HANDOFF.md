# Passation — état du projet Ohmio (9 décembre 2026)

Ce document reprend tout ce qui a été fait dans Claude (chat) pour qu'on puisse continuer dans Claude Code : le site vitrine et le back-end.

## Entreprise
- Ohmio, électricien. TVA BE 0677.933.295.
- Rue des Petits Bois 14, 7534 Maulde (Tournai). +32 456 25 56 03. info@ohmio.be.
- Zones : Hainaut occidental (FR) et Flandre occidentale et orientale (NL).
- Ces coordonnées sont dans `src/content/company.ts` (surchargées par les variables `NEXT_PUBLIC_COMPANY_*`). L'adresse doit rester celle du siège à la BCE.

## Ce qui existe dans ce dépôt
- Site vitrine Next.js 16, FR et NL (`src/app/[lang]/`) : accueil, 170 pages service × ville générées depuis `src/content/data.ts` (10 services, 16 villes), mentions légales, sitemap, robots.
- Design mobile d'abord (inspiration Revolut) : héros, carrousel de services, étapes, bloc agents immobiliers, zones, formulaire de devis, barre d'action fixe sur mobile.
- Formulaire de devis → `POST /api/leads` (validation zod 4, UTM, consentements séparés, Turnstile optionnel) → table Supabase `demandes`.
- Migration `supabase/migrations/20261207000000_init.sql` : table `demandes`, enum `statut_demande`, RLS activée.
- Marque : logos et icônes dans `public/`, design system dans `docs/design-system/`.
- Briefs complets dans `docs/briefs/`.

## Pas encore fait
- Projet Vercel non relié, projet Supabase non créé, migration non appliquée, variables d'environnement non saisies (voir `.env.example`).
- Domaine ohmio.be non branché. Les flyers imprimés pointent vers `https://ohmio.be/fr` et `https://ohmio.be/nl` : ces URL doivent fonctionner avant l'impression.
- Prix et délais : emplacements `[VOTRE PRIX]`, `[DÉLAI]` dans `data.ts`, à remplir par Maxance.
- `package-lock.json` absent du dépôt.

## Prochaines étapes proposées (back-end)
Suivre `docs/briefs/03-brief-back-office.md`. Ordre conseillé :

1. **Socle** : relier Vercel, créer le projet Supabase (région UE), appliquer la migration, saisir les variables. Vérifier qu'une demande du formulaire arrive dans `demandes`.
2. **Schéma back-office** : `clients`, `biens`, `devis` (+ lignes), `chantiers`, `sous_traitants`, `partenaires`, `factures`, `journal_envois`, `journal_agents`. Relier `demandes` à `clients` et `biens`. RLS par rôle (admin, sous-traitant, partenaire).
3. **Auth et rôles** : Supabase Auth, espace `/admin` protégé, portail sous-traitant et portail partenaire immobilier.
4. **Back-office** : pipeline en kanban (statuts du brief), vue service × région, fiche dossier, règles d'attribution, tableaux de bord.
5. **Automatisations** : déclencheurs sur changement de statut → Edge Functions ; pg_cron pour relances (devis J+3, J+7, perdu J+21) et rappels ; Resend (mails), Telnyx (SMS), Billit (devis et factures) ; nouvel essai et alerte après trois échecs.
6. **Agents Claude** : qualification, brouillon de devis, attribution, communication FR/NL, analyse hebdomadaire ; journal et budget plafonné ; validation humaine avant tout prix.

Points à valider avec Maxance avant de coder ce qui en dépend : grille de prix, zone interne et capacité, conditions des sous-traitants, commissions aux agents immobiliers (déontologie IPI/BIV).

## Artefacts dans Claude (hors dépôt)
Ces liens ne s'ouvrent que pour le compte de Maxance.
- Design system Ohmio (composants, previews, signatures du logo) : https://claude.ai/artifact/SZFh3QihQjNpnAygZkbUXJ
- Pack réseaux sociaux, merch, carrousels RGIE, maquettes Tesla, cartes de visite et flyers A5 FR/NL : https://claude.ai/artifact/WaLnrFrxA18FggKdq9bMM7
- Propositions de logo (C1 « Sobre » retenue) : https://claude.ai/artifact/EMLqRSjuYF9S99T36XWAP6
- Briefs d'origine (versions éditables) : brief maître https://claude.ai/artifact/2jkbBtmVVMSLd57YCw5D7V, back-office https://claude.ai/artifact/U8sV94S7EVK25uZnPNd6qz, site https://claude.ai/artifact/TKabRbUrKk2HX591pCcifR, agents immobiliers https://claude.ai/artifact/92VnuUuzyB76KQUkUj7Erq, campagnes https://claude.ai/artifact/1Rwn21Xfn4sLD22htf4xKY, visuels https://claude.ai/artifact/LQ6TShX5qWkKGMSjMRMPHU

Si un brief est modifié dans Claude, la copie de `docs/briefs/` doit être mise à jour.
