# Brief – Test de demande électricité par région et par service

## Objectif

Mesurer en continu le volume et le coût des demandes de devis pour chaque combinaison service × région × langue. L'entreprise existe et opère sous son propre nom : Maxance réalise lui-même les chantiers de sa zone et confie le surplus à des sous-traitants électriciens. Le but est d'investir le budget là où la demande est la plus rentable.

## Principe d'architecture

- Pas un site par combinaison. Deux domaines (un FR pour la Wallonie, un NL pour la Flandre), ou un domaine bilingue, avec une page par combinaison service × ville.
- Chaque page doit avoir un contenu réellement unique : prix indicatifs locaux, réglementation applicable, délais, exemples de chantiers, FAQ propre. Sinon, risque de sanction pour contenu de masse ou pages satellites.
- Commencer par une matrice limitée (environ 10 services × 8 villes × 1 langue par région, soit environ 80 pages par site), puis étendre seulement les combinaisons qui convertissent.

## Matrice des services (à valider)

1. Mise en conformité RGIE/AREI avant vente ou après un PV négatif
2. Plans électriques : schéma unifilaire et plan de position
3. Remplacement ou mise à niveau du tableau électrique
4. Installation de borne de recharge pour voiture électrique
5. Rénovation électrique complète
6. Nouvelle installation, construction neuve
7. Dépannage et recherche de panne
8. Mise à la terre et différentiels
9. Panneaux solaires, batterie domestique, raccordement
10. Domotique et éclairage

## Matrice des régions (à valider)

- Wallonie (FR) : Tournai, Mouscron, Ath, Mons, Leuze-en-Hainaut, Charleroi, Enghien, Soignies
- Flandre (NL) : Kortrijk, Waregem, Roeselare, Oudenaarde, Ronse, Ninove, Aalst, Gent

## Structure d'une page

- Titre : service + ville (par exemple « Schéma unifilaire à Kortrijk » ou « Mise en conformité électrique à Tournai »)
- Problème du client en une phrase, puis ce qui est inclus
- Fourchette de prix et délai indicatif
- Réglementation locale pertinente
- FAQ de 4 à 6 questions spécifiques
- Formulaire de devis court : service (prérempli), commune, type de bien, urgence, description, photo facultative, coordonnées
- Case de consentement RGPD, avec mention que l'intervention peut être réalisée par un électricien partenaire

## Mesure des performances

- Chaque demande est enregistrée dans Supabase avec : page d'origine, service, ville, langue, source (organique, Google Ads, Meta), UTM, horodatage, et statut (nouveau, attribué en interne ou à un sous-traitant, devis envoyé, gagné, perdu) et marge réalisée.
- Événements suivis : vue de page, début du formulaire, envoi du formulaire, clic sur le téléphone.
- Indicateurs par combinaison : nombre de demandes, taux de conversion de la page, coût par demande, taux de transformation en chantier, valeur moyenne du chantier.
- Tableau de bord simple qui classe les combinaisons par coût par demande et par valeur.

## Campagnes

- Google Ads : une campagne par service, un groupe d'annonces par ville, et la page correspondante comme destination. Budget test fixe par combinaison pendant 4 à 6 semaines.
- Meta Ads : uniquement pour les services non urgents (rénovation, borne, solaire), avec un ciblage géographique par rayon autour de chaque ville.
- Décision après la période de test : couper, maintenir ou étendre chaque combinaison.

## Acquisition : toutes les portes d'entrée

Lancement en trois phases : phase 1 (mois 1-2) Google Ads Search, fiche Google Business, SEO et partenaires immobiliers ; phase 2 (mois 3-4) remarketing et Meta ; phase 3 (mois 5+) Performance Max, YouTube, annuaires et parrainage, uniquement sur les combinaisons rentables.

