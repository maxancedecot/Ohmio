# Brief – Mise en place des campagnes par canal

Toutes les campagnes optimisent sur les chantiers signés et leur valeur, pas sur le simple lead : sans import des conversions hors ligne, aucun canal ne passe à l'échelle.

## Socle commun avant tout lancement

- Conversions : envoi du formulaire, appel de plus de 60 secondes via les numéros Telnyx, devis accepté et chantier payé avec leur valeur, importés depuis Supabase dans Google Ads et Meta.
- Google Tag avec conversions améliorées, Meta Pixel et API de conversions côté serveur, Consent Mode v2.
- Convention de nommage : canal\_service\_région\_langue\_objectif (par exemple GADS\_conformite\_tournai\_FR\_search).
- UTM systématiques et numéro d'appel distinct par canal.
- Budget test fixe par combinaison, décision à 4-6 semaines.

## Google Ads Search

- Structure : une campagne par service et par langue, un groupe d'annonces par ville ou zone, une page de destination service × ville.
- Mots-clés : service + ville, service + « prix », problème (« différentiel qui saute »), PV (« contrôle électrique négatif ») ; en exact et expression.
- Négatifs dès le départ : emploi, formation, cours, gratuit, schéma PDF, DIY, salaire.
- Annonces : 15 titres dont la ville, le délai, le prix indicatif et l'agrément ; extensions d'appel, de lieu, d'accroche, de liens annexes et d'image.
- Enchères : CPC manuel ou Maximiser les clics plafonné au début, puis Maximiser les conversions après 30 conversions, puis CPA ou ROAS cible après 50 conversions avec valeur.
- Ciblage : présence dans la zone (pas « intérêt pour »), planification selon tes heures de réponse au téléphone.
- Routine : rapport des termes de recherche deux fois par semaine au début, puis chaque semaine.

## Google Performance Max et Demand Gen

- Uniquement après 30 conversions par mois sur Search.
- Une campagne par grand groupe de services, signaux d'audience = liste clients et visiteurs convertis.
- Exclusion des mots-clés de marque et des clients existants ; suivi des lieux de diffusion.

## Google Business Profile et SEO local

- Catégorie principale « Électricien », services listés un par un, zone desservie par commune.
- Une photo de chantier et un post par semaine ; réponse à chaque avis sous 24 heures.
- Lien UTM vers le site pour mesurer les demandes venues de la fiche.

## Meta Ads (Facebook et Instagram)

- Objectif Prospects : formulaire instantané à forte intention (questions de qualification activées) ou trafic vers la page service.
- Structure : une campagne par service, Advantage+ pour l'audience avec ciblage par rayon autour des villes, une langue par ensemble de publicités.
- Créations : 3 à 5 par service ; avant et après d'un chantier, vidéo face caméra de 20 secondes, explication d'un PV, avis client ; format vertical en priorité.
- Leads synchronisés en temps réel dans Supabase, rappel sous 15 minutes.
- Renouvellement des créations dès que la fréquence dépasse 3 ou que le coût par lead monte de 30 %.

## YouTube

- Vidéos de 15 à 30 secondes : problème, solution, appel à l'action ; ciblage par code postal et par audiences d'intention (rénovation, achat immobilier).
- Utilisé surtout en remarketing et pour nourrir les audiences.

## Remarketing

- Fenêtres : 7 jours pour les formulaires commencés, 30 jours pour les visiteurs des pages service, 90 jours en YouTube et Display.
- Messages adaptés à l'étape : rappel, preuve sociale, offre de visite.
- Plafond de fréquence et exclusion des clients qui ont signé.

## Annuaires et places de marché

- Trustlocal, Bobex, ProntoPro : test d'un mois chacun, suivi du coût par chantier signé, arrêt si supérieur à Google Ads.

## Routine et pilotage

- Chaque jour : leads reçus et délai de rappel.
- Chaque semaine : termes de recherche, créations, coût par lead par canal ; rapport de l'agent Claude d'analyse.
- Chaque mois : réallocation du budget vers les combinaisons canal × service × région avec le meilleur retour, coupure des autres.
- Seuils de décision : coût par chantier signé inférieur à 15 % de la marge moyenne du chantier pour continuer.

## Règles pour les agents qui créent les campagnes

- Chaque campagne est créée en statut En pause ; un humain valide avant l'activation.
- Méthode retenue : API uniquement (Meta Marketing API, Google Ads API avec jeton développeur). Les pas à pas ci-dessous décrivent les réglages que l'agent reproduit par API et servent de référence de contrôle.
- Entrées fournies à l'agent pour chaque campagne : service, ville et rayon, langue, budget quotidien, page de destination, textes, médias, numéro Telnyx, UTM, nom selon la convention.
- Sortie attendue : identifiants de campagne, d'ensemble et d'annonce, captures ou export de la configuration, liste des points non conformes à la checklist.

## Pas à pas – Meta : campagne de prospects

