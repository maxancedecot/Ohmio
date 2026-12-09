# À valider par Maxance avant publication (SEO et contenu)

Préparé le 9 décembre 2026. Rien de ce qui suit n'est en ligne tant que ce n'est pas poussé sur `main`.
Le brief maître demande une validation explicite avant de publier des affirmations réglementaires et des textes légaux : c'est l'objet de cette liste.

## 1. Ce qui a changé sur le site

- **20 pages service** (`/fr/mise-en-conformite-electrique`, `/nl/laadpaal-installeren`…) : la page de référence de chaque service, avec un texte propre, ce qui est inclus, le déroulé, les règles officielles (avec leurs sources) et une FAQ.
- **16 pages ville** (`/fr/electricien/tournai`, `/nl/elektricien/kortrijk`…) : sections de la commune avec leurs codes postaux, province, arrondissement, population, gestionnaire du réseau électrique, distance depuis Maulde, et « Le bâti à <ville> » : part des bâtiments construits en 1981 ou avant, répartition par période, logements en immeubles (Statbel, parc de bâtiments au 1er janvier 2026). Sources dans `src/content/ville-facts.ts`.
- **160 pages service × ville** : toujours en ligne (publicités, flyers), enrichies, mais **retirées de Google** (`noindex`) tant qu'elles n'ont pas de contenu local réel. Voir point 5.
- Pied de page : numéro BCE sur toutes les pages, liens vers les 10 services et les 8 villes de la langue, lien vers la politique de confidentialité.
- Mentions légales revues, politique de confidentialité ajoutée (brouillon).

## 2. Textes des services (`src/content/service-content.ts`)

Pour chacun des 10 services, en FR (Wallonie) et en NL (Flandre), merci de vérifier :

- [ ] **« Ce qui est inclus »** : est-ce bien ce que vous faites ? Retirez ce qui ne l'est pas (par exemple le repérage des circuits, l'aide aux démarches auprès du gestionnaire de réseau, la pose de bornes sur pied).
- [ ] **« Comment ça se passe »** : le déroulé correspond-il à votre façon de travailler ?
- [ ] **FAQ** : les réponses vous engagent. Une question s'appuie sur la règle des 18 mois (« Qui fait les travaux après un rapport négatif lors d'une vente ? ») et promet que vous pouvez chiffrer les travaux avant l'acte. Vérifiez en particulier : « Le contrôle est-il compris dans le devis ? » (construction neuve) et « Travaillez-vous avec les agences immobilières et les notaires ? ».
- [ ] **Néerlandais** : relecture par un néerlandophone (vouvoiement « u », termes flamands).

## 3. Règles officielles citées

Chaque règle affichée cite sa source officielle et la date de consultation. La liste détaillée, avec les sources, est en section 7.

- [ ] Valider chaque règle (ou la retirer) avant publication.
- [ ] Page confidentialité : Vercel et Resend sont maintenant nommés comme prestataires (Resend transmet chaque demande par mail). Garanties pour le transfert de données hors de l'UE (sociétés américaines) à confirmer avec le juriste ; la phrase est entre crochets et ne s'affiche pas tant qu'elle n'est pas remplie.
- [ ] Pages ville, section « Le bâti » (`src/components/BuildingStock.tsx`) : deux phrases réglementaires, sur toutes les pages ville. 1) Une installation d'avant le 1er octobre 1981 est contrôlée à la vente ; la page dit que l'installation d'origine d'un bâtiment construit en 1981 ou avant est « souvent » antérieure à cette date, ce qui est une déduction, pas un chiffre. 2) Les parties communes des immeubles à appartements sont contrôlées tous les 5 ans depuis le 1er juin 2023.
- [ ] Ces règles changent (primes, compensation des panneaux solaires, obligation de rénovation en Flandre) : à revoir au moins une fois par an. La date de consultation est dans `RULES_CHECKED_AT`.

## 4. Mentions légales et vie privée

