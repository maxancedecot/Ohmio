import type { Lang } from "@/content/data";

// Contenu propre à chaque service, par langue. Les pages FR visent la Wallonie et les pages NL la Flandre :
// les rappels réglementaires sont donc régionaux. Chaque règle cite sa source officielle.
// Rien n'est inventé : pas de prix, pas de délai, pas d'avis. À relire par Maxance avant publication.

export interface Rule { text: string; source: { label: string; url: string } }
export interface Faq { q: string; a: string }
export interface ServiceContent {
  description: string;  // meta description (≈ 150 caractères)
  problem: string;      // le problème du client, en une phrase
  intro: string[];
  included: string[];
  steps: string[];
  rules: Rule[];
  faq: Faq[];
  local?: string;       // phrase pour l'encart ville (lien avec le gestionnaire de réseau, etc.)
}

// Date de consultation des sources officielles citées dans `rules`.
export const RULES_CHECKED_AT = "2026-12-09";

export const SERVICE_CONTENT: Record<string, Record<Lang, ServiceContent>> = {
  conformite: {
    fr: {
      description: "Mise en conformité électrique en Wallonie après un rapport de contrôle négatif ou avant une vente : lecture du rapport, travaux, nouveau contrôle coordonné.",
      problem: "Votre installation a reçu un rapport de contrôle négatif, avant une vente ou après des travaux, et elle doit être remise en ordre.",
      intro: [
        "Le rapport de contrôle, souvent appelé « PV », liste les infractions relevées par l'organisme agréé. Nous le lisons avec vous, nous chiffrons chaque correction et nous réalisons les travaux.",
        "Le nouveau contrôle reste l'affaire d'un organisme agréé indépendant : nous ne délivrons pas le rapport nous-mêmes. Nous préparons l'installation et les documents pour ce passage, et nous le coordonnons.",
      ],
      included: [
        "Lecture du rapport de contrôle et devis poste par poste",
        "Correction des infractions relevées : protections, différentiels, prise de terre, liaisons équipotentielles, câblage",
        "Mise à jour du schéma unifilaire et du plan de position",
        "Coordination du nouveau passage de l'organisme agréé",
        "Un seul interlocuteur pour le vendeur, l'acheteur, l'agence ou le notaire",
      ],
      steps: [
        "Vous nous envoyez le rapport de contrôle : une photo lisible suffit.",
        "Nous chiffrons les corrections, avec une visite si le rapport ne suffit pas.",
        "Nous réalisons les travaux et mettons les plans à jour.",
        "L'organisme agréé repasse. Nous restons votre interlocuteur jusqu'au nouveau rapport.",
      ],
      rules: [
        {
          text: "À la vente d'une habitation dont l'installation date d'avant le 1er octobre 1981 (sans modification importante depuis), le vendeur fait contrôler l'installation par un organisme agréé avant l'acte. Le rapport est remis à l'acheteur.",
          source: {
            label: "SPF Économie, types de contrôle",
            url: "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des",
          },
        },
        {
          text: "Si ce rapport est négatif, le vendeur n'a pas de travaux à faire : l'acheteur dispose de 18 mois à partir de l'acte pour mettre l'installation en ordre et la faire contrôler à nouveau, par l'organisme agréé de son choix.",
          source: {
            label: "RGIE, Livre 1, section 8.4.2",
            url: "https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf",
          },
        },
        {
          text: "Dans les autres cas, un rapport négatif laisse 12 mois à partir de la date de la visite, et le nouveau contrôle est fait par le même organisme.",
          source: {
            label: "SPF Économie, types de contrôle",
            url: "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des",
          },
        },
        {
          text: "Depuis le 1er décembre 2026, la DG Énergie n'accepte plus de demande de prolongation du délai de mise en conformité.",
          source: {
            label: "SPF Économie, note E2-HTEIP-2026-001099",
            url: "https://economie.fgov.be/sites/default/files/Files/Energy/Note-Nota%20E2-HTEIP-2026-001099.pdf",
          },
        },
        {
          text: "Une fois en ordre, une installation domestique est contrôlée à nouveau tous les 25 ans.",
          source: {
            label: "RGIE, Livre 1, section 6.5.2",
            url: "https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf",
          },
        },
      ],
      faq: [
        {
          q: "Qui fait les travaux après un rapport négatif lors d'une vente ?",
          a: "L'acheteur. Le vendeur n'a pas de travaux à faire : l'acheteur dispose de 18 mois à partir de l'acte pour mettre l'installation en ordre et la faire contrôler à nouveau, par l'organisme agréé de son choix. Nous pouvons chiffrer les travaux avant l'acte, pour que chacun sache à quoi s'en tenir.",
        },
        {
          q: "Pouvez-vous délivrer le rapport de conformité ?",
          a: "Non. Le contrôle est réalisé par un organisme agréé indépendant. Nous réalisons les travaux de mise en conformité et coordonnons son passage.",
        },
        {
          q: "Faut-il refaire toute l'installation ?",
          a: "Rarement. Le rapport liste des points précis, et ce sont ces points que nous corrigeons. Si l'installation est très ancienne, une rénovation peut revenir moins cher qu'une longue série de corrections : nous vous le disons dans le devis.",
        },
        {
          q: "Que faut-il préparer pour le nouveau contrôle ?",
          a: "Une installation accessible, le schéma unifilaire et le plan de position à jour, et le rapport précédent. Nous mettons les plans à jour avec les travaux.",
        },
        {
          q: "Travaillez-vous avec les agences immobilières et les notaires ?",
          a: "Oui. Nous pouvons échanger directement avec l'agence ou l'étude pour le suivi du dossier, avec votre accord.",
        },
      ],
    },
    nl: {
      description: "Elektrische installatie in orde brengen in Vlaanderen na een negatief keuringsverslag of vóór een verkoop: verslag gelezen, werken, herkeuring geregeld.",
      problem: "Uw installatie kreeg een negatief keuringsverslag, bij een verkoop of na werken, en moet in orde gebracht worden.",
      intro: [
        "Het keuringsverslag, vaak \"PV\" genoemd, somt de inbreuken op die het erkende organisme vaststelde. Wij lezen het samen met u, prijzen elke correctie en voeren de werken uit.",
        "De herkeuring blijft de taak van een onafhankelijk erkend organisme: wij stellen het verslag niet zelf op. Wij bereiden de installatie en de documenten voor en regelen de herkeuring.",
      ],
      included: [
        "Lezing van het keuringsverslag en offerte per post",
        "Herstel van de vastgestelde inbreuken: beveiligingen, differentieelschakelaars, aarding, equipotentiaalverbindingen, bekabeling",
        "Eendraadschema en situatieschema bijgewerkt",
        "Herkeuring door het erkende organisme geregeld",
        "Eén aanspreekpunt voor verkoper, koper, makelaar of notaris",
      ],
      steps: [
        "U stuurt ons het keuringsverslag: een leesbare foto volstaat.",
        "Wij prijzen de correcties, met een bezoek als het verslag niet volstaat.",
        "Wij voeren de werken uit en werken de schema's bij.",
        "Het erkende organisme komt opnieuw langs. Wij blijven uw aanspreekpunt tot het nieuwe verslag.",
      ],
      rules: [
        {
          text: "Bij de verkoop van een woning met een installatie van vóór 1 oktober 1981 (zonder belangrijke wijziging sindsdien) laat de verkoper de installatie vóór de akte keuren door een erkend organisme. Het verslag wordt aan de koper overhandigd.",
          source: {
            label: "FOD Economie, soorten controles",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van",
          },
        },
        {
          text: "Is dat verslag negatief, dan moet de verkoper geen werken uitvoeren: de koper heeft 18 maanden vanaf de verkoopakte om de installatie in orde te brengen en opnieuw te laten keuren, door een erkend organisme naar keuze.",
          source: {
            label: "FOD Economie, soorten controles",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van",
          },
        },
        {
          text: "In de andere gevallen geeft een negatief verslag 12 maanden vanaf de datum van het bezoek, en de herkeuring gebeurt door hetzelfde organisme.",
          source: {
            label: "FOD Economie, soorten controles",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van",
          },
        },
        {
          text: "Sinds 1 december 2026 aanvaardt de AD Energie geen aanvragen meer om de termijn voor het in orde brengen te verlengen.",
          source: {
            label: "FOD Economie, nota E2-HTEIP-2026-001099",
            url: "https://economie.fgov.be/sites/default/files/Files/Energy/Note-Nota%20E2-HTEIP-2026-001099.pdf",
          },
        },
        {
          text: "Eenmaal in orde wordt een huishoudelijke installatie om de 25 jaar opnieuw gekeurd.",
          source: {
            label: "FOD Economie, Boek 1 van het AREI",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen",
          },
        },
      ],
      faq: [
        {
          q: "Wie voert de werken uit na een negatief verslag bij een verkoop?",
          a: "De koper. De verkoper moet geen werken uitvoeren: de koper heeft 18 maanden vanaf de verkoopakte om de installatie in orde te brengen en opnieuw te laten keuren, door een erkend organisme naar keuze. Wij kunnen de werken al vóór de akte prijzen, zodat iedereen weet waar hij aan toe is.",
        },
        {
          q: "Kunt u het keuringsattest zelf afleveren?",
          a: "Nee. De keuring gebeurt door een onafhankelijk erkend organisme. Wij voeren de werken uit om de installatie in orde te brengen en regelen de herkeuring.",
        },
        {
          q: "Moet de hele installatie vernieuwd worden?",
          a: "Zelden. Het verslag vermeldt precieze punten, en die punten herstellen wij. Is de installatie erg oud, dan kan een renovatie goedkoper uitvallen dan een lange reeks correcties: dat zeggen wij u in de offerte.",
        },
        {
          q: "Wat moet klaarliggen voor de herkeuring?",
          a: "Een bereikbare installatie, het bijgewerkte eendraadschema en situatieschema, en het vorige verslag. Wij werken de schema's bij samen met de werken.",
        },
        {
          q: "Werkt u samen met makelaars en notarissen?",
          a: "Ja. Met uw akkoord overleggen wij rechtstreeks met het kantoor over de opvolging van het dossier.",
        },
      ],
    },
  },
  plans: {
    fr: {
      description: "Schéma unifilaire et plan de position de votre installation en Wallonie, relevés sur place et prêts pour le contrôle par l'organisme agréé.",
      problem: "Le contrôle de votre installation demande des plans que vous n'avez pas, ou qui ne correspondent plus à ce qui est installé.",
      intro: [
        "Le schéma unifilaire décrit chaque circuit à partir du tableau : protections, différentiels, sections de câble. Le plan de position montre où se trouvent les prises, les points lumineux et les appareils dans le logement.",
        "Nous relevons l'installation sur place, circuit par circuit, et dessinons des plans lisibles, dans la forme attendue par les organismes agréés.",
      ],
      included: [
        "Relevé complet sur place, circuit par circuit",
        "Schéma unifilaire du tableau principal et des éventuels sous-tableaux",
        "Plan de position, pièce par pièce",
        "Plans remis en PDF, prêts à imprimer pour le contrôle",
        "Liste des points qui risquent de ne pas passer le contrôle, s'il y en a",
      ],
      steps: [
        "Vous nous indiquez le type de bien et la date du contrôle, s'il est déjà prévu.",
        "Nous relevons l'installation sur place.",
        "Nous dessinons le schéma unifilaire et le plan de position.",
        "Vous recevez les plans, prêts pour l'organisme agréé.",
      ],
      rules: [
        {
          text: "Pour le contrôle, le propriétaire fournit au moins le schéma unifilaire, le plan de position et, s'il l'a, le code EAN à 18 chiffres.",
          source: {
            label: "SPF Économie, contrôle des installations",
            url: "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations",
          },
        },
        {
          text: "Le dossier de l'installation, en deux exemplaires, rassemble schémas, plans, rapports de contrôle, description des modifications mineures et documentation des équipements. Pour une installation postérieure à 1981 déjà contrôlée, il suffit à la vente de le remettre à l'acheteur ; s'il est incomplet ou perdu, un nouveau contrôle est nécessaire.",
          source: {
            label: "SPF Économie, Livre 1 du RGIE",
            url: "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/livre-1-du-reglement-general",
          },
        },
        {
          text: "Une modification mineure, comme une prise ajoutée sur un circuit existant, ne demande pas de contrôle, mais une description datée et signée dans le dossier et la mise à jour du plan de position.",
          source: {
            label: "SPF Économie, types de contrôle",
            url: "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des",
          },
        },
      ],
      faq: [
        {
          q: "Mes anciens plans suffisent-ils ?",
          a: "Seulement s'ils correspondent exactement à l'installation actuelle. Un circuit ajouté ou modifié depuis doit y figurer, sinon l'organisme le relève.",
        },
        {
          q: "Pouvez-vous faire les plans sans corriger l'installation ?",
          a: "Oui. Les plans décrivent l'installation telle qu'elle est. Si nous voyons des points qui ne passeront pas le contrôle, nous vous les signalons, sans obligation de nous confier les travaux.",
        },
        {
          q: "Combien de temps dure le relevé ?",
          a: "Cela dépend de la taille du logement et du nombre de circuits. Nous vous donnons une estimation avec le devis.",
        },
        {
          q: "Faites-vous les plans d'un appartement ou d'un commerce ?",
          a: "Oui. Indiquez le type de bien dans votre demande : pour un immeuble, chaque logement et les communs ont leurs propres plans.",
        },
      ],
    },
    nl: {
      description: "Eendraadschema en situatieschema van uw installatie in Vlaanderen, ter plaatse opgemeten en klaar voor de keuring door het erkende organisme.",
      problem: "Voor de keuring van uw installatie zijn schema's nodig die u niet hebt, of die niet meer overeenkomen met wat er geplaatst is.",
      intro: [
        "Het eendraadschema beschrijft elke kring vanaf de verdeelkast: beveiligingen, differentieelschakelaars, kabelsecties. Het situatieschema toont waar stopcontacten, lichtpunten en toestellen zich in de woning bevinden.",
        "Wij nemen de installatie ter plaatse op, kring per kring, en tekenen duidelijke schema's in de vorm die de erkende organismen verwachten.",
      ],
      included: [
        "Volledige opname ter plaatse, kring per kring",
        "Eendraadschema van de hoofdverdeelkast en eventuele onderverdeelkasten",
        "Situatieschema, kamer per kamer",
        "Schema's in pdf, klaar om af te drukken voor de keuring",
        "Lijst van punten die bij de keuring problemen kunnen geven, als die er zijn",
      ],
      steps: [
        "U vermeldt het type woning en de datum van de keuring, als die al vastligt.",
        "Wij nemen de installatie ter plaatse op.",
        "Wij tekenen het eendraadschema en het situatieschema.",
        "U ontvangt de schema's, klaar voor het erkende organisme.",
      ],
      rules: [
        {
          text: "Voor de keuring bezorgt de eigenaar minstens het eendraadschema, het situatieschema en, als hij die heeft, de EAN-code van 18 cijfers.",
          source: {
            label: "FOD Economie, controle van huishoudelijke installaties",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke",
          },
        },
        {
          text: "Het dossier van de installatie, in twee exemplaren, bevat schema's, plannen, keuringsverslagen, de beschrijving van kleine wijzigingen en de documentatie van de toestellen. Voor een installatie van na 1981 die al gekeurd werd, volstaat het bij verkoop dit dossier aan de koper te geven; is het onvolledig of verloren, dan is een nieuwe keuring nodig.",
          source: {
            label: "FOD Economie, Boek 1 van het AREI",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen",
          },
        },
        {
          text: "Een kleine wijziging, zoals een stopcontact op een bestaande kring, vraagt geen keuring, wel een gedateerde en ondertekende beschrijving in het dossier en een bijgewerkt situatieschema.",
          source: {
            label: "FOD Economie, soorten controles",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van",
          },
        },
      ],
      faq: [
        {
          q: "Volstaan mijn oude schema's?",
          a: "Alleen als ze precies overeenkomen met de huidige installatie. Een kring die sindsdien werd toegevoegd of gewijzigd, moet erop staan, anders noteert het organisme dat.",
        },
        {
          q: "Kunt u de schema's maken zonder de installatie aan te passen?",
          a: "Ja. De schema's beschrijven de installatie zoals ze is. Zien wij punten die de keuring niet zullen doorstaan, dan melden wij ze u, zonder verplichting om ons de werken toe te vertrouwen.",
        },
        { q: "Hoe lang duurt de opname?", a: "Dat hangt af van de grootte van de woning en het aantal kringen. Wij geven u een inschatting bij de offerte." },
        {
          q: "Maakt u ook schema's voor een appartement of een handelszaak?",
          a: "Ja. Vermeld het type gebouw in uw aanvraag: in een appartementsgebouw heeft elke wooneenheid en de gemeenschappelijke delen eigen schema's.",
        },
      ],
    },
  },
  tableau: {
    fr: {
      description: "Remplacement de tableau électrique à fusibles ou vétuste en Wallonie : nouveau tableau avec disjoncteurs et différentiels, plans à jour, prêt pour le contrôle.",
      problem: "Votre tableau a encore des fusibles à visser, il chauffe, il manque de place, ou le contrôle l'a refusé.",
      intro: [
        "Un tableau moderne protège chaque circuit avec un disjoncteur adapté à la section du câble, et protège les personnes avec des différentiels. C'est souvent la pièce centrale d'une mise en conformité.",
        "Nous dimensionnons le nouveau tableau selon vos circuits et vos projets (borne de recharge, pompe à chaleur, cuisine), pour ne pas devoir le refaire dans deux ans.",
      ],
      included: [
        "Relevé des circuits existants et de vos projets",
        "Dépose de l'ancien tableau",
        "Nouveau tableau avec disjoncteurs, différentiels et place de réserve",
        "Repérage clair de chaque circuit",
        "Schéma unifilaire mis à jour",
        "Coordination avec le gestionnaire de réseau si le compteur ou le branchement doit être modifié",
      ],
      steps: [
        "Visite pour relever les circuits et vos besoins.",
        "Devis avec la composition du nouveau tableau.",
        "Remplacement, avec une coupure de courant planifiée avec vous.",
        "Plans mis à jour et, si nécessaire, passage de l'organisme agréé.",
      ],
      rules: [
        {
          text: "Remplacer le tableau autrement qu'à l'identique est une modification importante : l'installation doit être contrôlée par un organisme agréé.",
          source: {
            label: "SPF Économie, types de contrôle",
            url: "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des",
          },
        },
        {
          text: "Pour une installation d'avant 1981, le gestionnaire de réseau n'augmente la puissance du raccordement que sur la base d'un rapport de contrôle positif.",
          source: {
            label: "SPF Économie, types de contrôle",
            url: "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des",
          },
        },
        {
          text: "Depuis le 1er novembre 2026, le plombage des différentiels généraux d'une installation domestique n'est plus obligatoire.",
          source: { label: "Arrêté royal du 13 août 2026, Moniteur belge", url: "https://www.ejustice.just.fgov.be/eli/besluit/2026/08/13/2026006432/staatsblad" },
        },
      ],
      faq: [
        {
          q: "Combien de temps suis-je sans courant ?",
          a: "Le temps de reprendre les circuits sur le nouveau tableau. Nous planifions la coupure avec vous et vous indiquons sa durée dans le devis.",
        },
        {
          q: "Mon tableau peut-il accueillir une borne de recharge ?",
          a: "Une borne demande un circuit dédié et une protection adaptée, et la puissance de votre raccordement doit suivre. Nous le vérifions à la visite et, si le tableau est remplacé, nous prévoyons la place.",
        },
        {
          q: "Faut-il changer les câbles en même temps ?",
          a: "Pas forcément. Des câbles en bon état et de section suffisante peuvent être repris sur le nouveau tableau. Nous le vérifions circuit par circuit.",
        },
      ],
      local: "Si le compteur ou le branchement doit être modifié, la demande se fait auprès de {grd}, le gestionnaire du réseau électrique de la commune. Nous vous indiquons la marche à suivre.",
    },
    nl: {
      description: "Oude zekeringkast vervangen in Vlaanderen: nieuwe verdeelkast met automaten en differentieelschakelaars, schema's bijgewerkt, klaar voor de keuring.",
      problem: "Uw zekeringkast heeft nog schroefzekeringen, wordt warm, zit vol, of werd bij de keuring afgekeurd.",
      intro: [
        "Een moderne verdeelkast beveiligt elke kring met een automaat die past bij de kabelsectie, en beschermt de bewoners met differentieelschakelaars. Ze is vaak het hart van een installatie die in orde gebracht moet worden.",
        "Wij stemmen de nieuwe verdeelkast af op uw kringen en uw plannen (laadpaal, warmtepomp, keuken), zodat ze over twee jaar niet opnieuw vervangen moet worden.",
      ],
      included: [
        "Opname van de bestaande kringen en van uw plannen",
        "Demontage van de oude zekeringkast",
        "Nieuwe verdeelkast met automaten, differentieelschakelaars en reserveplaats",
        "Duidelijke benaming van elke kring",
        "Eendraadschema bijgewerkt",
        "Afstemming met de netbeheerder als de meter of de aansluiting aangepast moet worden",
      ],
      steps: [
        "Bezoek om de kringen en uw noden op te nemen.",
        "Offerte met de samenstelling van de nieuwe verdeelkast.",
        "Vervanging, met een stroomonderbreking die wij samen met u plannen.",
        "Schema's bijgewerkt en, indien nodig, keuring door het erkende organisme.",
      ],
      rules: [
        {
          text: "De verdeelkast vervangen door een niet-identieke kast is een belangrijke wijziging: de installatie moet gekeurd worden door een erkend organisme.",
          source: {
            label: "FOD Economie, soorten controles",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van",
          },
        },
        {
          text: "Een aansluiting vergroten of versterken vraagt een nieuwe AREI-keuring.",
          source: {
            label: "Vlaanderen.be, aansluiting voor elektriciteit",
            url: "https://www.vlaanderen.be/bouwen-wonen-en-energie/elektriciteit-en-aardgas/aansluiting-voor-elektriciteit-of-aardgas",
          },
        },
        {
          text: "Sinds 1 november 2026 moeten de algemene differentieelschakelaars van een huishoudelijke installatie niet meer verzegeld worden.",
          source: {
            label: "Koninklijk besluit van 13 augustus 2026, Belgisch Staatsblad",
            url: "https://www.ejustice.just.fgov.be/eli/besluit/2026/08/13/2026006432/staatsblad",
          },
        },
      ],
      faq: [
        {
          q: "Hoe lang zit ik zonder stroom?",
          a: "De tijd om de kringen op de nieuwe verdeelkast aan te sluiten. Wij plannen de onderbreking met u en vermelden de duur in de offerte.",
        },
        {
          q: "Is mijn verdeelkast klaar voor een laadpaal?",
          a: "Een laadpaal vraagt een aparte kring en een aangepaste beveiliging, en het vermogen van uw aansluiting moet volgen. Wij kijken dat na bij het bezoek en voorzien de plaats als de kast vervangen wordt.",
        },
        {
          q: "Moeten de kabels tegelijk vervangen worden?",
          a: "Niet noodzakelijk. Kabels in goede staat en met voldoende sectie kunnen op de nieuwe kast aangesloten worden. Wij controleren dat kring per kring.",
        },
      ],
      local: "Moet de meter of de aansluiting aangepast worden, dan gebeurt de aanvraag bij {grd}, de distributienetbeheerder van de gemeente. Wij zeggen u hoe dat verloopt.",
    },
  },
  borne: {
    fr: {
      description: "Installation de borne de recharge à domicile en Wallonie : vérification du tableau et du raccordement, circuit dédié, pose, mise en service et plans à jour.",
      problem: "Vous voulez recharger votre voiture électrique chez vous, en sécurité et sans faire sauter l'installation.",
      intro: [
        "Une borne tire beaucoup de courant pendant des heures. Elle demande un circuit dédié, des protections adaptées et un raccordement qui suit.",
        "Avant la pose, nous vérifions votre tableau, la puissance de votre raccordement et le trajet jusqu'à la place de parking. Vous savez exactement ce qui est nécessaire avant de commander.",
      ],
      included: [
        "Vérification du tableau, de la prise de terre et de la puissance disponible",
        "Circuit dédié et protections adaptées à la borne",
        "Pose et raccordement de la borne, au mur ou sur pied",
        "Mise en service et test de recharge",
        "Plans mis à jour et contrôle par un organisme agréé si nécessaire",
      ],
      steps: [
        "Vous nous dites quel véhicule vous avez et où vous vous garez.",
        "Nous vérifions le tableau et le raccordement, sur place ou sur photos.",
        "Devis avec la borne conseillée, ou celle que vous avez déjà choisie.",
        "Pose, mise en service et explication de l'utilisation.",
      ],
      rules: [
        {
          text: "Ajouter un circuit est une modification importante : la borne et son circuit doivent être contrôlés par un organisme agréé.",
          source: {
            label: "SPF Économie, types de contrôle",
            url: "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des",
          },
        },
        {
          text: "ORES indique que la déclaration de la borne de recharge est obligatoire.",
          source: {
            label: "ORES, recharger son véhicule à domicile",
            url: "https://media.ores.be/ores-cms/zupjxzv1/ores_depliant_recharger_vehicule_domicile_fr_us_web.pdf",
          },
        },
        {
          text: "La réduction d'impôt fédérale pour les bornes a couvert les dépenses du 1er septembre 2021 au 31 août 2024 : elle n'existe plus.",
          source: {
            label: "SPF Finances, bornes de recharge",
            url: "https://fin.belgium.be/fr/particuliers/avantages-fiscaux/bornes-de-recharge-pour-voitures-electriques",
          },
        },
      ],
      faq: [
        {
          q: "Quelle puissance de borne choisir ?",
          a: "Elle dépend de votre raccordement (monophasé ou triphasé, et son calibre), de votre voiture et de vos trajets. Pour une recharge de nuit, une puissance modeste suffit souvent. Nous vous conseillons après avoir vu le tableau.",
        },
        {
          q: "Faut-il renforcer mon raccordement ?",
          a: "Pas toujours. Une borne avec gestion de charge adapte sa puissance à votre consommation du moment. Si cela ne suffit pas, le renforcement se demande au gestionnaire de réseau.",
        },
        {
          q: "Pouvez-vous installer une borne que j'ai déjà achetée ?",
          a: "Oui, si elle convient à votre installation. Indiquez sa référence dans votre demande.",
        },
      ],
      local: "Si la puissance de votre raccordement doit être augmentée, la demande se fait auprès de {grd}, le gestionnaire du réseau électrique de la commune.",
    },
    nl: {
      description: "Laadpaal thuis laten installeren in Vlaanderen: controle van verdeelkast en aansluiting, aparte kring, plaatsing, ingebruikname en schema's bijgewerkt.",
      problem: "U wilt uw elektrische wagen thuis opladen, veilig en zonder dat de installatie uitvalt.",
      intro: [
        "Een laadpaal trekt urenlang veel stroom. Hij vraagt een aparte kring, aangepaste beveiligingen en een aansluiting die volgt.",
        "Vóór de plaatsing controleren wij uw verdeelkast, het vermogen van uw aansluiting en de weg tot de parkeerplaats. U weet precies wat nodig is voor u iets bestelt.",
      ],
      included: [
        "Controle van verdeelkast, aarding en beschikbaar vermogen",
        "Aparte kring en beveiligingen aangepast aan de laadpaal",
        "Plaatsing en aansluiting van de laadpaal, aan de muur of op een voet",
        "Ingebruikname en laadtest",
        "Schema's bijgewerkt en keuring door een erkend organisme indien nodig",
      ],
      steps: [
        "U vertelt ons welke wagen u hebt en waar u parkeert.",
        "Wij controleren verdeelkast en aansluiting, ter plaatse of op foto's.",
        "Offerte met de aangeraden laadpaal, of de laadpaal die u al koos.",
        "Plaatsing, ingebruikname en uitleg over het gebruik.",
      ],
      rules: [
        {
          text: "Een kring toevoegen is een belangrijke wijziging: de laadpaal en zijn kring moeten gekeurd worden door een erkend organisme.",
          source: {
            label: "FOD Economie, soorten controles",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van",
          },
        },
        {
          text: "Een private laadpaal van 5 kVA of meer op het laagspanningsnet meldt u in Mijn Fluvius. Een plug-and-play-laadkabel hoeft niet gemeld te worden.",
          source: { label: "Fluvius, laadpaal melden", url: "https://www.fluvius.be/nl/elektrisch-rijden/wat-doet-fluvius/laadpaal-melden" },
        },
        {
          text: "Bij een nieuwe woning met een parking van minstens 2 plaatsen (aanvraag sinds 11 maart 2021) zijn wachtbuizen of kabelgoten voor elke plaats verplicht; kabels en laadpaal zelf niet.",
          source: {
            label: "Vlaanderen.be, verplichtingen voor laadpunten",
            url: "https://www.vlaanderen.be/mobiliteit-en-openbare-werken/duurzame-mobiliteit/milieuvriendelijke-voertuigen/een-elektrische-wagen-laden/verplichtingen-voor-laadpunten-bij-parkings",
          },
        },
        {
          text: "Mijn VerbouwPremie komt niet tussen voor laadpalen.",
          source: {
            label: "Vlaanderen.be, Mijn VerbouwPremie elektriciteit",
            url: "https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-voorbereidingswerken-voor-sanitair-en-elektriciteit",
          },
        },
      ],
      faq: [
        {
          q: "Welk laadvermogen kiezen?",
          a: "Dat hangt af van uw aansluiting (eenfasig of driefasig, en de amperage), uw wagen en uw verplaatsingen. Om 's nachts te laden volstaat een bescheiden vermogen vaak. Wij adviseren u nadat wij de verdeelkast gezien hebben.",
        },
        {
          q: "Moet mijn aansluiting verzwaard worden?",
          a: "Niet altijd. Een laadpaal met dynamisch lastbeheer past zijn vermogen aan uw verbruik op dat moment aan. Volstaat dat niet, dan vraagt u een zwaardere aansluiting aan bij de netbeheerder.",
        },
        { q: "Kunt u een laadpaal plaatsen die ik al gekocht heb?", a: "Ja, als hij bij uw installatie past. Vermeld de referentie in uw aanvraag." },
      ],
      local: "Moet het vermogen van uw aansluiting verhoogd worden, dan gebeurt de aanvraag bij {grd}, de distributienetbeheerder van de gemeente.",
    },
  },
  renovation: {
    fr: {
      description: "Rénovation électrique complète en Wallonie : nouvelle installation du tableau aux prises, plans et contrôle par un organisme agréé. Visite et devis gratuits.",
      problem: "Votre installation est ancienne, insuffisante ou dangereuse, et des corrections au cas par cas ne suffisent plus.",
      intro: [
        "Une rénovation complète remplace le tableau, les câbles, les prises et les interrupteurs, et vous donne une installation conforme, dimensionnée pour vos usages actuels.",
        "Elle se coordonne avec vos autres travaux (plafonnage, cuisine, isolation) : nous intervenons avant les finitions pour encastrer proprement, puis nous revenons poser l'appareillage.",
      ],
      included: [
        "Visite et devis gratuits",
        "Plan des circuits selon vos pièces et vos usages",
        "Nouveau tableau, câblage, prises, interrupteurs et points lumineux",
        "Coordination avec les autres corps de métier",
        "Schéma unifilaire et plan de position",
        "Contrôle par un organisme agréé à la fin des travaux",
      ],
      steps: [
        "Visite : nous faisons le tour de l'installation et de vos projets.",
        "Devis détaillé, pièce par pièce.",
        "Travaux en deux temps : encastrement avant les finitions, appareillage ensuite.",
        "Plans, contrôle par l'organisme agréé et remise du dossier.",
      ],
      rules: [
        {
          text: "Après une rénovation complète, l'installation est contrôlée comme une installation neuve, avant sa mise en usage.",
          source: {
            label: "RGIE, Livre 1, sections 6.4 et 8.4.2",
            url: "https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf",
          },
        },
        {
          text: "À la vente, si vendeur et acheteur conviennent d'une rénovation complète de l'installation (ou d'une démolition) et l'inscrivent dans l'acte, le contrôle à la vente n'a pas lieu ; l'acheteur en informe la DG Énergie.",
          source: {
            label: "SPF Économie, types de contrôle",
            url: "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des",
          },
        },
        {
          text: "Les primes habitation wallonnes ont pris fin le 30 septembre 2026. Depuis le 1er octobre 2026, l'aide passe par des prêts (Rénopack, Rénoprêt), qui admettent la mise en conformité de l'installation électrique ; les travaux ne peuvent pas commencer avant la signature du prêt.",
          source: {
            label: "Wallonie.be et SWCS, nouveau régime de soutien",
            url: "https://wallonie.be/fr/actualites/renovation-energetique-le-nouveau-regime-de-soutien-entre-en-vigueur-le-1er-octobre",
          },
        },
      ],
      faq: [
        {
          q: "Peut-on rénover en habitant les lieux ?",
          a: "Oui, pièce par pièce, avec une alimentation provisoire. Cela prend plus de temps que dans un logement vide ; nous en tenons compte dans le planning.",
        },
        {
          q: "Faut-il refaire tout le câblage ?",
          a: "Pas forcément. Des câbles récents, de section suffisante et bien posés peuvent être conservés. Nous le vérifions à la visite et le détaillons dans le devis.",
        },
        {
          q: "Pouvez-vous prévoir une borne, une pompe à chaleur ou des panneaux solaires ?",
          a: "Oui. Prévoir les circuits et la place dans le tableau pendant la rénovation coûte peu et évite de rouvrir les murs plus tard.",
        },
      ],
      local: "Si la rénovation demande un raccordement plus puissant ou le déplacement du compteur, la demande se fait auprès de {grd}, le gestionnaire du réseau électrique de la commune.",
    },
    nl: {
      description: "Volledige elektrische renovatie in Vlaanderen: nieuwe installatie van verdeelkast tot stopcontact, schema's en keuring door een erkend organisme.",
      problem: "Uw installatie is oud, ontoereikend of onveilig, en losse correcties volstaan niet meer.",
      intro: [
        "Een volledige renovatie vervangt verdeelkast, kabels, stopcontacten en schakelaars, en geeft u een conforme installatie die past bij hoe u vandaag woont.",
        "Ze wordt afgestemd op uw andere werken (pleisterwerk, keuken, isolatie): wij komen vóór de afwerking om netjes in te bouwen, en daarna om de schakelaars en stopcontacten te plaatsen.",
      ],
      included: [
        "Gratis bezoek en offerte",
        "Plan van de kringen volgens uw kamers en uw gebruik",
        "Nieuwe verdeelkast, bekabeling, stopcontacten, schakelaars en lichtpunten",
        "Afstemming met de andere vakmensen",
        "Eendraadschema en situatieschema",
        "Keuring door een erkend organisme na de werken",
      ],
      steps: [
        "Bezoek: wij overlopen de installatie en uw plannen.",
        "Gedetailleerde offerte, kamer per kamer.",
        "Werken in twee fasen: inbouw vóór de afwerking, schakelmateriaal daarna.",
        "Schema's, keuring door het erkende organisme en overhandiging van het dossier.",
      ],
      rules: [
        {
          text: "Na een volledige renovatie wordt de installatie gekeurd zoals een nieuwe installatie, vóór de ingebruikname.",
          source: {
            label: "FOD Economie, Boek 1 van het AREI",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen",
          },
        },
        {
          text: "Mijn VerbouwPremie voor elektriciteit (inkomenscategorie 3 en 4): 35 % of 50 % van een factuur tussen 1.000 en 6.000 euro excl. btw, voor een woning aangesloten vóór 1 januari 2006, met een AREI-keuringsattest van na de werken.",
          source: {
            label: "Vlaanderen.be, Mijn VerbouwPremie elektriciteit",
            url: "https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-voorbereidingswerken-voor-sanitair-en-elektriciteit",
          },
        },
        {
          text: "Wie sinds 1 januari 2023 een woning met EPC-label E of F koopt, moet binnen 6 jaar na de akte minstens label D halen.",
          source: {
            label: "Vlaanderen.be, renovatieverplichting",
            url: "https://www.vlaanderen.be/bouwen-wonen-en-energie/kopen-en-verkopen/een-huis-of-appartement-kopen/renovatieverplichting-voor-residentiele-gebouwen",
          },
        },
      ],
      faq: [
        {
          q: "Kan er gerenoveerd worden terwijl wij er wonen?",
          a: "Ja, kamer per kamer, met een voorlopige voeding. Dat duurt langer dan in een lege woning; wij houden daar rekening mee in de planning.",
        },
        {
          q: "Moet alle bekabeling vervangen worden?",
          a: "Niet noodzakelijk. Recente kabels met voldoende sectie die goed geplaatst zijn, kunnen blijven. Wij controleren dat bij het bezoek en vermelden het in de offerte.",
        },
        {
          q: "Kunt u een laadpaal, warmtepomp of zonnepanelen voorzien?",
          a: "Ja. Kringen en plaats in de verdeelkast voorzien tijdens de renovatie kost weinig en voorkomt dat de muren later opnieuw open moeten.",
        },
      ],
      local: "Vraagt de renovatie een zwaardere aansluiting of een verplaatsing van de meter, dan gebeurt de aanvraag bij {grd}, de distributienetbeheerder van de gemeente.",
    },
  },
  neuf: {
    fr: {
      description: "Installation électrique de votre construction neuve en Wallonie, du plan des circuits au contrôle avant la mise sous tension par le gestionnaire de réseau.",
      problem: "Vous construisez et il vous faut une installation complète, contrôlée à temps pour le raccordement au réseau.",
      intro: [
        "Dans une construction neuve, l'électricité se prépare dès le gros œuvre : gaines, boîtes d'encastrement, emplacement du tableau et du compteur. Un bon plan à ce stade évite les saignées plus tard.",
        "La première mise sous tension suppose un contrôle positif par un organisme agréé. Nous planifions ce contrôle avec l'avancement du chantier.",
      ],
      included: [
        "Plan des circuits avec vous, pièce par pièce",
        "Gaines et boîtes posées pendant le gros œuvre",
        "Tableau, câblage, prises, interrupteurs et éclairage",
        "Attentes pour borne, pompe à chaleur, panneaux solaires ou domotique",
        "Schéma unifilaire et plan de position",
        "Coordination du contrôle et des démarches de raccordement",
      ],
      steps: [
        "Nous partons des plans de l'architecte et de vos usages.",
        "Gaines et boîtes pendant le gros œuvre.",
        "Câblage, tableau et appareillage après les finitions.",
        "Contrôle par l'organisme agréé, puis raccordement par le gestionnaire de réseau.",
      ],
      rules: [
        {
          text: "Toute installation est contrôlée par un organisme agréé avant sa première mise en usage. Si le contrôle relève des infractions, elle ne peut pas être mise en usage.",
          source: {
            label: "RGIE, Livre 1, sections 6.4.1 et 9.1.3.1",
            url: "https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf",
          },
        },
        {
          text: "Tout nouveau bâtiment dont les fondations descendent à au moins 60 cm reçoit une boucle de terre en fond de fouille, sous les murs extérieurs, en cuivre de 35 mm² au moins.",
          source: {
            label: "RGIE, Livre 1, section 5.4.2.1",
            url: "https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf",
          },
        },
        {
          text: "Pour un raccordement provisoire de chantier, ORES demande une installation réceptionnée par un organisme agréé, avec le certificat disponible le jour du rendez-vous.",
          source: { label: "ORES, fiche E-15", url: "https://media.ores.be/ores-cms/ymcblukf/ores_fiche_e-15_demande_raccordement_provisoire_chantier_fr_web.pdf" },
        },
      ],
      faq: [
        {
          q: "Quand faut-il faire appel à l'électricien ?",
          a: "Avant que le gros œuvre soit fermé : les gaines se posent dans les murs et les dalles. Contactez-nous dès que vous avez les plans de l'architecte.",
        },
        {
          q: "Faut-il prévoir la borne ou les panneaux dès maintenant ?",
          a: "Prévoir les gaines et la place dans le tableau coûte peu pendant le chantier et évite des travaux plus tard, même si l'équipement vient après.",
        },
        {
          q: "Le contrôle est-il compris dans le devis ?",
          a: "Nous coordonnons le passage de l'organisme agréé. Le devis précise si son intervention est comprise ou facturée à part.",
        },
      ],
      local: "Le raccordement au réseau se demande auprès de {grd}, le gestionnaire du réseau électrique de la commune. Nous vous indiquons les documents à fournir.",
    },
    nl: {
      description: "Elektrische installatie van uw nieuwbouw in Vlaanderen, van het plan van de kringen tot de keuring vóór de aansluiting door de netbeheerder.",
      problem: "U bouwt en hebt een volledige installatie nodig, op tijd gekeurd voor de aansluiting op het net.",
      intro: [
        "In een nieuwbouw wordt de elektriciteit al tijdens de ruwbouw voorbereid: buizen, inbouwdozen, plaats van verdeelkast en meter. Een goed plan in die fase voorkomt later kappen in de muren.",
        "De eerste inschakeling veronderstelt een positieve keuring door een erkend organisme. Wij plannen die keuring mee met de vordering van de werf.",
      ],
      included: [
        "Plan van de kringen met u, kamer per kamer",
        "Buizen en dozen geplaatst tijdens de ruwbouw",
        "Verdeelkast, bekabeling, stopcontacten, schakelaars en verlichting",
        "Voorbereiding voor laadpaal, warmtepomp, zonnepanelen of domotica",
        "Eendraadschema en situatieschema",
        "Keuring en aansluitingsaanvraag geregeld",
      ],
      steps: [
        "Wij vertrekken van de plannen van de architect en van uw gebruik.",
        "Buizen en dozen tijdens de ruwbouw.",
        "Bekabeling, verdeelkast en schakelmateriaal na de afwerking.",
        "Keuring door het erkende organisme, daarna aansluiting door de netbeheerder.",
      ],
      rules: [
        {
          text: "Een nieuwe elektrische aansluiting moet gekeurd worden (AREI-keuringsattest) vóór de indienststelling.",
          source: {
            label: "Vlaanderen.be, aansluiting voor elektriciteit",
            url: "https://www.vlaanderen.be/bouwen-wonen-en-energie/elektriciteit-en-aardgas/aansluiting-voor-elektriciteit-of-aardgas",
          },
        },
        {
          text: "Elk nieuw gebouw waarvan de funderingen minstens 60 cm diep gaan, krijgt een aardlus onder in de funderingssleuf, onder de buitenmuren, in koper van minstens 35 mm².",
          source: {
            label: "FOD Economie, Boek 1 van het AREI",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen",
          },
        },
        {
          text: "Bij een nieuwe woning met een parking van minstens 2 plaatsen (aanvraag sinds 11 maart 2021) zijn wachtbuizen of kabelgoten voor laadpunten aan elke plaats verplicht.",
          source: {
            label: "Vlaanderen.be, verplichtingen voor laadpunten",
            url: "https://www.vlaanderen.be/mobiliteit-en-openbare-werken/duurzame-mobiliteit/milieuvriendelijke-voertuigen/een-elektrische-wagen-laden/verplichtingen-voor-laadpunten-bij-parkings",
          },
        },
      ],
      faq: [
        {
          q: "Wanneer schakelt u de elektricien in?",
          a: "Voordat de ruwbouw dicht is: de buizen komen in de muren en de vloerplaten. Neem contact op zodra u de plannen van de architect hebt.",
        },
        {
          q: "Moeten laadpaal of zonnepanelen nu al voorzien worden?",
          a: "Buizen en plaats in de verdeelkast voorzien kost weinig tijdens de werf en voorkomt later werken, ook als de toestellen pas later komen.",
        },
        {
          q: "Zit de keuring in de offerte?",
          a: "Wij regelen de keuring door het erkende organisme. De offerte vermeldt of die inbegrepen is of apart aangerekend wordt.",
        },
      ],
      local: "De aansluiting op het net vraagt u aan bij {grd}, de distributienetbeheerder van de gemeente. Wij zeggen u welke documenten nodig zijn.",
    },
  },
  depannage: {
    fr: {
      description: "Dépannage électrique en Wallonie : différentiel qui saute, panne de courant, prise qui chauffe. Recherche de la cause et réparation durable.",
      problem: "Le courant saute, une partie de la maison est dans le noir, ou une prise sent le chaud.",
      intro: [
        "Un différentiel qui saute signale un défaut : un appareil, un câble abîmé, de l'humidité dans une boîte. Le réarmer sans chercher la cause, c'est attendre la prochaine coupure.",
        "Nous testons les circuits un à un, mesurons leur isolement et trouvons l'origine du défaut avant de réparer.",
      ],
      included: [
        "Diagnostic : test des circuits et mesure d'isolement",
        "Recherche de l'appareil ou du câble en défaut",
        "Réparation ou remplacement de la pièce en cause",
        "Explication claire de ce qui s'est passé",
        "Devis séparé si des travaux plus importants sont nécessaires",
      ],
      steps: [
        "Vous décrivez la panne : ce qui saute, quand, depuis quand.",
        "Nous vous donnons les premiers gestes de sécurité.",
        "Sur place, nous cherchons la cause, circuit par circuit.",
        "Réparation, ou devis si le problème demande plus de travaux.",
      ],
      rules: [],
      faq: [
        {
          q: "Que faire en attendant l'électricien ?",
          a: "Si une prise ou un appareil chauffe ou sent le brûlé, coupez le circuit au tableau et ne le réarmez pas. Si un différentiel saute, débranchez les appareils du circuit et réarmez : s'il tient, l'un d'eux est probablement en cause.",
        },
        {
          q: "Pourquoi mon différentiel saute-t-il quand il pleut ?",
          a: "Souvent à cause d'humidité dans un circuit extérieur : éclairage de jardin, prise de terrasse, boîte mal protégée. Un défaut d'isolement ne disparaît pas tout seul : il faut le trouver.",
        },
        {
          q: "La panne vient-elle de chez moi ou du réseau ?",
          a: "Si vos voisins sont aussi sans courant, la panne est probablement sur le réseau et c'est le gestionnaire de réseau qu'il faut appeler. Si vous êtes seul touché, le problème est en général dans votre installation.",
        },
      ],
      local: "Si tout le quartier est privé de courant, la panne est sur le réseau : c'est {grd}, le gestionnaire du réseau électrique de la commune, qu'il faut prévenir.",
    },
    nl: {
      description: "Elektrische depannage in Vlaanderen: differentieel dat uitvalt, stroompanne, stopcontact dat warm wordt. De oorzaak gezocht en duurzaam hersteld.",
      problem: "De stroom valt uit, een deel van het huis zit zonder licht, of een stopcontact ruikt warm.",
      intro: [
        "Een differentieelschakelaar die uitvalt, wijst op een fout: een toestel, een beschadigde kabel, vocht in een doos. Hem gewoon terug inschakelen is wachten op de volgende onderbreking.",
        "Wij testen de kringen één voor één, meten de isolatie en vinden de oorzaak voor wij herstellen.",
      ],
      included: [
        "Diagnose: test van de kringen en isolatiemeting",
        "Opsporing van het defecte toestel of de defecte kabel",
        "Herstelling of vervanging van het onderdeel in kwestie",
        "Duidelijke uitleg over wat er gebeurde",
        "Aparte offerte als grotere werken nodig zijn",
      ],
      steps: [
        "U beschrijft de panne: wat valt uit, wanneer, sinds wanneer.",
        "Wij geven u de eerste veiligheidstips.",
        "Ter plaatse zoeken wij de oorzaak, kring per kring.",
        "Herstelling, of een offerte als het probleem meer werk vraagt.",
      ],
      rules: [],
      faq: [
        {
          q: "Wat doe ik in afwachting van de elektricien?",
          a: "Wordt een stopcontact of toestel warm of ruikt het verbrand, schakel de kring dan uit in de verdeelkast en zet hem niet terug aan. Valt een differentieel uit, trek dan de stekkers van die kring uit en schakel opnieuw in: blijft hij aan, dan ligt het waarschijnlijk aan een van de toestellen.",
        },
        {
          q: "Waarom valt mijn differentieel uit als het regent?",
          a: "Vaak door vocht in een buitenkring: tuinverlichting, stopcontact op het terras, slecht beschermde doos. Een isolatiefout verdwijnt niet vanzelf: ze moet opgespoord worden.",
        },
        {
          q: "Ligt de panne bij mij of op het net?",
          a: "Zitten uw buren ook zonder stroom, dan ligt de panne waarschijnlijk op het net en belt u de netbeheerder. Bent u alleen getroffen, dan zit het probleem meestal in uw installatie.",
        },
      ],
      local: "Zit de hele buurt zonder stroom, dan ligt de panne op het net: dan verwittigt u {grd}, de distributienetbeheerder van de gemeente.",
    },
  },
  terre: {
    fr: {
      description: "Mise à la terre et différentiels en Wallonie : mesure de la prise de terre, amélioration si nécessaire, différentiels adaptés à chaque circuit.",
      problem: "Le contrôle a relevé une prise de terre trop résistante ou des différentiels inadaptés, ou vous voulez vérifier la sécurité de votre installation.",
      intro: [
        "La prise de terre évacue un courant de défaut vers le sol ; le différentiel coupe le courant dès qu'il détecte une fuite. Ensemble, ils protègent les personnes contre l'électrocution.",
        "Nous mesurons la résistance de la prise de terre, l'améliorons si elle est trop élevée et installons les différentiels exigés pour chaque type de circuit.",
      ],
      included: [
        "Mesure de la résistance de la prise de terre",
        "Amélioration de la terre si nécessaire : piquets, conducteur de terre, borne principale",
        "Liaisons équipotentielles, notamment dans la salle de bains",
        "Différentiel général et différentiels à haute sensibilité pour les circuits concernés",
        "Mise à jour du schéma unifilaire",
      ],
      steps: [
        "Mesure de la prise de terre et contrôle des différentiels existants.",
        "Devis avec la solution adaptée au terrain et à l'installation.",
        "Travaux, puis nouvelle mesure pour vérifier le résultat.",
        "Plans mis à jour pour le contrôle.",
      ],
      rules: [
        {
          text: "Dans une installation domestique, la résistance de dispersion de la prise de terre doit être inférieure à 100 ohms.",
          source: {
            label: "RGIE, Livre 1, section 4.2.3.2",
            url: "https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf",
          },
        },
        {
          text: "À l'origine de l'installation : au moins un différentiel de 300 mA maximum. Juste en aval, un différentiel de 30 mA maximum protège au moins les prises, l'éclairage, la salle de bain, le lave-linge, le sèche-linge et le lave-vaisselle, avec 8 circuits au plus par différentiel.",
          source: {
            label: "RGIE, Livre 1, section 4.2.4.3",
            url: "https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf",
          },
        },
        {
          text: "Si la résistance de terre dépasse 30 ohms, il faut au moins deux différentiels de 30 mA, chacun pour 16 prises au plus.",
          source: {
            label: "RGIE, Livre 1, section 4.2.4.3",
            url: "https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf",
          },
        },
        {
          text: "Une installation dont les travaux ont commencé avant le 1er juin 2023 peut garder plus de 8 circuits par différentiel de 30 mA.",
          source: {
            label: "RGIE, Livre 1, section 6.5.8.1",
            url: "https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf",
          },
        },
      ],
      faq: [
        {
          q: "Peut-on améliorer la terre sans casser ?",
          a: "Souvent oui, en ajoutant des piquets de terre à l'extérieur, reliés à la borne de terre principale. La solution dépend du terrain et des accès ; nous la choisissons après la mesure.",
        },
        {
          q: "Mon différentiel est ancien : faut-il le changer ?",
          a: "Un différentiel s'use et doit déclencher au bon seuil. Nous le testons : s'il ne déclenche plus correctement ou ne correspond plus à ce qui est exigé, nous le remplaçons.",
        },
      ],
    },
    nl: {
      description: "Aarding en differentieelschakelaars in Vlaanderen: meting van de aardingsweerstand, verbetering indien nodig, differentiëlen aangepast aan elke kring.",
      problem: "De keuring stelde een te hoge aardingsweerstand of ongeschikte differentieelschakelaars vast, of u wilt de veiligheid van uw installatie laten nakijken.",
      intro: [
        "De aarding voert een foutstroom af naar de grond; de differentieelschakelaar schakelt de stroom uit zodra hij een lek detecteert. Samen beschermen ze de bewoners tegen elektrocutie.",
        "Wij meten de aardingsweerstand, verbeteren ze als ze te hoog is, en plaatsen de differentieelschakelaars die voor elk type kring vereist zijn.",
      ],
      included: [
        "Meting van de aardingsweerstand",
        "Verbetering van de aarding indien nodig: aardpennen, aardgeleider, hoofdaardingsklem",
        "Equipotentiaalverbindingen, onder meer in de badkamer",
        "Algemene differentieelschakelaar en hooggevoelige differentieelschakelaars voor de betrokken kringen",
        "Eendraadschema bijgewerkt",
      ],
      steps: [
        "Meting van de aarding en controle van de bestaande differentieelschakelaars.",
        "Offerte met de oplossing die past bij het terrein en de installatie.",
        "Werken, daarna een nieuwe meting om het resultaat te controleren.",
        "Schema's bijgewerkt voor de keuring.",
      ],
      rules: [
        {
          text: "In een huishoudelijke installatie moet de spreidingsweerstand van de aardverbinding kleiner zijn dan 100 ohm.",
          source: {
            label: "FOD Economie, Boek 1 van het AREI",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen",
          },
        },
        {
          text: "Aan de oorsprong van de installatie: minstens één differentieelschakelaar van maximaal 300 mA. Meteen daarna beschermt een differentieelschakelaar van maximaal 30 mA minstens de stopcontacten, de verlichting, de badkamer, de wasmachine, de droogkast en de vaatwasser, met maximaal 8 kringen per differentieel.",
          source: {
            label: "FOD Economie, Boek 1 van het AREI",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen",
          },
        },
        {
          text: "Is de aardingsweerstand hoger dan 30 ohm, dan zijn minstens twee differentieelschakelaars van 30 mA nodig, elk voor maximaal 16 stopcontacten.",
          source: {
            label: "FOD Economie, Boek 1 van het AREI",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen",
          },
        },
        {
          text: "Een installatie waarvan de werken vóór 1 juni 2023 begonnen, mag meer dan 8 kringen per differentieel van 30 mA behouden.",
          source: {
            label: "FOD Economie, Boek 1 van het AREI",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/boek-1-van-het-algemeen",
          },
        },
      ],
      faq: [
        {
          q: "Kan de aarding verbeterd worden zonder te breken?",
          a: "Vaak wel, door buiten aardpennen bij te plaatsen, verbonden met de hoofdaardingsklem. De oplossing hangt af van het terrein en de toegang; wij kiezen ze na de meting.",
        },
        {
          q: "Mijn differentieel is oud: moet hij vervangen worden?",
          a: "Een differentieelschakelaar verslijt en moet op de juiste drempel uitschakelen. Wij testen hem: schakelt hij niet meer correct uit of voldoet hij niet meer aan wat vereist is, dan vervangen wij hem.",
        },
      ],
    },
  },
  solaire: {
    fr: {
      description: "Raccordement de panneaux solaires et de batterie domestique en Wallonie : tableau, protections, plans, contrôle et démarches auprès du gestionnaire de réseau.",
      problem: "Vous voulez produire votre électricité, ajouter une batterie, ou faire raccorder correctement une installation existante.",
      intro: [
        "Un onduleur et une batterie se raccordent au tableau avec leurs propres protections, et l'installation doit être contrôlée et signalée au gestionnaire de réseau.",
        "Nous nous occupons de la partie électrique : protections, raccordement au tableau, mise à la terre, plans et contrôle. Nous vérifions aussi que votre tableau supporte l'ajout.",
      ],
      included: [
        "Vérification du tableau et de la prise de terre",
        "Raccordement de l'onduleur et de la batterie, avec leurs protections",
        "Schéma unifilaire mis à jour",
        "Coordination du contrôle par un organisme agréé",
        "Aide pour les démarches auprès du gestionnaire de réseau",
      ],
      steps: [
        "Vous nous envoyez la fiche de l'onduleur et de la batterie, ou votre projet.",
        "Nous vérifions le tableau et l'emplacement du matériel.",
        "Raccordement, protections et mise en service.",
        "Contrôle par l'organisme agréé et démarches auprès du gestionnaire de réseau.",
      ],
      rules: [
        {
          text: "Les installations photovoltaïques mises en service à partir du 1er janvier 2024 n'ont plus de compensation (« compteur qui tourne à l'envers ») ; la date de mise en service est celle de la visite de conformité de l'organisme agréé.",
          source: {
            label: "Wallonie.be, fin du compteur qui tourne à l'envers",
            url: "https://www.wallonie.be/fr/actualites/panneaux-photovoltaiques-fin-du-compteur-qui-tourne-lenvers",
          },
        },
        {
          text: "Les installations existantes gardent la compensation jusqu'au 31 décembre 2030. Après une modification, seulement si l'ajout est de 1 kW au plus et si le total reste sous 10 kW.",
          source: {
            label: "Wallonie.be, fin du compteur qui tourne à l'envers",
            url: "https://www.wallonie.be/fr/actualites/panneaux-photovoltaiques-fin-du-compteur-qui-tourne-lenvers",
          },
        },
        {
          text: "La mise en service d'une installation de 10 kVA au plus est notifiée au gestionnaire de réseau avec le formulaire UP10.",
          source: {
            label: "Wallonie.be, notifier la mise en service",
            url: "https://www.wallonie.be/fr/demarches/production-delectricite-verte-notifier-au-gestionnaire-de-reseau-de-distribution-la-mise-en-service",
          },
        },
        {
          text: "Une modification technique (onduleur, extension, démontage) est signalée au gestionnaire de réseau dans les 45 jours calendrier après la réception conforme par l'organisme agréé.",
          source: {
            label: "Wallonie.be, signaler une modification technique",
            url: "https://www.wallonie.be/fr/demarches/photovoltaique-signaler-une-modification-technique-apportee-une-installation",
          },
        },
      ],
      faq: [
        {
          q: "Pouvez-vous raccorder des panneaux posés par un autre installateur ?",
          a: "Oui, après vérification de l'installation existante et des documents de l'onduleur.",
        },
        {
          q: "Peut-on ajouter une batterie à des panneaux existants ?",
          a: "Oui, si l'onduleur le permet ou avec un onduleur de batterie séparé. Nous vérifions la compatibilité avant le devis.",
        },
      ],
      local: "Les démarches de raccordement des panneaux et de la batterie se font auprès de {grd}, le gestionnaire du réseau électrique de la commune.",
    },
    nl: {
      description: "Zonnepanelen en thuisbatterij aansluiten in Vlaanderen: verdeelkast, beveiligingen, schema's, keuring en aanmelding bij de netbeheerder.",
      problem: "U wilt zelf stroom opwekken, een thuisbatterij toevoegen, of een bestaande installatie correct laten aansluiten.",
      intro: [
        "Een omvormer en een thuisbatterij worden met hun eigen beveiligingen op de verdeelkast aangesloten, en de installatie moet gekeurd en bij de netbeheerder gemeld worden.",
        "Wij nemen het elektrische deel voor onze rekening: beveiligingen, aansluiting op de verdeelkast, aarding, schema's en keuring. Wij controleren ook of uw verdeelkast de uitbreiding aankan.",
      ],
      included: [
        "Controle van verdeelkast en aarding",
        "Aansluiting van omvormer en thuisbatterij, met hun beveiligingen",
        "Eendraadschema bijgewerkt",
        "Keuring door een erkend organisme geregeld",
        "Hulp bij de aanmelding bij de netbeheerder",
      ],
      steps: [
        "U stuurt ons de fiche van omvormer en batterij, of uw project.",
        "Wij controleren de verdeelkast en de plaats van het materiaal.",
        "Aansluiting, beveiligingen en ingebruikname.",
        "Keuring door het erkende organisme en aanmelding bij de netbeheerder.",
      ],
      rules: [
        {
          text: "Nieuwe zonnepanelen worden vóór de ingebruikname gekeurd (AREI) en daarna aangemeld in Mijn Fluvius, met de EAN-code, het positieve keuringsattest en het eendraadschema.",
          source: { label: "Fluvius, checklist zonnepanelen aanmelden", url: "https://www.fluvius.be/nl/groene-energie/zonnepanelen-aanmelden/checklist-aanmelden" },
        },
        {
          text: "Een thuisbatterij moet sinds 1 januari 2017 aangemeld worden, onder 25 kVA via Mijn Fluvius.",
          source: { label: "Fluvius, opslagsysteem aanmelden", url: "https://www.fluvius.be/nl/groene-energie/thuisbatterij/opslagsysteem-aanmelden" },
        },
        {
          text: "Voor panelen van vóór 2021: wordt de digitale meter vanaf 1 april 2026 geplaatst, dan wordt een negatief saldo van de terugdraaiende teller niet meer verrekend.",
          source: { label: "Fluvius, zonnepanelen geplaatst vóór 2021", url: "https://www.fluvius.be/nl/meters-en-meterstanden/zonnepanelen/geplaatst-voor-2021" },
        },
        {
          text: "Er is geen Vlaamse premie meer voor een thuisbatterij met een AREI-attest van na 31 maart 2023.",
          source: {
            label: "Vlaanderen.be, premie thuisbatterij stopgezet",
            url: "https://www.vlaanderen.be/bouwen-wonen-en-energie/groene-energie/zonnepanelen/thuisbatterij/premie-voor-de-aankoop-of-leasing-van-een-thuisbatterij-voor-zelf-opgewekte-energie-stopgezet",
          },
        },
      ],
      faq: [
        {
          q: "Kunt u panelen aansluiten die een andere installateur plaatste?",
          a: "Ja, na controle van de bestaande installatie en de documenten van de omvormer.",
        },
        {
          q: "Kan een thuisbatterij bij bestaande panelen?",
          a: "Ja, als de omvormer dat toelaat of met een aparte batterijomvormer. Wij controleren de compatibiliteit vóór de offerte.",
        },
      ],
      local: "De aanmelding van zonnepanelen en thuisbatterij gebeurt bij {grd}, de distributienetbeheerder van de gemeente.",
    },
  },
  domotique: {
    fr: {
      description: "Domotique et éclairage en Wallonie : éclairage, volets et chauffage pilotés depuis un interrupteur ou votre téléphone, dans une installation conforme.",
      problem: "Vous voulez piloter l'éclairage, les volets ou le chauffage plus simplement, ou refaire l'éclairage d'une pièce.",
      intro: [
        "La domotique commence souvent petit : des scénarios d'éclairage, tous les volets fermés d'un geste, un chauffage qui suit vos horaires.",
        "Nous choisissons avec vous entre un système câblé, plus robuste pour une rénovation ou une construction, et un système sans fil, plus simple à ajouter dans une maison habitée. L'ensemble reste intégré au tableau et aux plans de l'installation.",
      ],
      included: [
        "Analyse de vos besoins, pièce par pièce",
        "Choix du système : câblé ou sans fil",
        "Éclairage intérieur et extérieur, variateurs, détecteurs",
        "Commande des volets et du chauffage",
        "Programmation des scénarios et prise en main",
        "Plans de l'installation mis à jour",
      ],
      steps: [
        "Vous nous dites ce que vous voulez piloter, et comment.",
        "Nous proposons un système et un plan d'éclairage.",
        "Installation et programmation.",
        "Prise en main avec vous.",
      ],
      rules: [
        {
          text: "Ajouter un circuit est une modification importante, qui demande un contrôle par un organisme agréé. Une modification mineure sur un circuit existant demande seulement une description datée et signée dans le dossier et la mise à jour du plan de position.",
          source: {
            label: "SPF Économie, types de contrôle",
            url: "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des",
          },
        },
      ],
      faq: [
        {
          q: "Peut-on ajouter de la domotique sans tout recâbler ?",
          a: "Oui, avec des modules sans fil placés derrière les interrupteurs ou dans les boîtes existantes. C'est la solution la plus courante dans une maison habitée.",
        },
        {
          q: "Que se passe-t-il si internet est coupé ?",
          a: "Une installation bien conçue continue de fonctionner sur place : les interrupteurs restent des interrupteurs. Seule la commande à distance dépend de la connexion.",
        },
        {
          q: "Quel éclairage pour une pièce de vie ?",
          a: "Plusieurs sources plutôt qu'un plafonnier unique : un éclairage général, des points d'appoint et, si vous le souhaitez, des variateurs. Nous vous proposons un plan d'éclairage avec le devis.",
        },
      ],
    },
    nl: {
      description: "Domotica en verlichting in Vlaanderen: verlichting, rolluiken en verwarming bediend met een schakelaar of uw telefoon, in een conforme installatie.",
      problem: "U wilt verlichting, rolluiken of verwarming eenvoudiger bedienen, of de verlichting van een ruimte vernieuwen.",
      intro: [
        "Domotica begint vaak klein: lichtscenario's, alle rolluiken dicht met één beweging, een verwarming die uw uurrooster volgt.",
        "Wij kiezen samen met u tussen een bekabeld systeem, robuuster bij een renovatie of nieuwbouw, en een draadloos systeem, eenvoudiger toe te voegen in een bewoonde woning. Alles blijft opgenomen in de verdeelkast en de schema's van de installatie.",
      ],
      included: [
        "Analyse van uw noden, kamer per kamer",
        "Keuze van het systeem: bekabeld of draadloos",
        "Binnen- en buitenverlichting, dimmers, detectoren",
        "Bediening van rolluiken en verwarming",
        "Programmatie van de scenario's en uitleg",
        "Schema's van de installatie bijgewerkt",
      ],
      steps: [
        "U vertelt ons wat u wilt bedienen, en hoe.",
        "Wij stellen een systeem en een verlichtingsplan voor.",
        "Installatie en programmatie.",
        "Uitleg samen met u.",
      ],
      rules: [
        {
          text: "Een kring toevoegen is een belangrijke wijziging, die een keuring door een erkend organisme vraagt. Een kleine wijziging op een bestaande kring vraagt enkel een gedateerde en ondertekende beschrijving in het dossier en een bijgewerkt situatieschema.",
          source: {
            label: "FOD Economie, soorten controles",
            url: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van",
          },
        },
        {
          text: "Mijn VerbouwPremie voor elektriciteit (inkomenscategorie 3 en 4) neemt ook domotica en bewegingsdetectoren op, onder dezelfde voorwaarden als de rest van de installatie.",
          source: {
            label: "Vlaanderen.be, Mijn VerbouwPremie elektriciteit",
            url: "https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-voorbereidingswerken-voor-sanitair-en-elektriciteit",
          },
        },
      ],
      faq: [
        {
          q: "Kan domotica toegevoegd worden zonder alles te herbekabelen?",
          a: "Ja, met draadloze modules achter de schakelaars of in de bestaande dozen. Dat is de meest gebruikte oplossing in een bewoonde woning.",
        },
        {
          q: "Wat gebeurt er als het internet uitvalt?",
          a: "Een goed ontworpen installatie blijft ter plaatse werken: de schakelaars blijven schakelaars. Alleen de bediening op afstand hangt af van de verbinding.",
        },
        {
          q: "Welke verlichting voor een leefruimte?",
          a: "Meerdere lichtbronnen in plaats van één plafondlamp: algemene verlichting, accentpunten en, als u dat wilt, dimmers. Wij stellen een verlichtingsplan voor bij de offerte.",
        },
      ],
    },
  },
};

export const contentFor = (serviceId: string, lang: Lang) => SERVICE_CONTENT[serviceId]?.[lang];
