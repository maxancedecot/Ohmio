# Brief – Back-office de suivi des demandes et chantiers

Un back-office unique reçoit chaque demande venue du site vitrine, la classe automatiquement par service, région, langue et urgence, l'attribue en interne ou à un sous-traitant, puis suit le dossier jusqu'à la facture et l'avis client.

## Alternative à évaluer d'abord

GoHighLevel (pipelines, formulaires, relances, SMS, avis Google) couvre la majorité de ces besoins sans développement. Le sur-mesure ne se justifie que pour la gestion des sous-traitants, le calcul de marge et les tableaux de bord par combinaison service × région.

## Stack

- Supabase : base de données, authentification, stockage des photos et documents
- Next.js sur Vercel : interface du back-office et portail sous-traitant
- Automatisations codées : Supabase Edge Functions, déclencheurs de base de données et pg\_cron (ou Vercel Cron) pour les relances planifiées, avec un journal de chaque envoi ; Cloudflare en CDN et en protection anti-spam des formulaires (Turnstile) ; Resend pour les mails ; Telnyx pour les SMS et la téléphonie
- Billit : devis et factures
- Claude via API : classification et résumé des demandes

## Modèle de données

- Clients : nom, coordonnées, langue, consentement RGPD
- Biens : adresse, code postal, commune, région, type (maison, appartement, commerce), année
- Demandes : client, bien, service, urgence, description, photos, page et source d'origine, UTM, statut
- Devis : demande, lignes, montant HT, TVA (6 % ou 21 %), statut, date d'envoi, date de réponse
- Chantiers : devis, exécutant (interne ou sous-traitant), dates planifiées, rapport, photos avant et après, PV de contrôle
- Sous-traitants : nom, BCE, zones couvertes, services maîtrisés, assurance et date d'expiration, tarif, note qualité
- Factures : chantier, montant, statut de paiement, marge (prix client moins coût sous-traitant)

## Classement automatique

1. À l'arrivée, la région et la commune sont déduites du code postal.
2. Le service vient de la page d'origine ; si la description le contredit, Claude propose une correction.
3. Claude attribue une urgence (dépannage immédiat, sous 2 semaines, projet) et résume la demande en deux lignes.
4. La demande est rangée dans une vue « service × région » et dans le pipeline.

## Pipeline et statuts

Nouveau → Qualifié → Visite planifiée → Devis envoyé → Accepté ou Perdu → Chantier planifié → Chantier terminé → Contrôle validé → Facturé → Payé → Avis demandé.

## Règles d'attribution

- Commune dans la zone interne et capacité disponible : attribution à Maxance.
- Sinon : proposition au sous-traitant qui couvre la commune et le service, classé par note qualité ; sans réponse sous 4 heures, passage au suivant.
- Aucune attribution à un sous-traitant dont l'assurance est expirée.

## Automatisations (Edge Functions et cron)

- Accusé de réception au client dans sa langue, par mail (Resend) et SMS (Telnyx), avec un lien pour réserver une visite
- Notification Slack ou SMS à l'exécutant attribué
- Relance automatique d'un devis non signé à J+3 et J+7, puis passage en Perdu à J+21
- Rappel de visite la veille, au client et à l'exécutant
- Génération du devis dans Billit à partir des lignes saisies, puis de la facture au statut Chantier terminé
- Demande d'avis Google après le paiement
- Alerte 30 jours avant l'expiration de l'assurance d'un sous-traitant
- Alerte d'échec : après trois essais ratés d'un envoi (mail, SMS, Billit), alerte immédiate par SMS Telnyx et par mail à Maxance, avec le dossier concerné ; un récapitulatif quotidien liste les envois en échec non résolus

## Agents Claude dans le back-end

Les agents cloud Claude, appelés par les Edge Functions avec des outils limités (lecture et écriture dans Supabase, brouillons de mails et de SMS), prennent les tâches qui demandent du jugement. Le code garde le timing et l'envoi final, pour que rien ne dépende d'un agent pour partir à l'heure.

- Agent de qualification : lit chaque nouvelle demande et ses photos, corrige le service si besoin, fixe l'urgence, résume en deux lignes et pose au client les questions manquantes.
- Agent de devis : propose un brouillon de devis à partir de la demande, de la visite et d'une grille de prix ; Maxance valide avant l'envoi.
- Agent d'attribution : recommande l'exécutant (interne ou sous-traitant) selon la zone, le service, la capacité et la note qualité, avec sa justification.
- Agent de communication : rédige les réponses aux clients dans leur langue (FR ou NL) et les relances personnalisées, que le cron envoie au bon moment.
- Agent d'analyse : chaque semaine, lit les tableaux de bord et signale les combinaisons service × région à couper ou à renforcer.

Garde-fous : aucun agent n'envoie de devis, de facture ni de prix au client sans validation humaine ; chaque action d'agent est journalisée avec son raisonnement ; budget de tokens plafonné par jour.

## Portail sous-traitant

Le sous-traitant voit uniquement ses chantiers : il accepte ou refuse une mission, voit l'adresse et la description, téléverse ses photos et son rapport, et marque le chantier comme terminé.

## Tableaux de bord

- Par combinaison service × région : demandes, taux de devis accepté, chiffre d'affaires, marge, coût d'acquisition
- Par exécutant : délai de rappel, taux d'acceptation, note qualité
- Pipeline : montant des devis en attente et ancienneté

## Prompt pour la génération (Claude Code)

Construis un back-office Next.js sur Vercel avec Supabase, selon le modèle de données ci-dessus, avec l'authentification par rôle (admin, sous-traitant). Ajoute un webhook qui reçoit les demandes du site vitrine, déduit la région du code postal et appelle Claude pour l'urgence et le résumé. Crée les vues pipeline en kanban, la vue service × région, le portail sous-traitant, les règles d'attribution, et les tableaux de bord. Gère les automatisations dans le code : des déclencheurs Supabase sur chaque changement de statut appellent des Edge Functions, et pg\_cron lance les relances et rappels planifiés. Les mails passent par Resend, les SMS par Telnyx, les devis et factures par l'API Billit. Chaque envoi est journalisé, avec un nouvel essai automatique en cas d'échec et une alerte à Maxance après trois échecs. Intègre des agents cloud Claude, appelés depuis les Edge Functions, pour la qualification, les brouillons de devis, la recommandation d'attribution, la rédaction des messages et l'analyse hebdomadaire, avec validation humaine avant tout envoi de prix et un journal de chaque action d'agent. Cloudflare sert de CDN et protège les formulaires avec Turnstile.
