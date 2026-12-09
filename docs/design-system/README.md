# Ohmio

Ohmio est une entreprise d'électricité générale et de mise en conformité, active en Wallonie et en Flandre. Son identité repose sur une idée : le dernier « o » du nom est une prise belge. Elle doit inspirer confiance aux agences immobilières, notaires et syndics, tout en restant simple et chaleureuse pour les particuliers.

Ce design system est la référence unique pour le site vitrine, le back-office, les devis et factures, le véhicule, les vêtements, les visuels publicitaires générés par les agents et tous les supports imprimés.

## Personnalité

| Ohmio est | Ohmio n'est pas |
| --- | --- |
| Fiable, précis, conforme | Alarmiste, « urgence » à tout prix |
| Clair, sans jargon inutile | Technique pour impressionner |
| Local, présent sur le terrain | Une plateforme anonyme |
| Bilingue, FR et NL à égalité | Une traduction après coup |
| Sobre, bien fini | Flashy, couvert d'éclairs |

## Logo

### Versions (fichiers dans `public/`)

| Fichier | Usage |
| --- | --- |
| `ohmio-logo-sapin.svg` | Version principale, sur fond clair |
| `ohmio-logo-blanc.svg` | Sur fond sapin ou photo sombre, trous de la prise en volt |
| `ohmio-logo-noir.svg` | Impression en une couleur uniquement |
| `ohmio-signature-sapin.svg` / `-blanc.svg` | Logo avec la ligne « ÉLECTRICITÉ GÉNÉRALE · CONFORMITÉ », pour les grands formats : véhicule, panneau de chantier, première page de devis (dans l'artefact Design System, à exporter si besoin) |
| `ohmio-symbole-sapin.svg` / `-blanc.svg` | La prise seule |
| `ohmio-icone-app.svg` | Carré sapin arrondi : icône d'app, profil Google Business |
| `ohmio-icone-volt.svg` | Disque volt : avatar Facebook, Instagram, WhatsApp |
| `favicon.svg` | Favicon, trait épaissi pour 16 et 32px |

### Construction
- Le mot « ohmi » est dessiné en Plus Jakarta Sans Bold, approche serrée (−2,5 %), en minuscules.
- Le dernier « o » est une prise belge vue de face : un anneau de la même épaisseur que les lettres et deux trous. La version sobre n'a pas de broche de terre ni de visage.
- Le logo est toujours utilisé tel quel, à partir des fichiers fournis : ne jamais le retaper dans une police.

### Zone de protection et tailles minimales
- Zone de protection : la moitié de la hauteur du « o » tout autour du logo. Rien n'y entre, ni texte, ni bord de page.
- Logo complet : 20px de haut à l'écran, 6mm à l'impression, 80mm sur un véhicule.
- Symbole : 16px à l'écran, 5mm à l'impression.

### Fonds autorisés
- Logo sapin : blanc, givre, sapin-100, volt.
- Logo blanc : sapin-900, sapin-700, photo assombrie (au moins 60 % de noir sur la zone du logo).

### Interdits
- Changer les couleurs, par exemple un logo volt sur fond blanc (illisible, 1,9:1).
- Déformer, incliner, faire pivoter ou contourner le logo.
- Ajouter une ombre, un dégradé, un éclair, une broche de terre ou des yeux à la prise.
- Placer le logo sur une photo chargée sans voile sombre.
- Écrire « OHMIO » en capitales dans le logo. Dans le texte courant, le nom s'écrit « Ohmio ».

## Couleurs

| Token | Valeur | Rôle |
| --- | --- | --- |
| `sapin-900` | #0E3B34 | Couleur de marque : logo, titres, fonds de marque |
| `volt` | #2BD97C | Accent : trous de la prise, action principale, états actifs |
| `givre` | #F3F7F5 | Fond clair de la marque |
| `sapin-100` | #DCE9E5 | Teinte de relief, fond des icônes de service |
| `volt-700` | #13804A | Vert lisible sur fond clair : liens, focus |

Toutes les valeurs, y compris le thème sombre et les statuts, sont dans `tokens.json`.

### Proportions
Environ 60 % de blanc ou givre, 30 % de sapin, 10 % de volt. Le volt est une étincelle : un bouton, deux trous, un trait. Jamais un grand aplat de texte.

### Règles de contraste
- Texte sur fond clair : `ink` (15:1) ou `ink-muted` (7:1). Jamais `volt` (1,9:1) ni `sapin-500`.
- Texte sur sapin : `on-brand` blanc (12,4:1).
- Texte sur volt : `on-accent` sapin (6,7:1).
- Liens et focus sur fond clair : `volt-700` (5:1).
- Les statuts (`success`, `warning`, `danger`, `info`) passent tous 4,5:1 sur leur fond, en clair comme en sombre, et sont toujours accompagnés d'un mot.

### Thème sombre
Le back-office et certaines pages ont un thème sombre : `surface` devient #0B1F1C, `ink` devient givre, et le volt peut alors servir de texte d'accent et de lien.

## Typographie

- Titres : **Plus Jakarta Sans**, graisse 700 ou 800, approche légèrement serrée. C'est la police du logo.
- Texte : **Inter**, graisse 400 pour le courant, 600 pour les étiquettes et boutons.
- Les deux sont des Google Fonts, gratuites et libres d'usage commercial.

Règles :
- Deux familles et trois graisses au plus par page.
- Texte courant à 16px minimum sur mobile, lignes de 60 à 75 caractères.
- Surtitres en capitales (`overline`) avec un espacement de 0,3em : c'est l'écho de la signature du logo. Pas plus d'une ligne.
- Les chiffres importants (prix, délais) en Plus Jakarta Sans 700.

## Espacements, rayons et ombres
- Échelle de 4 en 4 jusqu'à 16px, puis 24, 32, 48, 64, 96 (`space-1` à `space-9`).
- Rayons : 6px pour les champs, 10px pour les boutons, 18px pour les cartes et les visuels, rond complet pour les badges et le symbole. Le rayon de l'icône d'app (15/64) est repris par `radius-xl`.
- Une seule ombre visible, `shadow-m`, au survol des cartes. Le reste est plat, séparé par des bordures `border`.

## Iconographie

32 icônes au trait dessinées pour Ohmio (`public/icons/`) :
- grille 24px, trait 1,75px, extrémités et angles arrondis ;
- un objet reconnaissable du métier par icône : prise, tableau, disjoncteur, borne, panneau solaire, schéma, document de conformité… ;
- couleur sapin sur fond clair, blanc sur sapin, volt seulement sur fond sombre ;
- jamais mélangées avec un autre jeu d'icônes, jamais en version pleine ;
- l'éclair (`depannage`) signifie l'urgence. Il ne sert pas de décoration.

## Photographie
- De vraies photos de chantiers Ohmio, prises au téléphone en lumière naturelle : avant et après, tableau terminé, câblage propre, l'électricien au travail.
- Cadrage serré sur le travail fini, pas de mises en scène de banque d'images.
- Jamais d'image générée présentée comme un chantier, un client ou un membre de l'équipe réels. Les images générées sont réservées aux illustrations et visuels d'offre.
- Aucun geste ni câblage non conforme au RGIE et à l'AREI dans le cadre.

## Ton et rédaction

Vouvoiement, phrases courtes, verbes d'action, faits vérifiables.

| À écrire | À éviter |
| --- | --- |
| « Contrôle négatif avant la vente ? Nous corrigeons votre installation et coordonnons le nouveau contrôle. » | « URGENT ! Votre maison est un danger ! » |
| « Devis sous 48 heures. » | « Les meilleurs prix du marché. » |
| « Électricien agréé à Tournai. » | « Le n°1 de l'électricité. » |

Néerlandais, même ton, vouvoiement (« u ») : « Negatieve keuring bij verkoop? Wij brengen uw installatie in orde. », « Offerte binnen 48 uur. », « Offerte aanvragen ».

Les deux langues sont écrites, jamais traduites automatiquement sans relecture.

## Applications

### Site vitrine et back-office
- Composants : Button, ServiceCard, TextField, Badge, Icon, Logo.
- Une seule action volt par écran : « Demander un devis ».
- En-tête : logo sapin 32px sur blanc. Pied de page : fond `surface-brand`, logo blanc, numéro BCE en `caption`.
- Les statuts du pipeline utilisent les tons de Badge (success, warning, danger, info, neutre), toujours avec un mot.

### Devis, factures et e-mails
- Logo signature en haut à gauche, 40mm de large. Numéro BCE, adresse et accès à la profession en pied de page, `caption`.
- Montants et totaux en Plus Jakarta Sans 700, sapin. Une seule ligne volt de 2pt sous le total.
- Signature mail : symbole app 32px, nom en Inter 600, fonction, téléphone, site. Pas de bannière image.

### Visuels publicitaires (Meta, Google)
- Suivre `docs/briefs/skill-visuels-publicitaires.md` pour les angles et formats.
- Fond blanc, givre ou sapin ; volt réservé à un mot-clé, un chiffre ou un bouton.
- Sur Google, pas de logo incrusté : il est fourni à part.

### Cartes de visite
- 85 × 55mm. Recto : fond sapin, logo blanc. Verso : fond blanc, nom, fonction, téléphone, e-mail, site.

## Accessibilité
- Contraste du texte : 4,5:1 minimum dans tous les thèmes (3:1 à partir de 24px).
- Cibles tactiles de 44px minimum sur le site public.
- Focus clavier visible : anneau `focus` de 2px, décalé de 2px.
- Le sens ne repose jamais sur la couleur seule : chaque statut a son mot.

## Pour les agents
- Lire ce README, puis `tokens.json` pour les valeurs exactes.
- Logos et icônes : `public/` et `public/icons/`. Ne jamais redessiner le logo.
- Toute donnée manquante (prix, délai) reste un emplacement entre crochets, par exemple [VOTRE PRIX]. Ne rien inventer.
