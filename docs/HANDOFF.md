# Passation — état du projet Ohmio (9 décembre 2026)

Ce document reprend tout ce qui a été fait dans Claude (chat) pour qu'on puisse continuer dans Claude Code : le site vitrine et le back-end.

## Entreprise
- Ohmio, électricien. TVA BE 0677.933.295.
- Rue des Petits Bois 14, 7534 Maulde (Tournai). +32 456 25 56 03. info@ohmio.be.
- Zones : Hainaut occidental (FR) et Flandre occidentale et orientale (NL).
- Ces coordonnées sont dans `src/content/company.ts` (surchargées par les variables `NEXT_PUBLIC_COMPANY_*`). L'adresse doit rester celle du siège à la BCE.

## Ce qui existe dans ce dépôt
- Site vitrine Next.js 16, FR et NL (`src/app/[lang]/`), généré depuis `src/content/` :
  - accueil ;
  - 20 pages service (`/fr/<service>`, `/nl/<service>`), la page de référence de chaque service : textes, règles officielles avec sources, FAQ (`service-content.ts`) ;
  - 16 pages ville (`/fr/electricien/<ville>`, `/nl/elektricien/<ville>`) : sections, province, gestionnaire de réseau, distance depuis Maulde (`ville-facts.ts`, sources en commentaire). Elles sont servies par la route `[lang]/[service]/[ville]`, où `electricien`/`elektricien` est un segment réservé (un dossier séparé empêche Next.js de pré-générer la route) ;
  - 160 pages service × ville, destinations des publicités et des flyers. Elles sont en `noindex` tant qu'elles n'ont pas de contenu local réel (prix pratiqués, chantiers faits sur place), à ajouter dans `local.ts` : elles passent alors automatiquement en index et dans le sitemap. Raison : sans cela, elles ne diffèrent que par le nom de la ville (risque de pages satellites pour Google) ;
  - mentions légales, politique de confidentialité (brouillon à faire valider), sitemap, robots, image de partage, données structurées schema.org (Electrician, Service, BreadcrumbList, FAQPage).
- Tout texte entre crochets (`[DÉLAI]`, `[VOTRE PRIX]`…) reste dans le code mais n'est jamais affiché (`filled()` dans `src/lib/seo.ts`). Les points à valider par Maxance sont listés dans `docs/a-valider-seo.md`.
- Design mobile d'abord (inspiration Revolut) : héros, carrousel de services, étapes, bloc agents immobiliers, zones, formulaire de devis, barre d'action fixe sur mobile.
- Formulaire de devis → `POST /api/leads` (validation zod 4, UTM, consentements séparés, Turnstile optionnel) → table Supabase `demandes`.
- Migration `supabase/migrations/20261207000000_init.sql` : table `demandes`, enum `statut_demande`, RLS activée.
- Marque : logos et icônes dans `public/`, design system dans `docs/design-system/`.
- Briefs complets dans `docs/briefs/`.

## Hébergement (mis à jour le 9 décembre 2026)
- Comptes : Vercel, équipe **Nivelp** ; Supabase, organisation **Maxance Decot's projects** (intégration Supabase de Nivelp, plan Pro). Rien sur les comptes Ledoux.
- Vercel : projet `ohmio` relié à `maxancedecot/Ohmio`, `main` déployé en production à chaque push. Domaines `ohmio.be` (redirige vers `www`) et `www.ohmio.be` branchés : les URL des flyers fonctionnent.
- Variables Vercel : `NEXT_PUBLIC_SITE_URL=https://www.ohmio.be` (production et preview). Les coordonnées `NEXT_PUBLIC_COMPANY_*` ne sont pas nécessaires : les valeurs par défaut de `company.ts` sont les bonnes.
- Fonctions Vercel en région Paris (`cdg1`), pour garder les données dans l'UE.
- `package-lock.json` versionné.

## Pas encore fait
- Supabase volontairement reporté (décision de Maxance, 9 décembre 2026) : pas de projet, migration non appliquée, pas de `NEXT_PUBLIC_SUPABASE_URL` ni de `SUPABASE_SERVICE_ROLE_KEY`. En attendant, chaque demande du formulaire est envoyée par mail à l'adresse de l'entreprise via Resend (`src/lib/lead-mail.ts`), dès que `RESEND_API_KEY` est renseignée dans Vercel ; sans cette clé, le formulaire répond « L'envoi a échoué. Réessayez ou appelez-nous. ». Quand Supabase sera branché, la demande sera aussi enregistrée dans `demandes` (les deux canaux fonctionnent ensemble) ; ajouter alors la base de données aux prestataires de la page confidentialité. Le jour venu : créer la base depuis Vercel (Nivelp > ohmio > Storage > Supabase, région Paris), ce qui copie les clés dans le projet, puis `npx supabase link` et `npx supabase db push`. Coût annoncé : 10 $/mois de Micro Compute.
- Prix et délais : emplacements `[VOTRE PRIX]`, `[DÉLAI]` dans `data.ts`, à remplir par Maxance.

## Prochaines étapes proposées (back-end)
Suivre `docs/briefs/03-brief-back-office.md`. Ordre conseillé :

1. **Socle** : Vercel fait (voir « Hébergement »). Reste, quand Supabase sera nécessaire : créer le projet (région UE), appliquer la migration, vérifier qu'une demande du formulaire arrive dans `demandes`.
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