1. Ouvrir business.facebook.com, choisir le portefeuille business, puis Gestionnaire de publicités et le bon compte publicitaire.
2. Vérifier une fois pour toutes : Page Facebook et compte Instagram reliés, pixel installé avec l'événement Lead, API de conversions active, domaine vérifié, moyen de paiement.
3. Cliquer sur Créer, choisir l'objectif Prospects, puis Continuer.
4. Niveau campagne : nom selon la convention ; catégorie de publicité spéciale : aucune (un service d'électricien n'est pas une offre de logement) ; budget au niveau de l'ensemble pendant la phase de test.
5. Niveau ensemble de publicités : lieu de conversion Formulaires instantanés ou Site web ; objectif de performance Maximiser le nombre de prospects ; pixel et événement Lead si Site web.
6. Budget quotidien et date de début ; pas de date de fin pendant le test.
7. Audience : lieu en rayon autour de la ville (10 à 25 km), « personnes vivant dans ce lieu » ; âge 25-65+ ; langue FR ou NL ; Audience Advantage+ activée ; exclusion des audiences clients.
8. Placements : Advantage+.
9. Niveau publicité : choisir la Page et le compte Instagram ; format image unique, vidéo ou carrousel ; importer les médias en vertical 9:16 et carré 1:1.
10. Textes : texte principal, titre, description ; bouton Obtenir un devis ou Envoyer un message.
11. Formulaire instantané : Créer un formulaire ; type Intention plus élevée ; questions personnalisées (service, code postal, type de bien, urgence) ; champs nom, téléphone, e-mail ; lien vers la politique de confidentialité ; case de consentement marketing séparée ; écran de fin avec le numéro d'appel.
12. Paramètres d'URL : ajouter les UTM.
13. Publier en statut En pause ; relier le formulaire au webhook leadgen qui écrit dans Supabase ; tester avec l'outil de test des prospects.

## Pas à pas – Google Ads : campagne Search

1. Une fois pour toutes : dans Objectifs puis Conversions, créer les actions Formulaire envoyé (site web), Appel depuis les annonces et le site (plus de 60 secondes), et Importation hors ligne pour Devis accepté et Chantier payé avec valeur ; activer les conversions améliorées ; relier Google Business Profile dans Éléments.
2. Cliquer sur Nouvelle campagne, objectif Prospects, garder seulement les conversions principales.
3. Type de campagne : Réseau de Recherche ; nom selon la convention.
4. Réseaux : décocher le Réseau Display, et les Partenaires du Réseau de Recherche pendant le test.
5. Zones : ajouter les communes ou un rayon ; dans Options de zone, choisir Présence uniquement.
6. Langues : français ou néerlandais selon la campagne.
7. Budget quotidien ; enchères : Maximiser les clics avec CPC maximal au départ, puis Maximiser les conversions après 30 conversions.
8. Calendrier de diffusion selon les heures où tu décroches.
9. Groupe d'annonces : un par ville ; mots-clés en exact et expression ; URL finale = page service × ville.
10. Annonce responsive : 15 titres, 4 descriptions, chemins d'URL (service/ville), suffixe d'URL avec UTM.
11. Éléments : appel avec le numéro Telnyx de la campagne, lieu, accroches, liens annexes, images, extraits de site.
12. Ajouter la liste de mots-clés négatifs partagée.
13. Publier, puis mettre en pause jusqu'à validation ; vérifier le statut Éligible des annonces.

## Pas à pas – Remarketing

1. Meta : dans Audiences, créer des audiences personnalisées Site web par page service (30 jours) et par formulaire commencé (7 jours), et une audience Liste de clients importée depuis Supabase.
2. Google : dans Gestionnaire d'audiences, créer les segments Visiteurs du site par page service et Customer Match à partir de Supabase.
3. Créer des ensembles et campagnes dédiés avec ces audiences, exclure les clients ayant signé, plafonner la fréquence.

## Créations publicitaires générées

Les visuels des annonces sont générés par un agent de création à partir de ce brief, puis importés par API dans Meta et Google.

1. Entrées : service, ville, langue, message clé, format, charte (couleurs, logo, typographie).
2. Génération par API (par exemple Higgsfield ou un autre modèle d'image) de 3 à 5 variantes par service et par langue.
3. Formats livrés : 1:1 (1080 × 1080), 4:5 (1080 × 1350), 9:16 (1080 × 1920) pour Meta ; 1,91:1 (1200 × 628), 1:1 et 4:5 pour Google ; vidéos courtes de 6 à 20 secondes en 9:16.
4. Texte sur l'image court et dans la langue de la campagne, logo et numéro BCE si nécessaire.
5. Stockage dans Supabase avec le nom de la campagne, la variante et le prompt utilisé, puis import par API et rattachement à l'annonce.
6. Suivi des performances par variante ; l'agent régénère des variantes pour remplacer les moins bonnes chaque mois.

Règles :

- Images générées autorisées pour les illustrations, schémas, ambiances, icônes de service et visuels d'offre.
- Aucune image générée présentée comme un chantier réel, un avant et après, un client ou un membre de l'équipe : ces visuels utilisent de vraies photos de chantier.
- Pas de personnes ni de gestes techniques dangereux ou non conformes au RGIE et à l'AREI dans les visuels.
- Validation humaine de chaque lot avant import.

## Checklist avant activation

- Nom conforme, statut En pause, budget correct
- Zone et langue correctes, option Présence uniquement
- Page de destination qui charge, formulaire testé, lead visible dans Supabase
- UTM et numéro Telnyx propres à la campagne
- Conversions qui remontent avec la bonne valeur