- Google Ads Search : mots-clés service + ville en FR et NL, correspondance exacte et expression, extensions d'appel, de lieu et d'accroche, planification horaire (dépannage 24 h sur 24 si couvert).
- Google Performance Max et Demand Gen : une fois 30 conversions par mois atteintes, avec les signaux d'audience des clients existants.
- YouTube : vidéos courtes (avant et après un chantier, explication d'un PV de non-conformité), ciblées par code postal.
- Fiche Google Business : une par zone d'adresse réelle, photos chaque semaine, posts, questions-réponses, réponses à tous les avis sous 24 h.
- Meta (Facebook et Instagram) : campagnes de formulaires instantanés et de trafic pour les services non urgents, ciblage par rayon autour de chaque ville, créations par service et par langue.
- SEO local : pages service × ville, blog de guides (« que faire après un PV négatif », primes rénovation en Wallonie et en Flandre), citations NAP cohérentes dans les annuaires.
- Annuaires et places de marché : Trustlocal, Bobex, ProntoPro, Pages d'Or, Gouden Gids ; mesurés comme un canal payant.
- Partenaires prescripteurs : agents immobiliers et notaires (mise en conformité avant vente), certificateurs PEB, syndics, entrepreneurs généraux, installateurs solaires, concessionnaires automobiles (bornes) ; lien de recommandation suivi et commission ou échange de services.
- Parrainage client : remise ou chèque cadeau pour chaque client recommandé qui signe.
- Offline : flocage du véhicule et panneaux de chantier avec QR code suivi, cartes de visite avec code promo.

## Remarketing et reciblage

Prérequis : Google Tag avec conversions améliorées, Meta Pixel et API de conversions côté serveur, Consent Mode v2 et bannière de cookies conforme.

- Audiences par service : visiteurs de chaque page service, ciblés avec une annonce sur ce même service pendant 30 jours.
- Formulaire commencé mais non envoyé : annonce de rappel sur Google et Meta pendant 7 jours.
- Visiteurs des pages prix ou FAQ sans demande : annonce avec un avis client et un délai d'intervention.
- Devis envoyé non signé : audience importée depuis Supabase (Customer Match Google, audience personnalisée Meta) avec une annonce de réassurance.
- Clients existants : exclus des campagnes d'acquisition et ciblés pour les services complémentaires (borne après une rénovation, batterie après le solaire).
- Audiences similaires (lookalike) à partir des clients gagnés, les plus rentables en premier.
- Remarketing YouTube et Display sur les visiteurs des 90 derniers jours, avec un plafond de fréquence.

## Suivi marketing par mail et SMS

Consentement marketing séparé du consentement au devis ; désinscription en un clic ; envois via Resend et Telnyx.

- Formulaire abandonné, si les coordonnées sont saisies et le consentement donné : mail après 1 heure, SMS après 24 heures.
- Séquence de nurturing par service, sur 3 semaines : guide utile, cas client, offre de visite.
- Devis perdu : nouveau contact à J+90 et à J+180 avec une raison nouvelle (prime, saison, disponibilité).
- Après un chantier : demande d'avis Google, puis invitation au parrainage à J+14.
- Rappels de cycle de vie : contrôle de l'installation (périodicité légale), entretien annuel de la borne, contrôle avant la vente d'un bien, et extension si travaux.
- Saisonnier : campagnes primes et rénovation au printemps, sécurité électrique avant l'hiver, bornes de recharge à la rentrée.
- Newsletter mensuelle courte en FR et NL, segmentée par région et par service déjà réalisé.

## Mesure de bout en bout

- Numéros Telnyx dédiés par canal et par campagne pour suivre les appels, avec enregistrement de la source dans Supabase.
- Import des conversions hors ligne (devis accepté, chantier payé, avec sa valeur) dans Google Ads et Meta, pour optimiser sur le chiffre d'affaires et non sur le simple lead.
- Attribution par lead : premier et dernier contact, canal, campagne, mot-clé.
- Tableau de bord du coût par lead, du coût par chantier signé et du retour sur dépense publicitaire, par canal × service × région.

## Garde-fous légaux

- Mentions légales avec numéro BCE et accès à la profession affichés sur toutes les pages. L'entreprise reste le seul interlocuteur et le seul responsable vis-à-vis du client, y compris pour les chantiers sous-traités : assurance RC professionnelle qui couvre la sous-traitance, et contrôle de la qualité avant le passage de l'organisme agréé.
- Ne pas promettre un contrôle de conformité : il est réalisé par un organisme agréé. Le service vendu est la mise en conformité.
- Accords écrits avec les sous-traitants : qualité, délais de rappel, et commission ou prix par lead.

## Prompt pour la génération (Claude Code)

Construis un site Next.js déployé sur Vercel, avec Supabase pour la base de données et GitHub pour le code. Génère des pages programmatiques à partir de deux tables, services et villes, avec une langue par ville. Pour chaque combinaison, génère un contenu unique à partir de champs spécifiques (prix, réglementation, FAQ, exemples), et non un simple remplacement de mots. Ajoute le formulaire de devis décrit ci-dessus, l'enregistrement des demandes et des UTM dans Supabase, le suivi des événements, un sitemap, le balisage schema.org LocalBusiness et Service, et un tableau de bord protégé qui affiche les indicateurs par combinaison. Le site doit pouvoir étendre la matrice en ajoutant simplement des lignes dans les tables.