À fournir (ces champs restent masqués tant qu'ils sont vides) :

- [ ] Forme juridique et nom du titulaire ou de la société.
- [ ] Accès à la profession (compétences professionnelles d'électricien).
- [ ] Assurance RC professionnelle : assureur, numéro de police, couverture de la sous-traitance.
- [ ] Durée de conservation des demandes sans suite et des dossiers clients.
- [ ] Faire relire la politique de confidentialité (`/fr/confidentialite`) par un juriste. Elle décrit ce que fait réellement le formulaire ; elle annonce une base de données hébergée dans l'UE, ce qui sera vrai une fois Supabase créé en région Paris.

## 5. Ce qui rendra les pages service × ville indexables

Une page service × ville revient dans Google dès qu'elle a, dans `src/content/local.ts`, au moins un **chantier réel** fait dans la commune ou un **prix local**. Exemple :

```ts
"conformite/tournai": {
  prix: "…",                       // votre fourchette réelle
  delai: "…",                      // votre délai réel
  chantiers: ["Kain, maison des années 60 : …"],
  faq: [{ q: "…", a: "…" }],
},
```

- [ ] Par où commencer : les combinaisons où vous avez déjà travaillé (Tournai et environs, conformité avant vente).

## 6. Prix et délais

- [ ] `[VOTRE PRIX]` et `[DÉLAI]` dans `src/content/data.ts` : ils ne s'affichent pas tant qu'ils ne sont pas remplis.
- [ ] « Visite et devis gratuits » (rénovation, construction neuve, domotique) : déjà affiché sur le site en ligne, repris dans les textes de la rénovation. À confirmer.

## 7. Règles officielles : détail et sources

Vérifiées le 9 décembre 2026 dans les sources primaires (SPF Économie, Livre 1 du RGIE version de septembre 2026, Moniteur belge, Wallonie.be, Vlaanderen.be, Fluvius, ORES, SWCS). Le Livre 1 du RGIE/AREI est fédéral : mêmes règles en Wallonie et en Flandre. Les pages FR citent les règles wallonnes, les pages NL les règles flamandes.
Cochez chaque règle validée ; retirez celles que vous ne voulez pas afficher (dans `src/content/service-content.ts`, champ `rules`).

### Mise en conformité
FR · Wallonie
- [ ] À la vente d'une habitation dont l'installation date d'avant le 1er octobre 1981 (sans modification importante depuis), le vendeur fait contrôler l'installation par un organisme agréé avant l'acte. Le rapport est remis à l'acheteur. — [SPF Économie, types de contrôle](https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des)
- [ ] Si ce rapport est négatif, le vendeur n'a pas de travaux à faire : l'acheteur dispose de 18 mois à partir de l'acte pour mettre l'installation en ordre et la faire contrôler à nouveau, par l'organisme agréé de son choix. — [RGIE, Livre 1, section 8.4.2](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf)
- [ ] Dans les autres cas, un rapport négatif laisse 12 mois à partir de la date de la visite, et le nouveau contrôle est fait par le même organisme. — [SPF Économie, types de contrôle](https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des)
- [ ] Depuis le 1er décembre 2026, la DG Énergie n'accepte plus de demande de prolongation du délai de mise en conformité. — [SPF Économie, note E2-HTEIP-2026-001099](https://economie.fgov.be/sites/default/files/Files/Energy/Note-Nota%20E2-HTEIP-2026-001099.pdf)
- [ ] Une fois en ordre, une installation domestique est contrôlée à nouveau tous les 25 ans. — [RGIE, Livre 1, section 6.5.2](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf)

NL · Flandre
- [ ] Bij de verkoop van een woning met een installatie van vóór 1 oktober 1981 (zonder belangrijke wijziging sindsdien) laat de verkoper de installatie vóór de akte keuren door een erkend organisme. Het verslag wordt aan de koper overhandigd. — [FOD Economie, soorten controles](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van)
- [ ] Is dat verslag negatief, dan moet de verkoper geen werken uitvoeren: de koper heeft 18 maanden vanaf de verkoopakte om de installatie in orde te brengen en opnieuw te laten keuren, door een erkend organisme naar keuze. — [FOD Economie, soorten controles](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van)
- [ ] In de andere gevallen geeft een negatief verslag 12 maanden vanaf de datum van het bezoek, en de herkeuring gebeurt door hetzelfde organisme. — [FOD Economie, soorten controles](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van)
- [ ] Sinds 1 december 2026 aanvaardt de AD Energie geen aanvragen meer om de termijn voor het in orde brengen te verlengen. — [FOD Economie, nota E2-HTEIP-2026-001099](https://economie.fgov.be/sites/default/files/Files/Energy/Note-Nota%20E2-HTEIP-2026-001099.pdf)
- [ ] Eenmaal in orde wordt een huishoudelijke installatie om de 25 jaar opnieuw gekeurd. — [FOD Economie, Boek 1 van het AREI](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen)

### Schémas et plans
FR · Wallonie
- [ ] Pour le contrôle, le propriétaire fournit au moins le schéma unifilaire, le plan de position et, s'il l'a, le code EAN à 18 chiffres. — [SPF Économie, contrôle des installations](https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations)
- [ ] Le dossier de l'installation, en deux exemplaires, rassemble schémas, plans, rapports de contrôle, description des modifications mineures et documentation des équipements. Pour une installation postérieure à 1981 déjà contrôlée, il suffit à la vente de le remettre à l'acheteur ; s'il est incomplet ou perdu, un nouveau contrôle est nécessaire. — [SPF Économie, Livre 1 du RGIE](https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/livre-1-du-reglement-general)
- [ ] Une modification mineure, comme une prise ajoutée sur un circuit existant, ne demande pas de contrôle, mais une description datée et signée dans le dossier et la mise à jour du plan de position. — [SPF Économie, types de contrôle](https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des)

NL · Flandre
- [ ] Voor de keuring bezorgt de eigenaar minstens het eendraadschema, het situatieschema en, als hij die heeft, de EAN-code van 18 cijfers. — [FOD Economie, controle van huishoudelijke installaties](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke)
- [ ] Het dossier van de installatie, in twee exemplaren, bevat schema's, plannen, keuringsverslagen, de beschrijving van kleine wijzigingen en de documentatie van de toestellen. Voor een installatie van na 1981 die al gekeurd werd, volstaat het bij verkoop dit dossier aan de koper te geven; is het onvolledig of verloren, dan is een nieuwe keuring nodig. — [FOD Economie, Boek 1 van het AREI](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen)
- [ ] Een kleine wijziging, zoals een stopcontact op een bestaande kring, vraagt geen keuring, wel een gedateerde en ondertekende beschrijving in het dossier en een bijgewerkt situatieschema. — [FOD Economie, soorten controles](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van)

### Tableau électrique
FR · Wallonie
- [ ] Remplacer le tableau autrement qu'à l'identique est une modification importante : l'installation doit être contrôlée par un organisme agréé. — [SPF Économie, types de contrôle](https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des)
- [ ] Pour une installation d'avant 1981, le gestionnaire de réseau n'augmente la puissance du raccordement que sur la base d'un rapport de contrôle positif. — [SPF Économie, types de contrôle](https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des)
- [ ] Depuis le 1er novembre 2026, le plombage des différentiels généraux d'une installation domestique n'est plus obligatoire. — [Arrêté royal du 13 août 2026, Moniteur belge](https://www.ejustice.just.fgov.be/eli/besluit/2026/08/13/2026006432/staatsblad)

NL · Flandre
- [ ] De verdeelkast vervangen door een niet-identieke kast is een belangrijke wijziging: de installatie moet gekeurd worden door een erkend organisme. — [FOD Economie, soorten controles](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van)
- [ ] Een aansluiting vergroten of versterken vraagt een nieuwe AREI-keuring. — [Vlaanderen.be, aansluiting voor elektriciteit](https://www.vlaanderen.be/bouwen-wonen-en-energie/elektriciteit-en-aardgas/aansluiting-voor-elektriciteit-of-aardgas)
- [ ] Sinds 1 november 2026 moeten de algemene differentieelschakelaars van een huishoudelijke installatie niet meer verzegeld worden. — [Koninklijk besluit van 13 augustus 2026, Belgisch Staatsblad](https://www.ejustice.just.fgov.be/eli/besluit/2026/08/13/2026006432/staatsblad)

### Borne de recharge
FR · Wallonie
- [ ] Ajouter un circuit est une modification importante : la borne et son circuit doivent être contrôlés par un organisme agréé. — [SPF Économie, types de contrôle](https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des)
- [ ] ORES indique que la déclaration de la borne de recharge est obligatoire. — [ORES, recharger son véhicule à domicile](https://media.ores.be/ores-cms/zupjxzv1/ores_depliant_recharger_vehicule_domicile_fr_us_web.pdf)
- [ ] La réduction d'impôt fédérale pour les bornes a couvert les dépenses du 1er septembre 2021 au 31 août 2024 : elle n'existe plus. — [SPF Finances, bornes de recharge](https://fin.belgium.be/fr/particuliers/avantages-fiscaux/bornes-de-recharge-pour-voitures-electriques)

NL · Flandre
- [ ] Een kring toevoegen is een belangrijke wijziging: de laadpaal en zijn kring moeten gekeurd worden door een erkend organisme. — [FOD Economie, soorten controles](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van)
- [ ] Een private laadpaal van 5 kVA of meer op het laagspanningsnet meldt u in Mijn Fluvius. Een plug-and-play-laadkabel hoeft niet gemeld te worden. — [Fluvius, laadpaal melden](https://www.fluvius.be/nl/elektrisch-rijden/wat-doet-fluvius/laadpaal-melden)
- [ ] Bij een nieuwe woning met een parking van minstens 2 plaatsen (aanvraag sinds 11 maart 2021) zijn wachtbuizen of kabelgoten voor elke plaats verplicht; kabels en laadpaal zelf niet. — [Vlaanderen.be, verplichtingen voor laadpunten](https://www.vlaanderen.be/mobiliteit-en-openbare-werken/duurzame-mobiliteit/milieuvriendelijke-voertuigen/een-elektrische-wagen-laden/verplichtingen-voor-laadpunten-bij-parkings)
- [ ] Mijn VerbouwPremie komt niet tussen voor laadpalen. — [Vlaanderen.be, Mijn VerbouwPremie elektriciteit](https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-voorbereidingswerken-voor-sanitair-en-elektriciteit)

### Rénovation
FR · Wallonie
- [ ] Après une rénovation complète, l'installation est contrôlée comme une installation neuve, avant sa mise en usage. — [RGIE, Livre 1, sections 6.4 et 8.4.2](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf)
- [ ] À la vente, si vendeur et acheteur conviennent d'une rénovation complète de l'installation (ou d'une démolition) et l'inscrivent dans l'acte, le contrôle à la vente n'a pas lieu ; l'acheteur en informe la DG Énergie. — [SPF Économie, types de contrôle](https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des)
- [ ] Les primes habitation wallonnes ont pris fin le 30 septembre 2026. Depuis le 1er octobre 2026, l'aide passe par des prêts (Rénopack, Rénoprêt), qui admettent la mise en conformité de l'installation électrique ; les travaux ne peuvent pas commencer avant la signature du prêt. — [Wallonie.be et SWCS, nouveau régime de soutien](https://wallonie.be/fr/actualites/renovation-energetique-le-nouveau-regime-de-soutien-entre-en-vigueur-le-1er-octobre)

NL · Flandre
- [ ] Na een volledige renovatie wordt de installatie gekeurd zoals een nieuwe installatie, vóór de ingebruikname. — [FOD Economie, Boek 1 van het AREI](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen)
- [ ] Mijn VerbouwPremie voor elektriciteit (inkomenscategorie 3 en 4): 35 % of 50 % van een factuur tussen 1.000 en 6.000 euro excl. btw, voor een woning aangesloten vóór 1 januari 2006, met een AREI-keuringsattest van na de werken. — [Vlaanderen.be, Mijn VerbouwPremie elektriciteit](https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-voorbereidingswerken-voor-sanitair-en-elektriciteit)
- [ ] Wie sinds 1 januari 2023 een woning met EPC-label E of F koopt, moet binnen 6 jaar na de akte minstens label D halen. — [Vlaanderen.be, renovatieverplichting](https://www.vlaanderen.be/bouwen-wonen-en-energie/kopen-en-verkopen/een-huis-of-appartement-kopen/renovatieverplichting-voor-residentiele-gebouwen)

### Construction neuve
FR · Wallonie
- [ ] Toute installation est contrôlée par un organisme agréé avant sa première mise en usage. Si le contrôle relève des infractions, elle ne peut pas être mise en usage. — [RGIE, Livre 1, sections 6.4.1 et 9.1.3.1](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf)
- [ ] Tout nouveau bâtiment dont les fondations descendent à au moins 60 cm reçoit une boucle de terre en fond de fouille, sous les murs extérieurs, en cuivre de 35 mm² au moins. — [RGIE, Livre 1, section 5.4.2.1](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf)
- [ ] Pour un raccordement provisoire de chantier, ORES demande une installation réceptionnée par un organisme agréé, avec le certificat disponible le jour du rendez-vous. — [ORES, fiche E-15](https://media.ores.be/ores-cms/ymcblukf/ores_fiche_e-15_demande_raccordement_provisoire_chantier_fr_web.pdf)

NL · Flandre
- [ ] Een nieuwe elektrische aansluiting moet gekeurd worden (AREI-keuringsattest) vóór de indienststelling. — [Vlaanderen.be, aansluiting voor elektriciteit](https://www.vlaanderen.be/bouwen-wonen-en-energie/elektriciteit-en-aardgas/aansluiting-voor-elektriciteit-of-aardgas)
- [ ] Elk nieuw gebouw waarvan de funderingen minstens 60 cm diep gaan, krijgt een aardlus onder in de funderingssleuf, onder de buitenmuren, in koper van minstens 35 mm². — [FOD Economie, Boek 1 van het AREI](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen)
- [ ] Bij een nieuwe woning met een parking van minstens 2 plaatsen (aanvraag sinds 11 maart 2021) zijn wachtbuizen of kabelgoten voor laadpunten aan elke plaats verplicht. — [Vlaanderen.be, verplichtingen voor laadpunten](https://www.vlaanderen.be/mobiliteit-en-openbare-werken/duurzame-mobiliteit/milieuvriendelijke-voertuigen/een-elektrische-wagen-laden/verplichtingen-voor-laadpunten-bij-parkings)

### Terre et différentiels
FR · Wallonie
- [ ] Dans une installation domestique, la résistance de dispersion de la prise de terre doit être inférieure à 100 ohms. — [RGIE, Livre 1, section 4.2.3.2](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf)
- [ ] À l'origine de l'installation : au moins un différentiel de 300 mA maximum. Juste en aval, un différentiel de 30 mA maximum protège au moins les prises, l'éclairage, la salle de bain, le lave-linge, le sèche-linge et le lave-vaisselle, avec 8 circuits au plus par différentiel. — [RGIE, Livre 1, section 4.2.4.3](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf)
- [ ] Si la résistance de terre dépasse 30 ohms, il faut au moins deux différentiels de 30 mA, chacun pour 16 prises au plus. — [RGIE, Livre 1, section 4.2.4.3](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf)
- [ ] Une installation dont les travaux ont commencé avant le 1er juin 2023 peut garder plus de 8 circuits par différentiel de 30 mA. — [RGIE, Livre 1, section 6.5.8.1](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf)

NL · Flandre
- [ ] In een huishoudelijke installatie moet de spreidingsweerstand van de aardverbinding kleiner zijn dan 100 ohm. — [FOD Economie, Boek 1 van het AREI](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen)
- [ ] Aan de oorsprong van de installatie: minstens één differentieelschakelaar van maximaal 300 mA. Meteen daarna beschermt een differentieelschakelaar van maximaal 30 mA minstens de stopcontacten, de verlichting, de badkamer, de wasmachine, de droogkast en de vaatwasser, met maximaal 8 kringen per differentieel. — [FOD Economie, Boek 1 van het AREI](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen)
- [ ] Is de aardingsweerstand hoger dan 30 ohm, dan zijn minstens twee differentieelschakelaars van 30 mA nodig, elk voor maximaal 16 stopcontacten. — [FOD Economie, Boek 1 van het AREI](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen)
- [ ] Een installatie waarvan de werken vóór 1 juni 2023 begonnen, mag meer dan 8 kringen per differentieel van 30 mA behouden. — [FOD Economie, Boek 1 van het AREI](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen)

### Photovoltaïque et batterie
FR · Wallonie
- [ ] Les installations photovoltaïques mises en service à partir du 1er janvier 2024 n'ont plus de compensation (« compteur qui tourne à l'envers ») ; la date de mise en service est celle de la visite de conformité de l'organisme agréé. — [Wallonie.be, fin du compteur qui tourne à l'envers](https://www.wallonie.be/fr/actualites/panneaux-photovoltaiques-fin-du-compteur-qui-tourne-lenvers)
- [ ] Les installations existantes gardent la compensation jusqu'au 31 décembre 2030. Après une modification, seulement si l'ajout est de 1 kW au plus et si le total reste sous 10 kW. — [Wallonie.be, fin du compteur qui tourne à l'envers](https://www.wallonie.be/fr/actualites/panneaux-photovoltaiques-fin-du-compteur-qui-tourne-lenvers)
- [ ] La mise en service d'une installation de 10 kVA au plus est notifiée au gestionnaire de réseau avec le formulaire UP10. — [Wallonie.be, notifier la mise en service](https://www.wallonie.be/fr/demarches/production-delectricite-verte-notifier-au-gestionnaire-de-reseau-de-distribution-la-mise-en-service)
- [ ] Une modification technique (onduleur, extension, démontage) est signalée au gestionnaire de réseau dans les 45 jours calendrier après la réception conforme par l'organisme agréé. — [Wallonie.be, signaler une modification technique](https://www.wallonie.be/fr/demarches/photovoltaique-signaler-une-modification-technique-apportee-une-installation)

NL · Flandre
- [ ] Nieuwe zonnepanelen worden vóór de ingebruikname gekeurd (AREI) en daarna aangemeld in Mijn Fluvius, met de EAN-code, het positieve keuringsattest en het eendraadschema. — [Fluvius, checklist zonnepanelen aanmelden](https://www.fluvius.be/nl/groene-energie/zonnepanelen-aanmelden/checklist-aanmelden)
- [ ] Een thuisbatterij moet sinds 1 januari 2017 aangemeld worden, onder 25 kVA via Mijn Fluvius. — [Fluvius, opslagsysteem aanmelden](https://www.fluvius.be/nl/groene-energie/thuisbatterij/opslagsysteem-aanmelden)
- [ ] Voor panelen van vóór 2021: wordt de digitale meter vanaf 1 april 2026 geplaatst, dan wordt een negatief saldo van de terugdraaiende teller niet meer verrekend. — [Fluvius, zonnepanelen geplaatst vóór 2021](https://www.fluvius.be/nl/meters-en-meterstanden/zonnepanelen/geplaatst-voor-2021)
- [ ] Er is geen Vlaamse premie meer voor een thuisbatterij met een AREI-attest van na 31 maart 2023. — [Vlaanderen.be, premie thuisbatterij stopgezet](https://www.vlaanderen.be/bouwen-wonen-en-energie/groene-energie/zonnepanelen/thuisbatterij/premie-voor-de-aankoop-of-leasing-van-een-thuisbatterij-voor-zelf-opgewekte-energie-stopgezet)

### Domotique
FR · Wallonie
- [ ] Ajouter un circuit est une modification importante, qui demande un contrôle par un organisme agréé. Une modification mineure sur un circuit existant demande seulement une description datée et signée dans le dossier et la mise à jour du plan de position. — [SPF Économie, types de contrôle](https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des)

NL · Flandre
- [ ] Een kring toevoegen is een belangrijke wijziging, die een keuring door een erkend organisme vraagt. Een kleine wijziging op een bestaande kring vraagt enkel een gedateerde en ondertekende beschrijving in het dossier en een bijgewerkt situatieschema. — [FOD Economie, soorten controles](https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van)
- [ ] Mijn VerbouwPremie voor elektriciteit (inkomenscategorie 3 en 4) neemt ook domotica en bewegingsdetectoren op, onder dezelfde voorwaarden als de rest van de installatie. — [Vlaanderen.be, Mijn VerbouwPremie elektriciteit](https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-voorbereidingswerken-voor-sanitair-en-elektriciteit)

Dépannage : aucune règle spécifique affichée.

### Ce qui a été écarté faute de source primaire sûre
- Montant des sanctions en cas de contrôle hors délai, montant de l'amende pour une borne non déclarée en Flandre.
- Base légale wallonne de la déclaration des bornes : seule l'affirmation d'ORES est citée (« ORES indique que… »).
- Règles PEB wallonnes sur les points de recharge (source trouvée : UVCW, pas le SPW).
- Projet de décret flamand confiant la déclaration des bornes à l'organisme de contrôle, projet wallon d'indemnisation des prosumers : textes non adoptés.
- Montant 2026 du tarif prosumer wallon.
- Montant maximal des prêts Rénopack/Rénoprêt : la SWCS annonce 75.000 € (maison) / 60.000 € (appartement), wallonie.be 60.000 € par logement.

### Changements récents à garder en tête
- 1er décembre 2026 : plus de prolongation du délai de mise en conformité (DG Énergie).
- 1er novembre 2026 : fin du plombage obligatoire des différentiels généraux (AR du 13 août 2026).
- 1er octobre 2026 : fin des primes habitation wallonnes, remplacées par des prêts.
- 1er avril 2026 (Flandre) : panneaux d'avant 2021, plus de compensation du solde négatif si le compteur digital est posé à partir de cette date.
- 1er janvier 2026 : Brunehaut (voisine de Tournai) est passée d'ORES à l'AIEG pour l'électricité. Hors zone actuelle, mais à savoir pour les clients de la commune.
