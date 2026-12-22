import { DECEMBER_GUIDES } from "./december-guides";
import { PRACTICAL_GUIDES } from "./practical-guides";
import { NOVEMBER_GUIDES } from "./november-guides";
import { CHRISTMAS_GUIDES } from "./christmas-guides";
import { NEW_GUIDES } from "./new-guides";

export interface GuideSection {
    heading: string;
    paragraphs: string[];
}

export interface Guide {
    slug: string;
    title: string;
    metaTitle: string;
    metaDescription: string;
    intro: string;
    publishedAt: string;
    updatedAt?: string;
    readingMinutes: number;
    occasionSlug?: string;
    recipientSlug?: string;
    productAsins?: string[];
    sections: GuideSection[];
    faq?: Array<{ q: string; a: string }>;
}

const baseGuides: Guide[] = [
    ...DECEMBER_GUIDES,
    ...PRACTICAL_GUIDES,
    ...NOVEMBER_GUIDES,
    ...CHRISTMAS_GUIDES,
    ...NEW_GUIDES,
    {
        slug: "idees-cadeaux-fete-des-meres-2026",
        title: "Fête des mères 2026 : des idées cadeaux qui font vraiment plaisir",
        metaTitle: "Cadeau fête des mères 2026 : des idées originales | Kado-Box",
        metaDescription: "Notre sélection de cadeaux fête des mères 2026 : du petit prix à l'idée d'exception, avec des critères utiles pour choisir.",
        intro: "Pour sa fête, partez de ce qui fait plaisir à votre mère : ses lectures, ses activités ou un moment partagé. Voici des pistes à adapter à ses envies et à votre budget.",
        publishedAt: "2026-05-16",
        readingMinutes: 6,
        occasionSlug: "fete-des-meres",
        recipientSlug: "femme",
        sections: [
            {
                heading: "Un coffret beauté, si vous connaissez ses habitudes",
                paragraphs: [
                    "Un coffret de parfum ou de soins peut plaire si vous connaissez déjà les goûts et les habitudes de votre mère. Vérifiez le contenu précis, les formats et les éventuelles sensibilités.",
                    "Pour bien choisir : privilégiez une marque que votre maman connaît déjà (regardez sa salle de bain !) plutôt qu'une nouveauté qu'elle ne testera peut-être pas. Les coffrets entre 30 et 60 € offrent le meilleur rapport contenu/prix.",
                ],
            },
            {
                heading: "Petits budgets : la bougie parfumée ou le mug personnalisé",
                paragraphs: [
                    "À moins de 25 €, la bougie reste une valeur sûre. Choisissez une cire végétale (soja ou colza) plutôt que de la paraffine, et un parfum doux : vanille, fleur d'oranger, monoï. Évitez les senteurs trop fortes (musc, ambre) qui ne plaisent pas à tout le monde.",
                    "Autre piste : le mug ou le tote bag personnalisé avec une photo ou un message. Le rapport émotion/prix est imbattable, surtout si vous y ajoutez un sachet de thé ou de café de qualité.",
                ],
            },
            {
                heading: "Pour les mamans gourmandes : chocolat, thé d'exception",
                paragraphs: [
                    "Un coffret de chocolats artisanaux ou une sélection de thés rares font toujours plaisir. Pensez aux maisons qui proposent des assortiments dégustation : c'est une expérience à étaler dans le temps, pas juste un objet posé sur l'étagère.",
                    "Astuce : associez le cadeau à un moment partagé. \"Maman, je t'ai pris ces chocolats, on les goûte ensemble dimanche ?\" — c'est ce souvenir qu'elle retiendra.",
                ],
            },
            {
                heading: "Le cadeau d'exception : bijou ou parfum signature",
                paragraphs: [
                    "Au-delà de 80 €, on entre dans le cadeau qui marque vraiment. Un bijou discret (collier fin, boucles d'oreilles en or) ou un flacon de parfum d'une marque qu'elle aime. Évitez les nouveautés olfactives non testées : un parfum c'est très personnel.",
                    "Si vous hésitez sur le parfum, optez pour la version eau de toilette plutôt qu'eau de parfum : plus légère, elle déplaît rarement.",
                ],
            },
            {
                heading: "Le mot qui change tout",
                paragraphs: [
                    "Quel que soit le cadeau, ce qui reste à la fin c'est la carte manuscrite qui l'accompagne. Trois lignes sincères valent dix fois un objet à 100 €. Prenez 5 minutes pour l'écrire à la main, votre maman la gardera.",
                ],
            },
        ],
        faq: [
            {
                q: "Quel budget moyen pour un cadeau fête des mères ?",
                a: "Il n’existe pas de montant obligatoire. Fixez une enveloppe confortable et choisissez une attention adaptée : un livre, une activité partagée ou un cadeau commun.",
            },
            {
                q: "Quand commander pour être livré à temps ?",
                a: "Pour la fête des mères, vérifiez directement sur Amazon la date de livraison annoncée pour votre adresse avant de commander.",
            },
            {
                q: "Quel cadeau pour une maman qui dit \"ne rien vouloir\" ?",
                a: "C'est souvent une maman qui veut un cadeau \"utile\" ou un moment partagé. Optez pour quelque chose qu'elle utiliserait quotidiennement mais ne s'achèterait pas : une belle parure de lit, un soin du visage haut de gamme, un livre attendu, un atelier ou un brunch à partager.",
            },
        ],
    },
    {
        slug: "idees-cadeaux-fete-des-peres-2026",
        title: "Fête des pères 2026 : des cadeaux originaux et utiles",
        metaTitle: "Cadeau fête des pères 2026 : des idées originales | Kado-Box",
        metaDescription: "Notre sélection de cadeaux fête des pères 2026 : tech, gourmet, bricolage, mode. Des idées originales à choisir selon ses envies.",
        intro: "La fête des pères 2026 a lieu le dimanche 21 juin. Voici des cadeaux qui sortent du polo bleu marine et de la cravate : des idées concrètes selon ses passions, son âge et votre budget.",
        publishedAt: "2026-05-16",
        readingMinutes: 5,
        occasionSlug: "fete-des-peres",
        recipientSlug: "homme",
        sections: [
            {
                heading: "Le papa tech : casque audio, station de charge, gadget connecté",
                paragraphs: [
                    "Un casque à réduction de bruit transforme les trajets en train ou les pauses télétravail. Comptez 80-150 € pour un modèle qui tient la route, 250 € et plus pour le très haut de gamme.",
                    "Plus abordable : une station de charge sans fil multi-appareils (téléphone, montre, écouteurs en même temps). C'est l'objet qu'on n'achète jamais pour soi mais dont on se sert tous les jours.",
                ],
            },
            {
                heading: "Le papa cuisine : couteau japonais, planche en bois massif",
                paragraphs: [
                    "Si votre père aime cuisiner, un bon couteau santoku change littéralement sa façon de préparer les repas. Évitez les sets de 12 couteaux à 50 € : un seul bon outil vaut mieux qu'une caisse de mauvais.",
                    "Une planche à découper en bois massif (chêne, noyer) à huiler : c'est l'objet de cuisine qui vieillit bien, et qui rappelle votre cadeau pendant des années.",
                ],
            },
            {
                heading: "Le papa gourmet : whisky, café de spécialité, coffret épicerie fine",
                paragraphs: [
                    "Un coffret de dégustation (whisky tourbé vs. non tourbé, cafés d'origine, huiles d'olive du monde) propose une expérience plutôt qu'un simple produit. C'est aussi un cadeau qui se partage.",
                    "Astuce : si votre père a déjà tout, partez sur du local et raconté. Un produit d'un petit producteur avec une histoire vaut souvent mieux qu'une grande marque générique.",
                ],
            },
            {
                heading: "Le papa bricoleur : outils, accessoires atelier",
                paragraphs: [
                    "Un visseuse-perceuse compacte sur batterie, un tournevis multifonction de qualité, ou un coffret d'embouts spéciaux : ce sont des cadeaux qui servent tout de suite, et qui font plaisir au pragmatique.",
                ],
            },
            {
                heading: "Le papa sportif : montre connectée, accessoires running ou vélo",
                paragraphs: [
                    "Une montre connectée orientée sport (cardio, GPS, suivi de sommeil) coûte entre 100 et 300 €. Vérifiez la compatibilité avec son téléphone et son sport principal (running, vélo, natation, marche).",
                ],
            },
        ],
        faq: [
            {
                q: "Combien dépenser pour un cadeau fête des pères ?",
                a: "Fixez une limite adaptée à vos moyens. Un cadeau lié à sa passion peut être attentionné à petit prix ; pour un équipement coûteux, envisagez un cadeau à plusieurs.",
            },
            {
                q: "Quel cadeau pour un papa qui a tout ?",
                a: "Misez sur l'expérience plutôt que sur l'objet : un coffret dégustation, un atelier, un livre d'art ou de photo qu'il ne s'achèterait pas seul. Ou sur un objet artisanal local avec une histoire.",
            },
        ],
    },
    {
        slug: "idees-cadeaux-anniversaire-femme",
        title: "Cadeau anniversaire pour une femme : des idées par âge et budget",
        metaTitle: "Cadeau anniversaire femme : des idées par âge | Kado-Box",
        metaDescription: "Trouvez le cadeau d'anniversaire parfait pour une femme : idées par tranche d'âge (20, 30, 40, 50 ans) et par budget. Sélection 2026.",
        intro: "Anniversaire d'une amie, d'une sœur, d'une collègue ou d'une compagne : trouver le bon cadeau dépend autant de la personne que de l'âge. Voici des idées triées par tranche d'âge et par budget, du petit prix à l'idée d'exception.",
        publishedAt: "2026-05-16",
        readingMinutes: 7,
        recipientSlug: "femme",
        sections: [
            {
                heading: "Cadeau anniversaire femme 20-30 ans",
                paragraphs: [
                    "À cet âge, les goûts évoluent vite : on quitte les cadeaux \"jeunes ados\" mais on n'est pas encore dans le cadeau \"adulte installé\". Bijoux fins (collier minimaliste, anneau argent), accessoires mode (sac à main casual, foulard de saison), tech utile (enceinte portable, station de charge) sont des valeurs sûres.",
                    "À éviter : les cadeaux \"maison\" trop matures (set de torchons, vaisselle) sauf si vous savez qu'elle vient d'emménager et adore ça.",
                ],
            },
            {
                heading: "Cadeau anniversaire femme 30-40 ans",
                paragraphs: [
                    "Cette tranche apprécie les cadeaux qui combinent qualité et utilité : un bon parfum, une montre élégante, un livre attendu, un coffret de soin du visage haut de gamme. Si elle vient d'avoir un enfant, pensez à un cadeau qui lui soit destiné à elle (pas au bébé).",
                    "Idée originale : un atelier ou une expérience (cours de pâtisserie, dégustation de vin, massage) à faire ensemble ou en solo.",
                ],
            },
            {
                heading: "Cadeau anniversaire femme 40-50 ans",
                paragraphs: [
                    "On vise la qualité plus que la quantité. Un bijou en or fin, une pièce de maroquinerie (sac, portefeuille en cuir véritable), un objet déco signé, un parfum d'auteur. Le packaging compte autant que le contenu : si c'est livré dans une jolie boîte, l'effet est multiplié.",
                ],
            },
            {
                heading: "Cadeau anniversaire femme 50 ans et plus",
                paragraphs: [
                    "Privilégiez ce qui apporte du confort et du plaisir au quotidien : un châle en cachemire, une bougie de grande maison, un livre photo personnalisé avec des souvenirs, un coffret thé/café d'exception. Évitez les cadeaux \"techno\" sauf si elle est elle-même passionnée — sinon ça fait \"cadeau du fils\" plutôt que vrai cadeau.",
                ],
            },
            {
                heading: "Petits budgets (moins de 25 €) qui font de l'effet",
                paragraphs: [
                    "Une bougie parfumée, un mug avec un message personnalisé, un carnet en cuir, un coffret de thé Mariage Frères ou Dammann, un livre de poche d'une autrice qu'elle aime, un foulard en soie. L'emballage soigné fait 50 % du cadeau à ce budget.",
                ],
            },
            {
                heading: "Le cadeau qui marque : moins de 100 €",
                paragraphs: [
                    "Un bijou délicat (or rose, perles fines), un sac à main d'une marque française, une montre quartz d'entrée de gamme, un coffret parfum + crème pour le corps d'une grande maison. C'est le budget qui sépare le cadeau \"sympa\" du cadeau \"on s'en souvient\".",
                ],
            },
        ],
        faq: [
            {
                q: "Quel cadeau original éviter le côté \"cadeau de collègue\" ?",
                a: "Évitez les objets génériques (carnet sans rien dedans, mug neutre, plante d'intérieur). Préférez quelque chose de très personnalisé : soit en lien avec un souvenir partagé, soit en référence à une passion (lecture, voyage, cuisine).",
            },
            {
                q: "Comment savoir quel parfum choisir ?",
                a: "Si vous ne connaissez pas ses goûts précis, demandez discrètement à un proche, ou regardez les flacons posés chez elle. À défaut, partez sur des familles olfactives plutôt qu'une note précise : floral pour les jeunes, hespéridé pour les actives, oriental doux pour les femmes plus mûres.",
            },
            {
                q: "Cadeau de dernière minute : quoi faire ?",
                a: "Pour un anniversaire proche, vérifiez la date de livraison affichée par Amazon pour votre adresse. Pour le jour J, une carte cadeau numérique peut être une solution immédiate.",
            },
        ],
    },
    {
        slug: "idees-cadeaux-noel-2026",
        title: "Noël 2026 : des idées cadeaux pour toute la famille",
        metaTitle: "Cadeaux Noël 2026 : des idées par profil et budget | Kado-Box",
        metaDescription: "Des idées cadeaux de Noël 2026 classées par âge, budget et passion, pour préparer sa liste sans se disperser.",
        intro: "Préparer Noël en avance permet de mieux répartir son budget et d'éviter les achats faits dans l'urgence. Voici des idées triées par profil (enfants, ados, adultes, grands-parents) et par budget. Vérifiez le prix, le stock et le délai chez le marchand avant de commander.",
        publishedAt: "2026-05-20",
        readingMinutes: 8,
        occasionSlug: "noel",
        sections: [
            {
                heading: "Les indémodables qui font toujours plaisir",
                paragraphs: [
                    "Certains cadeaux ne se démodent jamais à Noël : un beau livre, un coffret beauté, un jeu de société, un puzzle, un pull en cachemire. Si vous hésitez, partez sur ces valeurs sûres plutôt que sur la fausse bonne idée originale.",
                    "Astuce : pour le coffret beauté ou parfum, regardez la salle de bain du destinataire pour repérer ses marques préférées. Un coffret d'une marque qu'il/elle aime déjà fonctionne mieux qu'une nouveauté inconnue.",
                ],
            },
            {
                heading: "Pour les enfants : LEGO, jeux de société, peluches",
                paragraphs: [
                    "LEGO reste le cadeau roi sous le sapin : les sets Classic à partir de 15 € sont parfaits dès 4-5 ans, les sets Friends, City, Star Wars ou Harry Potter prennent le relais ensuite. Vérifiez l'âge recommandé sur la boîte avant d'acheter.",
                    "Pour les jeux de société, pensez aux classiques qui se jouent en famille (Dobble, Uno, Monopoly Junior) plutôt qu'aux nouveautés que personne ne connaît. Le succès se joue souvent dès la première partie.",
                ],
            },
            {
                heading: "Pour les ados : tech, gaming, mode",
                paragraphs: [
                    "Les ados sont la tranche la plus difficile à satisfaire. Plutôt que de deviner leurs goûts, deux options : la carte cadeau (Steam, PlayStation, Amazon — autour de 25-50 €) ou un accessoire tech qu’ils ont demandé (écouteurs sans fil, enceinte Bluetooth portable, manette de jeu).",
                ],
            },
            {
                heading: "Pour les adultes : expérience, gourmandise, déco",
                paragraphs: [
                    "À partir de 30-40 ans, on apprécie les cadeaux qui apportent du plaisir au quotidien : un beau plaid, une bougie de marque, un coffret thé ou café d'exception, un livre photo. La règle d'or : qualité plutôt que quantité.",
                    "Idée originale : un coffret d'expérience (cours de cuisine, atelier, dégustation) à partager. C'est un cadeau qui crée un souvenir plutôt qu'un objet de plus.",
                ],
            },
            {
                heading: "Pour les grands-parents : confort et souvenirs",
                paragraphs: [
                    "Les grands-parents ont souvent tout ce qu'il leur faut. Misez sur ce qui rappelle la famille : un livre photo personnalisé, un calendrier avec les photos des petits-enfants, un cadre numérique sur lequel envoyer des photos à distance.",
                    "Côté plaisir, un coffret de thé ou café haut de gamme, une bonne bouteille, un châle ou un beau plaid. Évitez les objets connectés trop complexes sauf si vous savez qu'ils s'en serviront.",
                ],
            },
            {
                heading: "Petit budget : moins de 25 € qui font de l'effet",
                paragraphs: [
                    "Un coffret de chocolats artisanal, une bougie parfumée de qualité, un livre de poche d'un auteur qu'on aime, un mug personnalisé avec une photo. À ce budget, c'est l'emballage soigné qui fait passer le cadeau d'« obligatoire » à « touchant ».",
                ],
            },
        ],
        faq: [
            {
                q: "Quand commander pour être livré à temps pour Noël ?",
                a: "Les délais changent selon le produit et le marchand. Vérifiez la date annoncée au moment de commander et gardez une marge, surtout en décembre.",
            },
            {
                q: "Comment éviter de se tromper sur un cadeau ?",
                a: "Trois questions simples : qu'est-ce qu'il/elle utilise tous les jours ? Qu'est-ce qu'il/elle aime mais ne s'achèterait pas ? Y a-t-il un sujet dont il/elle parle souvent ? Les réponses pointent presque toujours vers le bon cadeau.",
            },
            {
                q: "Faut-il privilégier un gros cadeau ou plusieurs petits ?",
                a: "Plusieurs petits si vous voulez créer l'effet « il y a beaucoup à déballer » (idéal pour les enfants). Un gros pour marquer le coup (couples, anniversaires de mariage, grands-parents). Mélangez les deux si vous offrez à plusieurs personnes d'un même foyer.",
            },
        ],
    },
    {
        slug: "cadeau-saint-valentin-femme",
        title: "Saint-Valentin : des idées cadeaux pour elle (sans cliché)",
        metaTitle: "Cadeau Saint-Valentin femme : des idées originales | Kado-Box",
        metaDescription: "Notre sélection de cadeaux Saint-Valentin pour elle : romantique, original, gourmand ou design. des idées à explorer qui sortent du bouquet de roses.",
        intro: "La Saint-Valentin tombe le 14 février, et chaque année la même question : roses + chocolats, ou on tente autre chose ? Voici des idées qui sortent du cliché, classées par budget et par style de couple.",
        publishedAt: "2026-05-20",
        readingMinutes: 6,
        occasionSlug: "saint-valentin",
        recipientSlug: "femme",
        sections: [
            {
                heading: "Romantique mais pas niais : bougie, parfum, bijou délicat",
                paragraphs: [
                    "Une bougie parfumée d'une grande maison (Diptyque, Jo Malone, Trudon en entrée de gamme), un parfum qu'elle convoite depuis longtemps, un collier ou bracelet en argent fin : ces cadeaux disent « j'ai pensé à toi » sans tomber dans le cliché.",
                    "Évitez les bijoux trop voyants ou les parfums trop sucrés/imposants si vous n'êtes pas sûr de ses goûts. La discrétion paie toujours à la Saint-Valentin.",
                ],
            },
            {
                heading: "Gourmand : chocolats fins, vin, coffret dégustation",
                paragraphs: [
                    "Les chocolats artisanaux d'une vraie maison (pas les boîtes de supermarché) restent une valeur sûre. Comptez 25-40 € pour un assortiment soigné. À partager, c'est encore mieux.",
                    "Coffret dégustation thé, vin pétillant, champagne (même petit format) : si elle aime le vin, un demi de Champagne ou un crémant de qualité accompagne très bien un dîner maison.",
                ],
            },
            {
                heading: "Le cadeau expérience : une soirée plutôt qu'un objet",
                paragraphs: [
                    "Une box restaurant, un coffret spa, un cours de cuisine, une dégustation, un week-end : ces expériences créent un souvenir à long terme. Vérifiez bien la validité (souvent 1-2 ans) et la zone géographique.",
                    "Pour les couples qui « ont tout », c'est souvent le meilleur choix.",
                ],
            },
            {
                heading: "Mode et beauté : pyjama soyeux, coffret cosmétique",
                paragraphs: [
                    "Un pyjama en soie ou en satin, un kimono d'intérieur, un coffret cosmétique d'une marque qu'elle aime (Caudalie, Nuxe, Clarins). Évitez la lingerie sexy si ce n'est pas un terrain dont vous avez l'habitude, c'est l'écueil classique de la Saint-Valentin.",
                ],
            },
            {
                heading: "Petits budgets (moins de 30 €) qui marquent",
                paragraphs: [
                    "Une fleur unique mais belle (pivoine, lys, branche de cerisier en saison) accompagnée d'une carte manuscrite. Un mug avec une photo perso. Un livre dont on a parlé ensemble. La sincérité fait passer le budget au second plan.",
                ],
            },
        ],
        faq: [
            {
                q: "Quel budget moyen pour la Saint-Valentin ?",
                a: "Choisissez un montant confortable pour vous deux. Le lien avec votre histoire et les goûts de la personne compte davantage qu’une dépense élevée.",
            },
            {
                q: "Faut-il offrir le 14 ou peut-on décaler ?",
                a: "Le 14 reste la date attendue. Si vous le décalez (le week-end après par exemple), prévenez à l'avance pour éviter l'effet « tu m'as oubliée ». Un mot le 14 + le « vrai » cadeau plus tard fonctionne très bien.",
            },
        ],
    },
    {
        slug: "cadeau-saint-valentin-homme",
        title: "Saint-Valentin : des idées cadeaux pour lui (qui servent vraiment)",
        metaTitle: "Cadeau Saint-Valentin homme : des idées utiles | Kado-Box",
        metaDescription: "Cadeaux Saint-Valentin pour lui : tech, gourmand, expérience, accessoires. des idées concrètes qui sortent du parfum et de la cravate.",
        intro: "Offrir à un homme pour la Saint-Valentin reste un casse-tête : on veut éviter le cliché du parfum-cravate-bouteille sans tomber dans le cadeau « gadget vite oublié ». Voici des idées qui marquent vraiment, par profil et budget.",
        publishedAt: "2026-05-20",
        readingMinutes: 5,
        occasionSlug: "saint-valentin",
        recipientSlug: "homme",
        sections: [
            {
                heading: "L'homme tech : casque, montre connectée, gadget utile",
                paragraphs: [
                    "Un casque à réduction de bruit pour les transports ou le télétravail, une montre connectée avec suivi d'activité, un chargeur sans fil multi-appareils : ces cadeaux servent au quotidien et rappellent l'attention pendant des mois.",
                    "Vérifiez la compatibilité avec son téléphone et son écosystème (Apple, Android, Garmin) avant d'acheter.",
                ],
            },
            {
                heading: "L'homme gourmet : whisky, café de spécialité, épicerie fine",
                paragraphs: [
                    "Un coffret de dégustation (whisky tourbé/non tourbé, cafés d'origine, huiles d'olive du monde) propose une expérience plutôt qu'un objet. Et ça se partage.",
                    "Pour un budget plus modeste, une bouteille bien choisie + deux beaux verres font souvent plus d'effet qu'un coffret générique.",
                ],
            },
            {
                heading: "L'homme sportif : équipement, accessoires running",
                paragraphs: [
                    "Une paire d'écouteurs de sport étanches, un tapis de yoga premium, une gourde isotherme, un coffret de récupération musculaire. Évitez les vêtements de sport sauf si vous connaissez très précisément sa taille et ses préférences.",
                ],
            },
            {
                heading: "Comment choisir une expérience à deux",
                paragraphs: [
                    "Une box restaurant gastronomique, un cours de cuisine en duo, une dégustation, un week-end hors saison : le cadeau-expérience reste le plus marquant à la Saint-Valentin. À partir de 80-100 € pour quelque chose de qualité.",
                ],
            },
            {
                heading: "Petits budgets : la carte qui change tout",
                paragraphs: [
                    "Trois lignes manuscrites sincères + un petit cadeau (un livre dont vous avez parlé, un objet en lien avec un souvenir partagé, un coffret café haut de gamme) battent un cadeau cher mais générique. Toujours.",
                ],
            },
        ],
        faq: [
            {
                q: "Faut-il offrir si on est en couple récent ?",
                a: "Oui mais raisonnable. Trop cher dès le départ crée un déséquilibre. Un petit cadeau bien pensé (20-40 €) et une attention sincère suffisent largement lors d'une première Saint-Valentin.",
            },
            {
                q: "Que faire si on ne sait vraiment pas quoi offrir ?",
                a: "Carte cadeau Amazon + une attention personnelle (une lettre, un dîner cuisiné, une activité à faire ensemble). Ce n'est pas la solution la plus glamour, mais c'est mieux qu'un objet qui ne servira pas.",
            },
        ],
    },
    {
        slug: "cadeau-anniversaire-homme",
        title: "Cadeau anniversaire pour un homme : des idées par âge",
        metaTitle: "Cadeau anniversaire homme : des idées par âge | Kado-Box",
        metaDescription: "Idées cadeaux anniversaire pour un homme : par tranche d'âge (20, 30, 40, 50 ans) et par passion. Sélection 2026 organisée par envies.",
        intro: "Anniversaire d'un ami, frère, mari, collègue : trouver le bon cadeau pour un homme dépend autant de ses passions que de son âge. Voici des idées triées par tranche d'âge et par profil, du petit prix au cadeau d'exception.",
        publishedAt: "2026-05-20",
        readingMinutes: 7,
        recipientSlug: "homme",
        sections: [
            {
                heading: "Anniversaire homme 20-30 ans",
                paragraphs: [
                    "À cet âge, on aime les cadeaux tech, gaming, mode urbaine. Un casque Bluetooth, une enceinte portable, un jeu vidéo très attendu, une carte cadeau Steam ou PlayStation, un sac à dos design, une montre connectée d'entrée de gamme.",
                    "Évitez les cadeaux « adulte installé » (set de cravates, livre de bricolage maison) sauf s'il vient d'emménager et adore décorer.",
                ],
            },
            {
                heading: "Anniversaire homme 30-40 ans",
                paragraphs: [
                    "On vise plus la qualité et l'utilité quotidienne. Un bon couteau de cuisine, un coffret de dégustation (vin, whisky, café), un livre de référence sur sa passion, un portefeuille en cuir véritable. Si nouveau papa : un cadeau pour lui (pas pour le bébé), c'est important.",
                ],
            },
            {
                heading: "Anniversaire homme 40-50 ans",
                paragraphs: [
                    "Privilégiez la qualité plus que la quantité. Une belle montre quartz, un set de couteaux japonais, un coffret spiritueux haut de gamme, un livre photo ou un objet de collection lié à sa passion (vélo, musique, voitures).",
                ],
            },
            {
                heading: "Anniversaire homme 50 ans et plus",
                paragraphs: [
                    "À cet âge, on apprécie ce qui apporte du confort et du plaisir au quotidien. Un beau plaid, un coffret café de spécialité, un livre signé d'un auteur qu'il aime, une expérience (atelier de menuiserie, journée pilotage, dégustation premium). Évitez les cadeaux tech compliqués sauf passionné.",
                ],
            },
            {
                heading: "Petits budgets (moins de 30 €) qui marquent",
                paragraphs: [
                    "Un coffret de bières artisanales locales, un livre dont vous avez parlé ensemble, un tee-shirt d'une marque de niche qu'il aime, une figurine de collection. L'astuce : faire un cadeau qui montre que vous connaissez la personne, pas un objet générique.",
                ],
            },
        ],
        faq: [
            {
                q: "Quel cadeau pour un homme qui dit ne rien vouloir ?",
                a: "C'est souvent un homme qui veut un cadeau utile ou un moment partagé. Optez pour quelque chose qu'il utiliserait quotidiennement (rasoir haut de gamme, casque audio) ou une expérience à partager (restaurant, atelier, sortie).",
            },
            {
                q: "Cadeau de dernière minute ?",
                a: "Vérifiez la date de livraison affichée par Amazon pour votre adresse. Pour le jour J, une carte cadeau numérique peut être une solution immédiate ; ajoutez un mot personnel.",
            },
        ],
    },
    {
        slug: "cadeau-grand-mere",
        title: "Cadeau pour grand-mère : des idées qui font vraiment plaisir",
        metaTitle: "Cadeau grand-mère : des idées tendres et utiles | Kado-Box",
        metaDescription: "Idées cadeaux pour grand-mère : confort, souvenirs, gourmandise, technologie simple. des idées à explorer qui touchent vraiment mamie.",
        intro: "Trouver un cadeau pour sa grand-mère, c'est trouver l'équilibre entre confort, plaisir et émotion. Voici des idées qui marchent, que mamie ait 70, 80 ou 90 ans, et selon votre budget.",
        publishedAt: "2026-05-20",
        readingMinutes: 6,
        recipientSlug: "femme",
        sections: [
            {
                heading: "Le cadeau émotion : livre photo personnalisé",
                paragraphs: [
                    "C'est presque imbattable. Un album photo de famille, sur 30-60 pages, avec les enfants, petits-enfants, vacances récentes. À faire sur les services en ligne (livraison sous 1 à 2 semaines, parfait quand on a le temps).",
                    "Comptez 25-50 € pour un livre de qualité, 60-90 € pour un grand format relié. C'est le cadeau qu'elle relit, montre aux voisines, garde sur la table du salon.",
                ],
            },
            {
                heading: "Confort au quotidien : plaid, chaussons, lampe",
                paragraphs: [
                    "Un plaid en grosse maille ou en polaire douce, une paire de chaussons orthopédiques de qualité (vraie marque, pas générique), une lampe de lecture qui s'attache au livre. Ce sont les cadeaux qu'elle utilisera tous les jours.",
                ],
            },
            {
                heading: "Gourmandise : thé, chocolat, confiserie",
                paragraphs: [
                    "Un coffret de thés Mariage Frères ou Dammann, des chocolats fins d'un chocolatier local ou d'une grande maison, une boîte de calissons ou de marrons glacés selon ses préférences. Évitez les sucreries industrielles, vraiment pas à la hauteur du cadeau.",
                ],
            },
            {
                heading: "Tech simple : cadre numérique connecté",
                paragraphs: [
                    "Un cadre photo numérique qui se connecte au Wi-Fi : vous lui envoyez les photos depuis votre téléphone, elles s'affichent automatiquement chez elle. C'est l'un des cadeaux les plus touchants pour une grand-mère qui voit peu ses petits-enfants.",
                    "Choisissez un modèle avec interface ultra simple. Configurez-le vous-même avant de l'offrir, pour qu'elle n'ait rien à faire.",
                ],
            },
            {
                heading: "Beauté douce : crèmes mains, soins",
                paragraphs: [
                    "Une bonne crème mains nourrissante, un baume à lèvres de qualité, un coffret de soins corps. Les peaux matures apprécient les textures riches et les parfums doux (rose, fleur d'oranger, monoï).",
                ],
            },
        ],
        faq: [
            {
                q: "Qu’offrir à une grand-mère qui dit avoir tout ?",
                a: "Misez sur l'émotion plutôt que l'objet : album photo personnalisé, cadre connecté, expérience partagée (un après-midi pâtisserie ensemble, une sortie). C'est presque toujours mieux qu'un nouvel objet.",
            },
            {
                q: "Cadeau pour une grand-mère en EHPAD ?",
                a: "Privilégiez ce qui se garde près d'elle : plaid doux, cadre photo, petit coffret de chocolats, livre grands caractères. Évitez les objets fragiles ou très encombrants.",
            },
        ],
    },
    {
        slug: "cadeau-grand-pere",
        title: "Cadeau pour grand-père : des idées utiles et touchantes",
        metaTitle: "Cadeau grand-père : des idées utiles et touchantes",
        metaDescription: "Des idées cadeaux pour un grand-père selon ses passions et votre budget : souvenirs, confort, jardinage, gourmandise et cadeaux utiles.",
        intro: "Quel cadeau offrir à un grand-père qui dit n'avoir besoin de rien ? Commencez par ce qui rythme ses journées : famille, jardinage, bricolage, lecture, cuisine ou promenade. Voici des idées utiles et touchantes classées par profil et par budget, de moins de 20 € au cadeau commun d'exception.",
        publishedAt: "2026-08-29",
        readingMinutes: 6,
        recipientSlug: "homme",
        sections: [
            {
                heading: "Le cadeau-souvenir : album photo, vidéo personnalisée",
                paragraphs: [
                    "Comme pour grand-mère, l'album photo personnalisé est presque imbattable. Compilez les photos de famille des dernières années, ajoutez des légendes manuscrites scannées ou des anecdotes courtes. C'est le cadeau qu'il relira souvent.",
                ],
            },
            {
                heading: "Gourmandise : vin, alcool d'exception, café",
                paragraphs: [
                    "Une bonne bouteille de son vin préféré, un coffret de dégustation de whisky, de cognac ou d'armagnac, ou encore un café de spécialité. Le cadeau qui marque : une bouteille millésimée de son année de naissance ou de celle d'un événement important (mariage, naissance d'un enfant).",
                ],
            },
            {
                heading: "Confort : pull, plaid, chaussons",
                paragraphs: [
                    "Un beau pull en laine mérinos, un plaid pour le canapé, une paire de chaussons cuir/laine de qualité. Le confort prime à cet âge, et un bon textile dure des années.",
                ],
            },
            {
                heading: "Cadeau lié à sa passion : pêche, jardinage, bricolage",
                paragraphs: [
                    "Si votre grand-père a une passion identifiée, c'est le moment d'en profiter. Pour le pêcheur : un nouveau leurre haut de gamme ou un livre de référence. Pour le jardinier : un sécateur professionnel ou une serre miniature. Pour le bricoleur : un outil de précision.",
                ],
            },
            {
                heading: "Tech simple : tablette adaptée, montre connectée senior",
                paragraphs: [
                    "Une tablette avec une interface simplifiée (idéale pour les appels vidéo en famille) ou une montre connectée pour senior avec détection des chutes. Configurez-la entièrement avant de l'offrir : c'est essentiel.",
                ],
            },
        ],
        faq: [
            {
                q: "Qu'offrir à un grand-père de plus de 80 ans ?",
                a: "Misez sur le confort et les souvenirs : plaid doux, album photo, bon livre en grands caractères ou coffret gourmand qu'il appréciera vraiment. Évitez les objets compliqués à utiliser.",
            },
            {
                q: "Cadeau commun avec ses frères/sœurs : quel budget ?",
                a: "Plus on est, plus on peut viser haut : un cadeau d'exception à 150-300 € (montre, fauteuil de jardin, expérience) marque davantage que cinq petits cadeaux dispersés.",
            },
        ],
    },
    {
        slug: "cadeau-ado-fille",
        title: "Cadeau pour une ado fille : des idées par âge (12-17 ans)",
        metaTitle: "Cadeau ado fille : des idées qui plaisent vraiment | Kado-Box",
        metaDescription: "Idées cadeaux pour ado fille de 12 à 17 ans : tech, mode, beauté, créatif. des idées à explorer triées par âge et budget.",
        intro: "Offrir à une ado fille, c'est marcher sur des œufs : trop « petite fille » elle déteste, trop « adulte » c'est gênant. Voici des idées qui ont fait leurs preuves, classées par âge et par budget, pour ne pas se louper.",
        publishedAt: "2026-05-20",
        readingMinutes: 6,
        recipientSlug: "ado",
        sections: [
            {
                heading: "12-14 ans : entre enfance et ado",
                paragraphs: [
                    "On commence à quitter les jouets sans pour autant être dans le cadeau « grande fille ». Trousse de maquillage débutante, kit créatif (perles, scrapbooking, peinture), enceinte Bluetooth colorée, journal intime avec serrure, livre de la collection qu'elle suit.",
                    "Évitez les peluches géantes et tout ce qui ressemble trop à un cadeau « petite enfance » : elle veut sentir qu'on la traite en grande.",
                ],
            },
            {
                heading: "14-16 ans : tech, mode, beauté",
                paragraphs: [
                    "Écouteurs Bluetooth (les vrais sans-fil), montre connectée d'entrée de gamme, accessoires beauté (palette d'ombres, set de pinceaux, parfum jeune), sac à dos design, bijou minimaliste. Les marques comptent : faites-vous discrètement guider par une copine de classe.",
                ],
            },
            {
                heading: "16-17 ans : presque adulte",
                paragraphs: [
                    "À cet âge on entre dans le cadeau « adulte ». Un parfum de marque, un sac à main casual, un bijou en argent fin, une carte cadeau dans sa boutique préférée. Le permis de conduire approche : kit auto, batterie de secours téléphone, abonnement Spotify ou Netflix prépayé peuvent aussi marcher.",
                ],
            },
            {
                heading: "Petits budgets qui marquent (moins de 30 €)",
                paragraphs: [
                    "Une trousse de maquillage avec quelques produits choisis, un coffret de chouchous et accessoires cheveux, un bullet journal avec stylos, une coque de téléphone design, un livre populaire chez les ados (TikTok inspirations).",
                ],
            },
            {
                heading: "Le piège à éviter : le cadeau « tendance hier »",
                paragraphs: [
                    "Les tendances ados changent vite. Avant d'acheter, vérifiez sur TikTok ou Instagram ce qui est dans le top du moment. Un produit « branché » il y a six mois peut faire ringard aujourd'hui.",
                ],
            },
        ],
        faq: [
            {
                q: "Comment savoir ce qui lui ferait plaisir sans gâcher l'effet de surprise ?",
                a: "Demandez discrètement à une amie proche, ou à un frère/sœur. Ou regardez son fil Instagram/TikTok : les vidéos likées révèlent souvent ses envies du moment.",
            },
            {
                q: "Carte cadeau, est-ce un cadeau « cheap » ?",
                a: "Plus à cet âge. Une carte Amazon, Sephora ou Zalando bien présentée (avec une carte manuscrite + un petit complément type bijou ou bougie) est souvent ce qu'elle préfère vraiment.",
            },
        ],
    },
    {
        slug: "cadeau-ado-garcon",
        title: "Cadeau ado garçon : des idées par âge et par budget",
        metaTitle: "Cadeau ado garçon : des idées par âge et budget",
        metaDescription: "Des idées cadeaux pour un ado garçon de 12 à 17 ans : gaming, tech, sport et manga, avec des choix pour chaque âge et chaque budget.",
        intro: "Trouver un cadeau pour un ado garçon devient plus simple en partant de son âge, de sa plateforme de jeu, de son sport ou de ses séries préférées. Voici des idées pour les 12-17 ans, du petit cadeau à moins de 20 € au cadeau marquant, sans choisir un gadget qui finira au tiroir.",
        publishedAt: "2026-08-29",
        readingMinutes: 6,
        recipientSlug: "ado",
        sections: [
            {
                heading: "12-14 ans : LEGO grand format, gaming débutant",
                paragraphs: [
                    "On garde un pied dans le jouet de qualité : LEGO Technic, sets Star Wars ou Harry Potter grand format, jeu vidéo type Mario, Minecraft, Fortnite (vérifier l'âge PEGI). Une manette de console supplémentaire pour jouer avec un copain.",
                ],
            },
            {
                heading: "14-16 ans : gaming, écouteurs, accessoires tech",
                paragraphs: [
                    "Un jeu très attendu, une carte cadeau Steam, PlayStation ou Xbox (25 à 50 €), un casque gaming, une manette ergonomique, un repose-poignet ou une enceinte Bluetooth pour sa chambre. Un SSD externe ou une carte microSD pour augmenter la capacité de sa Switch peut aussi faire mouche.",
                ],
            },
            {
                heading: "Pour un ado fan de films et de séries",
                paragraphs: [
                    "Partez de son univers préféré plutôt que d'un objet générique : beau livre illustré, LEGO ou jeu lié à la licence, affiche encadrée, sweat officiel ou édition collector d'une saga. Demandez d'abord quelle série ou quel film il suit en ce moment pour éviter une licence qu'il aimait il y a trois ans.",
                ],
            },
            {
                heading: "16-17 ans : tech adulte, accessoires mode",
                paragraphs: [
                    "Casque audio (Sony, Bose, JBL), montre connectée orientée sport, sac à dos design, sneakers (attention à la taille). Une carte cadeau dans sa boutique de vêtements préférée fonctionne bien à cet âge.",
                ],
            },
            {
                heading: "Le sportif : équipement, accessoires",
                paragraphs: [
                    "Identifiez son sport : ballon de qualité (foot, basket), gourde isotherme, écouteurs étanches pour le sport, sac de sport, raquette ou accessoire spécifique. Évitez les vêtements de sport sauf si vous connaissez la marque et la taille exactes.",
                ],
            },
            {
                heading: "Petits budgets (moins de 30 €) qui marchent",
                paragraphs: [
                    "Carte cadeau gaming, accessoire pour sa console, coque de téléphone, support pour bureau, batterie externe, casque filaire de qualité moyenne, livre BD/manga d'une série qu'il suit.",
                ],
            },
        ],
        faq: [
            {
                q: "Quel jeu vidéo offrir si on ne s'y connaît pas ?",
                a: "Demandez-lui directement quel jeu il attend : les ados ont presque toujours une liste de souhaits sur Steam ou PlayStation. À défaut, une carte cadeau compatible avec sa console est la solution la plus sûre.",
            },
            {
                q: "Cadeau pour un ado qu'on ne voit pas souvent ?",
                a: "Carte cadeau Amazon ou de sa console + un mot manuscrit qui montre l'attention. C'est mieux qu'un objet mal ciblé.",
            },
        ],
    },
    {
        slug: "cadeau-enfant-3-6-ans",
        title: "Cadeau pour un enfant de 3 à 6 ans : des idées par âge",
        metaTitle: "Cadeau enfant 3-6 ans : des idées éducatives et fun | Kado-Box",
        metaDescription: "Idées cadeaux pour enfant de 3 à 6 ans : jouets, jeux, livres, créatif. des idées triées par âge et par développement.",
        intro: "Entre 3 et 6 ans, les enfants évoluent vite : ce qui amuse à 3 ans ennuie à 5 ans. Voici des idées de cadeaux triées par âge précis et par type de jeu, pour éviter le doudou en double et le jouet trop avancé.",
        publishedAt: "2026-05-20",
        readingMinutes: 6,
        recipientSlug: "enfant",
        sections: [
            {
                heading: "3 ans : jeux symboliques, premiers jouets éducatifs",
                paragraphs: [
                    "À 3 ans, place aux jeux d'imitation (cuisine en bois, dînette, garage avec petites voitures), aux puzzles 12-24 pièces, aux premiers Duplo ou gros LEGO. Les livres animés (à toucher, à pop-up) fonctionnent encore très bien.",
                ],
            },
            {
                heading: "4-5 ans : construction, créatif, premiers jeux de société",
                paragraphs: [
                    "LEGO Classic, Kapla, Magformers, pâte à modeler grand format, kit de peinture aquarelle. Premiers jeux de société coopératifs ou simples (memory, loto, Verger de Haba). C'est l'âge des grands sets de figurines (Playmobil, Schleich, Sylvanian Families).",
                ],
            },
            {
                heading: "6 ans : début de l'autonomie",
                paragraphs: [
                    "L'enfant lit ou s'y met. Premiers livres en autonomie (Mes premières lectures), LEGO Friends ou City avec petites instructions, jeux de société plus structurés (Dobble, Monopoly Junior), kit scientifique d'éveil (volcan, microscope enfant).",
                ],
            },
            {
                heading: "Hors écran : ce qui marche presque toujours",
                paragraphs: [
                    "Trottinette, vélo (vérifier la taille selon l'âge), déguisement de son personnage préféré, peluche d'éveil (sons, lumières) à 3-4 ans, instrument de musique d'éveil (xylophone, ukulélé enfant).",
                ],
            },
            {
                heading: "Petits budgets (moins de 20 €)",
                paragraphs: [
                    "Un livre album (Tomi Ungerer, l'Éloi Recoura, Beatrice Alemagna), une boîte de pâte à modeler grand format, un puzzle 24-48 pièces, un set de feutres lavables grands modèles, un petit jeu de société.",
                ],
            },
        ],
        faq: [
            {
                q: "Comment éviter d'offrir un jouet en double ?",
                a: "Demandez aux parents avant d'acheter. La plupart sont ravis qu'on demande et orientent volontiers. À défaut, privilégiez le créatif consommable (pâte à modeler, feutres, papiers) qui se complète toujours.",
            },
            {
                q: "Faut-il offrir un jouet électronique à cet âge ?",
                a: "Avec parcimonie. Les jouets « son et lumière » sont vite saturants pour les parents, et leur intérêt éducatif est limité. Préférez les jouets simples qui sollicitent l'imagination.",
            },
        ],
    },
    {
        slug: "cadeau-enfant-7-10-ans",
        title: "Cadeau pour un enfant de 7 à 10 ans : des idées par passion",
        metaTitle: "Cadeau enfant 7-10 ans : des idées par passion | Kado-Box",
        metaDescription: "Idées cadeaux pour enfant de 7 à 10 ans : LEGO avancés, lecture, sport, créatif, science. des idées qui correspondent vraiment à leurs centres d'intérêt.",
        intro: "Entre 7 et 10 ans, l'enfant développe de vraies passions : science, sport, lecture, construction, animaux. Voici des idées de cadeaux triées par centre d'intérêt, pour viser juste plutôt que générique.",
        publishedAt: "2026-05-20",
        readingMinutes: 6,
        recipientSlug: "enfant",
        sections: [
            {
                heading: "Le passionné de construction : LEGO avancés, modélisme",
                paragraphs: [
                    "LEGO City, Friends, Star Wars, Harry Potter en grands formats (300-700 pièces), LEGO Technic d'initiation, premier modèle de modélisme (avion en bois, maquette voiture).",
                    "Vérifiez l'âge minimum sur la boîte : un set 9+ peut être frustrant pour un enfant de 7 ans, et inversement.",
                ],
            },
            {
                heading: "Le lecteur : romans jeunesse, BD, mangas",
                paragraphs: [
                    "Les Royaumes de Feu, Tom Gates, Mortelle Adèle (pour les filles comme les garçons), Astérix, Lucky Luke, Naruto en version jeunesse. Une bibliothèque cadeau avec 2-3 tomes d'une même série fait un superbe cadeau.",
                ],
            },
            {
                heading: "Le scientifique : kit chimie, microscope, télescope",
                paragraphs: [
                    "Microscope enfant (vraiment fonctionnel), kit chimie ou électronique d'initiation, télescope d'astronomie pour débutant, kit de fouille de fossile. Choisissez des marques sérieuses (Buki, Clementoni) pour de vrais outils, pas des gadgets.",
                ],
            },
            {
                heading: "Le sportif : équipement, accessoires",
                paragraphs: [
                    "Ballon de qualité (foot, basket, rugby), kit raquettes badminton, vélo (attention à la taille), trottinette à vitesses, casque vélo design. Le sport bien équipé devient une vraie passion à cet âge.",
                ],
            },
            {
                heading: "Le créatif : peinture, perles, couture débutante",
                paragraphs: [
                    "Kit aquarelle Faber-Castell, set de perles à repasser, premier kit de couture (machine enfant ou main), kit de loisirs créatifs Djeco, carnet de dessin manga + feutres adaptés.",
                ],
            },
        ],
        faq: [
            {
                q: "Cadeau commun parents/grands-parents : quel budget ?",
                a: "Quand plusieurs adultes cotisent, on peut viser 80-150 € : un vélo de qualité, une grosse boîte LEGO, une trottinette électrique enfant (avec accord parental), un instrument de musique débutant.",
            },
            {
                q: "Faut-il offrir un téléphone ou une console à cet âge ?",
                a: "Question délicate à valider avec les parents avant tout. Sans accord, vous risquez de mettre tout le monde mal à l'aise. Si feu vert : console portable simple ou montre connectée enfant restent les options les plus raisonnables.",
            },
        ],
    },
    {
        slug: "cadeau-naissance",
        title: "Cadeau de naissance : des idées utiles (et qui sortent du doudou)",
        metaTitle: "Cadeau naissance : des idées originales et utiles | Kado-Box",
        metaDescription: "Idées de cadeau de naissance : pour bébé et pour les parents. des idées à explorer qui sortent du énième doudou et du grenouillère générique.",
        intro: "Un cadeau de naissance, c'est l'art d'aider sans encombrer. Voici des idées qui font vraiment plaisir aux parents épuisés et qui serviront à bébé, en sortant des classiques peluche-grenouillère.",
        publishedAt: "2026-05-20",
        readingMinutes: 6,
        recipientSlug: "bebe",
        occasionSlug: "naissance",
        sections: [
            {
                heading: "Les cadeaux utiles que les parents apprécient vraiment",
                paragraphs: [
                    "Un coffret de soin bébé (Mustela, Weleda, Cattier), un thermomètre frontal infrarouge, une veilleuse projecteur d'étoiles, un mobile musical, des langes en mousseline grande taille (jamais trop). Ce sont les indispensables qu'on utilise tous les jours.",
                    "Évitez les vêtements en taille naissance (souvent déjà offerts en double) ; privilégiez le 6, 9 ou 12 mois — bébé y arrivera vite et les parents seront ravis d'avoir des rechanges.",
                ],
            },
            {
                heading: "L'éveil sensoriel : tapis, livres tissus, jouets de dentition",
                paragraphs: [
                    "Un tapis d'éveil de bonne marque (Lilliputiens, Skip Hop), des livres en tissu, des jouets de dentition en silicone alimentaire, des hochets en bois. Ce sont les objets utilisés des premières semaines aux 6 mois.",
                ],
            },
            {
                heading: "Pour les parents : ce dont ils ont vraiment besoin",
                paragraphs: [
                    "Une box repas livrée (Frichti, Cookeat ou équivalent) pour quelques jours, une carte cadeau pour une séance massage post-accouchement, un panier de petit-déjeuner livré le matin de la sortie maternité. Les parents épuisés s'en souviendront longtemps.",
                ],
            },
            {
                heading: "Le cadeau souvenir : empreinte, livre photo",
                paragraphs: [
                    "Kit d'empreinte de pied/main en argile à durcir, premier livre photo de famille (à compléter au fil des mois), gourmette ou collier de baptême gravé. Pensez à graver le prénom + la date de naissance pour personnaliser.",
                ],
            },
            {
                heading: "Petits budgets (moins de 30 €)",
                paragraphs: [
                    "Doudou de qualité (Doudou et Compagnie, Kaloo), bavoirs en coton bio, petit livre cartonné de référence (Que d'émotions ! ou Tchoupi), bonnet et chaussons en laine. Présentez le tout joliment, l'emballage compte beaucoup à cette occasion.",
                ],
            },
        ],
        faq: [
            {
                q: "Quel budget moyen pour un cadeau de naissance ?",
                a: "Entre 30 et 60 € pour un proche, 60-100 € pour un cadeau commun en famille proche. Au-delà, on entre dans le cadeau « parrain/marraine » ou « grands-parents ».",
            },
            {
                q: "Faut-il attendre la naissance pour offrir ?",
                a: "C'est la coutume française : on offre quand bébé est arrivé. Vous pouvez préparer le cadeau à l'avance mais le présenter à la sortie de maternité ou lors de la première visite.",
            },
        ],
    },
    {
        slug: "cadeau-couple",
        title: "Cadeau pour un couple : des idées originales (mariage, crémaillère, anniversaire)",
        metaTitle: "Cadeau pour un couple : des idées originales | Kado-Box",
        metaDescription: "Idées cadeaux pour un couple : déco, expérience, gastronomie, technologie. des idées qui plaisent à deux, pour mariage, crémaillère ou anniversaire de couple.",
        intro: "Offrir à un couple, c'est trouver quelque chose qui parle aux deux. Voici des idées qui dépassent le cliché « set de torchons assortis », classées par occasion (mariage, crémaillère, anniversaire de couple) et par budget.",
        publishedAt: "2026-05-20",
        readingMinutes: 6,
        recipientSlug: "couple",
        sections: [
            {
                heading: "Le cadeau-expérience : ce qui marche le mieux",
                paragraphs: [
                    "Box restaurant gastronomique, week-end hors saison, dégustation à deux, cours de cuisine en duo, soin spa en duo. C'est presque toujours le cadeau préféré d'un couple : il crée un souvenir partagé plutôt qu'un objet de plus.",
                    "Budget : 80-200 € pour quelque chose de qualité. À partir de 150 €, on accède aux box week-end ou aux dîners gastronomiques étoilés.",
                ],
            },
            {
                heading: "Déco utile : pour qu'ils pensent à vous chez eux",
                paragraphs: [
                    "Un beau plaid en grosse maille, une lampe design (Tom Dixon, Muuto en entrée de gamme), un vase de marque, un tableau ou une affiche encadrée signée. Évitez les objets trop personnels (statuettes, déco bibelot) qui ne correspondent pas forcément à leur style.",
                ],
            },
            {
                heading: "Gastronomie : épicerie fine, cave",
                paragraphs: [
                    "Une bonne bouteille (champagne, vin de garde, whisky), un coffret épicerie fine (huile d'olive d'auteur, vinaigre balsamique millésimé, sels du monde), un service de cave à vin par abonnement de 3-6 mois.",
                ],
            },
            {
                heading: "Pour la crémaillère : aux choses utiles mais jolies",
                paragraphs: [
                    "Une planche à découper en bois massif, un service de couteaux d'office, une corbeille à fruits design, un set de verres à vin de qualité, un porte-bougies arc. La règle : un objet utile + esthétique, jamais purement utilitaire.",
                ],
            },
            {
                heading: "Petits budgets : un cadeau personnalisé",
                paragraphs: [
                    "Un cadre photo gravé avec leurs prénoms, un livre photo de leurs voyages (à demander discrètement aux proches), une bouteille millésimée sur l'année où ils se sont rencontrés. La personnalisation transforme un cadeau modeste en cadeau qu'on garde.",
                ],
            },
        ],
        faq: [
            {
                q: "Cadeau de mariage : quel budget par convive ?",
                a: "La règle informelle française tourne autour du « coût du couvert » : 60-100 € par invité dans une noce classique, 100-150 € pour un mariage proche/famille. Une enveloppe ou un cadeau d'égale valeur.",
            },
            {
                q: "Comment éviter le cadeau en double à un mariage ?",
                a: "Demandez s'il existe une liste de mariage (Mille mercis, Zankyou, ou directement chez l'enseigne). C'est aussi possible de cotiser à plusieurs pour un cadeau d'expérience.",
            },
        ],
    },
    {
        slug: "cadeau-anniversaire-mariage",
        title: "Anniversaire de mariage : des idées par nombre d'années",
        metaTitle: "Cadeau anniversaire de mariage : des idées par année | Kado-Box",
        metaDescription: "Idées cadeaux pour anniversaire de mariage : noces de coton, bois, perle, argent, or, diamant. des idées par durée du couple et par budget.",
        intro: "Chaque année de mariage a son thème : coton, cuir, perle, argent, or, diamant. Voici des idées de cadeaux qui respectent la tradition tout en restant modernes, par nombre d'années et par budget.",
        publishedAt: "2026-05-20",
        readingMinutes: 6,
        recipientSlug: "couple",
        sections: [
            {
                heading: "1 à 5 ans : papier, coton, cuir, bois, fleur",
                paragraphs: [
                    "1 an (noces de coton) : parure de lit en coton bio, t-shirts assortis personnalisés. 2 ans (cuir) : portefeuille ou ceinture en cuir. 3 ans (cuir/froment) : trousse de toilette cuir. 4 ans (cire) : bougie haut de gamme. 5 ans (bois) : planche à découper en bois massif gravée.",
                ],
            },
            {
                heading: "10 à 20 ans : étain, perle, porcelaine, cristal",
                paragraphs: [
                    "10 ans (étain) : carafe ou verres en étain. 13 ans (muguet) : bouquet de muguet + bijou floral. 15 ans (cristal) : verres ou vase en cristal. 20 ans (porcelaine) : service de table en porcelaine (Limoges, Bernardaud).",
                ],
            },
            {
                heading: "25 ans : noces d'argent",
                paragraphs: [
                    "Le grand cap. Un bijou en argent (collier, montre, bracelet), un cadre photo en argent, un service de couverts en argent ou plaqué argent. C'est le moment de marquer le coup avec un vrai cadeau d'exception.",
                ],
            },
            {
                heading: "50 ans : noces d'or",
                paragraphs: [
                    "Le sommet. Bijou en or (alliance renouvelée, médaille gravée), montre en or, voyage d'exception. Beaucoup de familles cotisent à cette occasion pour offrir un cadeau marquant : album photo de toute la vie du couple, voyage organisé, soirée privée.",
                ],
            },
            {
                heading: "60 ans et plus : diamant, platine",
                paragraphs: [
                    "60 ans (diamant) : pierre précieuse, gravure exceptionnelle. 70 ans (platine) : bijou platine. À ce stade, on est plus dans la célébration familiale (album, vidéo souvenir, rassemblement) que dans l'objet matériel.",
                ],
            },
        ],
        faq: [
            {
                q: "Faut-il respecter strictement le thème de l'année ?",
                a: "Non, c'est une jolie inspiration mais pas une obligation. Si le couple n'aime pas le cuir, ne forcez pas pour ses noces de cuir. L'important : marquer l'année, pas suivre une règle.",
            },
            {
                q: "Quel cadeau pour leur anniversaire si on est leurs enfants ?",
                a: "Cadeau de famille : un album photo retraçant leur vie ensemble (avec photos d'enfants/petits-enfants), une vidéo souvenir, un voyage payé en famille, un weekend dans le lieu où ils se sont rencontrés. L'émotion prime largement.",
            },
        ],
    },
    {
        slug: "cadeau-cremaillere",
        title: "Cadeau de pendaison de crémaillère : des idées qui ne finissent pas au placard",
        metaTitle: "Cadeau pendaison de crémaillère : des idées utiles | Kado-Box",
        metaDescription: "Idées cadeaux pour une crémaillère : déco, cuisine, plantes, accessoires. des idées qui plaisent vraiment, du petit budget au cadeau d'exception.",
        intro: "Une pendaison de crémaillère, c'est l'occasion de marquer l'emménagement sans encombrer leur nouvelle déco. Voici des idées qui passent toutes les déco et tous les goûts, par budget et par style.",
        publishedAt: "2026-05-20",
        readingMinutes: 5,
        recipientSlug: "couple",
        sections: [
            {
                heading: "La valeur sûre : la plante d'intérieur",
                paragraphs: [
                    "Une plante d'intérieur d'une vraie marque (Bergamotte, Plantes pour Tous, ou pépinière locale), dans un beau cache-pot. Pothos, monstera, sansevieria : ce sont les trois plantes qui survivent même à des propriétaires distraits.",
                    "Évitez les plantes capricieuses (fittonia, calathea) sans connaître les goûts/expérience de la personne.",
                ],
            },
            {
                heading: "Pour la cuisine : utile et esthétique",
                paragraphs: [
                    "Planche à découper en bois massif, set d'épices d'auteur, huile d'olive premium, vinaigre balsamique millésimé, set de verres à vin. La règle : utile + beau, jamais purement utilitaire ou purement déco.",
                ],
            },
            {
                heading: "Le coffret apéro : à partager le soir même",
                paragraphs: [
                    "Une bouteille de bulles (champagne, crémant, prosecco), un coffret de tapas/épicerie fine, deux beaux verres. C'est le cadeau qui s'ouvre directement à la soirée et qui fait toujours sensation.",
                ],
            },
            {
                heading: "Déco intemporelle : ce qui passe partout",
                paragraphs: [
                    "Une bougie de grande maison, un cadre photo design, un vase minimaliste (verre soufflé ou céramique). Évitez les objets trop personnels ou trop colorés qui ne s'accorderont pas à leur déco.",
                ],
            },
            {
                heading: "Petits budgets : le mot et l'attention",
                paragraphs: [
                    "Un bon livre de cuisine (Olia Hercules, Yotam Ottolenghi, Anissa Helou), un coffret café/thé, des chocolats d'une bonne maison. Avec une carte manuscrite qui leur souhaite plein de bons moments dans leur nouveau chez-eux.",
                ],
            },
        ],
        faq: [
            {
                q: "Quel budget pour un cadeau de crémaillère ?",
                a: "Entre 20 et 50 € pour un ami, 50-100 € pour un proche. Au-delà, c'est plus l'enveloppe en cash ou la liste cadeau pour un gros achat (canapé, électroménager).",
            },
            {
                q: "Doit-on apporter quelque chose à boire en plus du cadeau ?",
                a: "Une bouteille en plus du cadeau principal est toujours apprécié, surtout si la soirée s'éternise. C'est aussi une façon discrète de remercier les hôtes.",
            },
        ],
    },
    {
        slug: "cadeau-secret-santa",
        title: "Secret Santa : des idées de cadeaux à moins de 25 €",
        metaTitle: "Secret Santa : des idées originales à moins de 25 € | Kado-Box",
        metaDescription: "Idées de cadeaux Secret Santa au bureau ou entre amis : des idées originales, fun ou utiles à moins de 25 €. Pour ne pas se louper avec un collègue.",
        intro: "Vous avez tiré au sort un collègue que vous croisez surtout à la machine à café. Pensez à ce qui se passera au déballage. Le cadeau sera-t-il ouvert devant toute l’équipe, utilisé à la pause ou emporté dans le train le soir même ?",
        publishedAt: "2026-05-20",
        updatedAt: "2026-12-22",
        readingMinutes: 3,
        sections: [
            {
                heading: "Une seule question à poser à l’organisateur",
                paragraphs: [
                    "Demandez si chacun garde son paquet ou si les cadeaux peuvent être échangés. Dans le premier cas, un détail observé au bureau suffit. Dans le second, évitez les initiales, les tailles et les références à une blague que seules deux personnes comprennent.",
                ],
            },
            {
                heading: "Trois enveloppes pour respecter le plafond",
                paragraphs: [
                    "Avec une limite de 10 €, une carte écrite à la main et un bon pour une pause café à deux peuvent suffire. Vérifiez le prix des deux boissons avant de vous engager.",
                    "À 15 €, si vous comptez 2 € pour la présentation, il reste 13 € pour l’objet, port compris. Avec un plafond de 25 €, un article à 19 € livré pour 5 € laisse seulement 1 € pour le paquet. Pensez à réutiliser une enveloppe ou du papier déjà disponible.",
                ],
            },
            {
                heading: "CRACK LIST ou Flip 7 pour la pause ?",
                paragraphs: [
                    "Quand les collègues aiment chercher des mots et jouent facilement en français, CRACK LIST donne un prétexte pour lancer une partie ensemble. Si la recherche de vocabulaire risque de mettre quelqu’un à l’écart, Flip 7 repose davantage sur une décision simple, continuer à piocher ou s’arrêter.",
                    "Vérifiez sur la boîte le nombre de joueurs nécessaire. Si les pauses se prennent en décalé, un jeu collectif risque de rester dans un tiroir. Une petite sélection de cartes postales illustrées de la ville conviendra mieux à un collègue qui en envoie régulièrement.",
                ],
            },
            {
                heading: "Un cadeau qui s’ouvre sans gêne",
                paragraphs: [
                    "Évitez les allusions au corps, à la vie de couple ou aux habitudes de travail. Pour des gourmandises, gardez la liste des ingrédients accessible et tenez compte des restrictions connues. Dans le doute, choisissez une autre idée.",
                    "Un mot suffit pour donner du sens au paquet. Par exemple, « Pour nos pauses du jeudi, dès qu’on arrive à réunir toute la table ! »",
                ],
            },
        ],
        faq: [
            {
                q: "Doit-on présenter le cadeau de manière soignée ?",
                a: "Oui absolument. L'emballage joli + une carte manuscrite anonyme transforment un cadeau modeste en cadeau soigné. Comptez 5-10 minutes pour bien emballer.",
            },
            {
                q: "Le destinataire doit-il deviner qui offre ?",
                a: "Variable selon les groupes. Si on garde l'anonymat, on évite les références trop personnelles. Si on révèle à la fin, on peut être un peu plus ciblé/clin d'œil sans être indiscret.",
            },
        ],
    },
    {
        slug: "cadeau-noel-petit-budget",
        title: "Cadeaux de Noël à petit budget : des idées à moins de 20 €",
        metaTitle: "Cadeau Noël petit budget : des idées à moins de 20 €",
        metaDescription: "Des idées cadeaux de Noël à moins de 20 € pour la famille, les amis et les collègues : cadeaux utiles, gourmands et bien présentés.",
        intro: "Avec 20 € par personne, le piège est de choisir un objet qui demande un deuxième achat. Avant de commander, imaginez les dix premières minutes après le déballage. La personne peut-elle commencer avec ce qui est dans la boîte ?",
        publishedAt: "2026-08-29",
        updatedAt: "2026-12-22",
        readingMinutes: 3,
        occasionSlug: "noel",
        sections: [
            {
                heading: "Calculer le vrai prix du paquet",
                paragraphs: [
                    "Pour rester sous 20 €, retirez d’abord les frais prévisibles. Avec 3,90 € de livraison et 1 € de papier, le prix maximal de l’article est de 15,09 €. En retrait gratuit avec un emballage réutilisé, vous pouvez aller jusqu’à 19,99 €. Les prix du marchand peuvent changer entre la sélection et la commande.",
                ],
            },
            {
                heading: "Pour un enfant qui rentre en train",
                paragraphs: [
                    "Un Magneti’Book Janod permet de composer des animaux à partir de pièces à ranger dans le coffret. Avant de choisir, vérifiez l’âge indiqué sur la boîte et si un adulte peut aider à récupérer les pièces. Pour un trajet avec plusieurs changements, un carnet de dessin et quelques crayons seront plus faciles à remballer.",
                ],
            },
            {
                heading: "Pour une personne qui aime construire",
                paragraphs: [
                    "L’orchidée miniature LEGO Botanicals s’adresse à un adulte qui prendra plaisir au montage et dispose ensuite d’une place pour la présenter. Mesurez la profondeur de l’étagère et comparez-la aux dimensions du modèle terminé. Si le montage plaît davantage que la décoration, pensez à une activité que vous pourrez défaire ensemble.",
                ],
            },
            {
                heading: "Pour un puzzle à partager après le repas",
                paragraphs: [
                    "Le puzzle Educa de l’Acropole compte 1 000 pièces. Comparez les dimensions du puzzle terminé à la surface disponible, en réservant aussi une zone de tri. Si la table doit être débarrassée le soir même, choisissez un format plus court ou glissez dans le paquet une invitation à venir le commencer chez vous.",
                ],
            },
            {
                heading: "Quatre proches et 60 € en tout",
                paragraphs: [
                    "Réservez 6 € aux frais communs. Vous pouvez consacrer 18 € à un premier cadeau et 12 € à chacun des trois autres. Inscrivez chaque coût réel au fur et à mesure. Si le premier passe à 19,50 €, les trois autres disposent encore de 11,50 € chacun.",
                ],
            },
        ],
        faq: [
            {
                q: "Comment expliquer un petit budget sans malaise ?",
                a: "Pas besoin de l'expliquer : un cadeau bien choisi et bien emballé ne se justifie pas par son prix. Si vraiment vous voulez en parler, dites simplement « j'ai voulu faire quelque chose de personnel cette année ».",
            },
            {
                q: "Faut-il mettre plusieurs petits cadeaux ou un seul ?",
                a: "Plusieurs petits cadeaux (des chocolats, un livre de poche et une bougie, par exemple) donnent davantage à déballer et font souvent plus d'effet qu'un seul cadeau à 25 €. C'est une bonne formule pour un Noël en famille.",
            },
        ],
    },
    {
        slug: "cadeau-gourmand",
        title: "Cadeaux gourmands : des idées chocolat, thé, café, épicerie fine",
        metaTitle: "Cadeau gourmand : des idées chocolat, thé, café | Kado-Box",
        metaDescription: "Idées de cadeaux gourmands : chocolats artisanaux, thés rares, cafés de spécialité, coffrets épicerie fine. des idées triées par occasion et budget.",
        intro: "Le cadeau gourmand, c'est la valeur sûre : il fait plaisir à tout le monde, il ne traîne pas dans un placard, et il se partage. Voici des idées triées par type (chocolat, thé, café, épicerie fine) et par budget.",
        publishedAt: "2026-05-20",
        readingMinutes: 6,
        sections: [
            {
                heading: "Chocolats : les bonnes maisons à connaître",
                paragraphs: [
                    "Sortez du Ferrero Rocher de supermarché. Pour 25-50 €, vous accédez à de vrais chocolatiers : Jeff de Bruges (entrée de gamme correcte), Léonidas (classique belge), Patrick Roger (haut de gamme français), La Maison du Chocolat (cadeau marquant). Les coffrets d'assortiment fonctionnent toujours.",
                    "Pour les petits budgets : un assortiment Lindt grand cru ou Côte d'Or Noir 70 % bien présenté fait mieux qu'un gros volume de chocolats moyens.",
                ],
            },
            {
                heading: "Thé : Mariage Frères, Dammann, Kusmi",
                paragraphs: [
                    "Mariage Frères pour le côté maison parisienne raffinée (coffret 4 thés autour de 40 €), Dammann pour la qualité accessible (20-30 €), Kusmi pour le côté design boîtes colorées (20-35 €). Vérifiez s'il/elle aime plutôt vert/noir/rouge avant d'acheter.",
                ],
            },
            {
                heading: "Café : les torréfacteurs de spécialité",
                paragraphs: [
                    "Le café de spécialité (Coutume, Belleville Brûlerie, Lomi à Paris ; nombreux torréfacteurs locaux ailleurs) propose une expérience très différente du café de supermarché. Un coffret de 3-4 cafés d'origine + une cafetière à piston à 25-35 € fait un superbe cadeau.",
                ],
            },
            {
                heading: "Épicerie fine : les coffrets dégustation",
                paragraphs: [
                    "Coffret d'huiles d'olive du monde, de vinaigres, de sels, de moutardes d'auteur. Maisons comme Maille (moutardes), Huilerie Beaujolaise, ou des coffrets spécialisés. Comptez 35-60 € pour un coffret de qualité.",
                ],
            },
            {
                heading: "Alcools : les coffrets qui marquent",
                paragraphs: [
                    "Un coffret de dégustation whisky (3-4 origines), gin avec tonics premium, rhum vieux + verres adaptés, ou une bonne bouteille millésimée. Pour 50-80 €, vous offrez une vraie expérience plutôt qu'un cadeau générique.",
                ],
            },
        ],
        faq: [
            {
                q: "Comment savoir ce qu'il/elle aime côté gourmand ?",
                a: "Regardez sa cuisine, ce qu'il/elle commande au resto, posez la question à un proche. Si vous ne savez pas, demandez à un proche et vérifiez les goûts, régimes alimentaires et allergies avant de choisir.",
            },
            {
                q: "Comment éviter que le cadeau gourmand fasse « cadeau de Noël obligatoire » ?",
                a: "Préférez une vraie maison à un coffret de supermarché, ajoutez une petite carte manuscrite qui explique pourquoi vous avez choisi ce produit (« j'ai goûté ce thé chez X, il m'a fait penser à toi »).",
            },
        ],
    },
    {
        slug: "cadeau-beaute-femme",
        title: "Cadeaux beauté pour femme : des idées par marque et budget",
        metaTitle: "Cadeau beauté femme : des idées par marque | Kado-Box",
        metaDescription: "Idées cadeaux beauté pour femme : coffrets soin, parfum, maquillage. des idées triées par marque, budget et type de peau.",
        intro: "Offrir de la beauté à une femme, c'est marcher sur un terrain personnel : il faut bien viser ses goûts, son type de peau, ses marques. Voici des idées triées par budget et par type de produit pour ne pas se louper.",
        publishedAt: "2026-05-20",
        readingMinutes: 6,
        recipientSlug: "femme",
        sections: [
            {
                heading: "Les coffrets qui plaisent à presque toutes",
                paragraphs: [
                    "Coffret Caudalie (vinothérapie, parfait pour peaux sensibles), coffret Nuxe (Huile Prodigieuse, classique français), coffret Clarins Double Sérum, coffret Yves Rocher (rapport qualité-prix imbattable). Ces marques font des coffrets de Noël/fête des mères entre 35 et 60 €.",
                ],
            },
            {
                heading: "Le parfum : la règle absolue",
                paragraphs: [
                    "N'offrez jamais un parfum « surprise » sauf si vous connaissez très bien la personne. Une seule règle : choisir un parfum qu'elle porte déjà. Comment ? Regardez le flacon sur sa coiffeuse, demandez discrètement à un proche, ou offrez la version coffret de ce qu'elle achète déjà.",
                    "Si vraiment vous voulez la faire découvrir : optez pour une eau de toilette (plus légère, déplaît rarement) plutôt qu'une eau de parfum. Et joignez le ticket de caisse, qu'elle puisse échanger.",
                ],
            },
            {
                heading: "Maquillage : les marques sûres",
                paragraphs: [
                    "Charlotte Tilbury (palette Pillow Talk, légendaire), Mac (rouges à lèvres iconiques), Urban Decay (palettes ombres), NARS (blush Orgasm). Pour les peaux sensibles : Sensai ou Sisley. Évitez d'offrir un fond de teint sans connaître son carnation exacte.",
                ],
            },
            {
                heading: "Soin du corps : huile, baume, gommage",
                paragraphs: [
                    "Une huile sèche pour le corps (Nuxe Huile Prodigieuse, L'Occitane), un gommage de qualité (Coffret SOL de Janeiro Brazilian Bum Bum, Sabon), un baume mains de marque française (Diptyque, L'Occitane). Ces produits durent et marquent.",
                ],
            },
            {
                heading: "Le cadeau cheveux : à offrir avec prudence",
                paragraphs: [
                    "Un masque hydratant (Olaplex N°8, Kérastase), une huile capillaire (Moroccanoil, Ouai), une brosse Tangle Teezer ou Mason Pearson. Évitez les produits coiffants techniques (mousse, gel) sans connaître ses cheveux.",
                ],
            },
        ],
        faq: [
            {
                q: "Comment savoir son type de peau ?",
                a: "Sèche, mixte, grasse, sensible : observez ses produits actuels, regardez les étiquettes. À défaut, partez sur des marques larges et universelles (Caudalie, Nuxe) qui conviennent à la majorité.",
            },
            {
                q: "Faut-il offrir bio ou conventionnel ?",
                a: "Si elle achète bio (vous le verrez dans sa salle de bain), restez bio (Weleda, Sanoflore, Patyka, Avril). Sinon, conventionnel de qualité passe partout. Le pire serait d'offrir bio à quelqu'un qui aime les textures luxe Lancôme/Dior.",
            },
        ],
    },
    {
        slug: "cadeau-tech-utile",
        title: "Cadeau tech utile : des idées qui servent vraiment",
        metaTitle: "Cadeau tech utile : des idées qui servent vraiment",
        metaDescription: "Des idées cadeaux tech utiles par budget : audio, charge, télétravail et maison connectée, avec les compatibilités à vérifier avant d'acheter.",
        intro: "Un cadeau tech utile doit résoudre un besoin quotidien et fonctionner avec les appareils que la personne possède déjà. Voici des idées classées par usage et par budget : audio, recharge, télétravail, sport et maison connectée, avec les vérifications à faire avant d'acheter.",
        publishedAt: "2026-08-29",
        readingMinutes: 6,
        sections: [
            {
                heading: "Audio : casque, écouteurs, enceintes",
                paragraphs: [
                    "Casque à réduction de bruit (Sony WH-1000XM5 = référence, Bose QuietComfort, AirPods Max). Écouteurs sans fil (AirPods Pro, Bose QuietComfort Earbuds, Sony WF-1000XM5). Enceinte Bluetooth portable (JBL Charge, Bose SoundLink). C'est probablement la catégorie tech la plus utilisée au quotidien.",
                ],
            },
            {
                heading: "Charge : stations multi-appareils",
                paragraphs: [
                    "Une station de charge sans fil multi-appareils (téléphone + montre + écouteurs en simultané) résout un problème quotidien que personne ne s'occupe d'acheter pour soi. Anker, Belkin, OnePlus font des modèles de qualité entre 40 et 90 €.",
                ],
            },
            {
                heading: "Montre connectée : par profil",
                paragraphs: [
                    "Pour Apple : Apple Watch (SE pour budget contenu, Series pour standard). Pour Android : Samsung Galaxy Watch. Pour sportif intensif : Garmin Forerunner ou Fenix. Pour santé/sommeil : Whoop ou Oura Ring. Vérifiez la compatibilité système avant d'acheter.",
                ],
            },
            {
                heading: "Bureau / télétravail",
                paragraphs: [
                    "Hub USB-C multi-ports, support d'ordinateur ergonomique, lampe de bureau à intensité réglable, repose-pied, clavier mécanique compact (Keychron, Logitech MX Keys), souris ergonomique. Ces objets améliorent vraiment le quotidien télétravail.",
                ],
            },
            {
                heading: "Maison connectée : prudence",
                paragraphs: [
                    "Ampoules connectées (Philips Hue d'entrée de gamme), enceinte Echo/Google Nest, caméra Tapo ou Eufy. Attention : la maison connectée nécessite une configuration et un écosystème. Ne l'offrez que si vous savez que la personne s'en servira.",
                ],
            },
        ],
        faq: [
            {
                q: "Comment savoir si la personne a déjà un produit similaire ?",
                a: "Question difficile à poser directement. Astuce : observez son sac, ses écouteurs actuels, son téléphone. Ou demandez à un proche. À défaut : carte cadeau Apple/Amazon, qui lui permet de choisir.",
            },
            {
                q: "Faut-il offrir le tout dernier modèle ?",
                a: "Pas forcément. Un modèle de génération précédente peut suffire : comparez ses fonctionnalités, son prix et la durée de support annoncée. La référence absolue n'est pas toujours la dernière sortie.",
            },
        ],
    },
    {
        slug: "cadeau-livre-par-profil",
        title: "Quel livre offrir : des idées par profil de lecteur",
        metaTitle: "Quel livre offrir : des idées par profil de lecteur | Kado-Box",
        metaDescription: "Idées de livres à offrir par profil de lecteur : roman, polar, essai, BD, beau livre. des idées qui touchent vraiment, du best-seller au cadeau précieux.",
        intro: "Le livre, c'est le cadeau qui dit « j'ai pensé à toi précisément ». Encore faut-il viser juste : voici des idées triées par profil de lecteur, du fan de polar au curieux d'essais en passant par l'amateur de beaux livres.",
        publishedAt: "2026-05-20",
        readingMinutes: 7,
        sections: [
            {
                heading: "Le lecteur de romans contemporains",
                paragraphs: [
                    "Pour qui aime les grands récits actuels : « Veiller sur elle » de Jean-Baptiste Andrea (Goncourt 2023), « Le mage du Kremlin » de Giuliano da Empoli, « Le bal des folles » de Victoria Mas, ou tout Sorj Chalandon. Le Prix Goncourt de l'année est presque toujours un bon pari.",
                ],
            },
            {
                heading: "Le passionné de polars / thrillers",
                paragraphs: [
                    "Pierre Lemaitre (« Au revoir là-haut »), Mickaël Mention pour le noir français, Jean-Christophe Grangé pour le thriller à grande échelle, Olivier Norek (ex-flic et romancier), ou les classiques anglo-saxons : Donna Leon, Henning Mankell, Andrea Camilleri.",
                ],
            },
            {
                heading: "Le curieux d'essais et de sciences humaines",
                paragraphs: [
                    "« Sapiens » de Yuval Noah Harari pour qui ne l'a pas lu, les ouvrages de Cynthia Fleury (« Ci-gît l'amer »), Hartmut Rosa pour la sociologie de l'accélération, ou les essais courts (« Hors-Sol ») pour découvrir.",
                ],
            },
            {
                heading: "L'amateur de bande dessinée",
                paragraphs: [
                    "Au-delà des classiques (Astérix, Lucky Luke, Tintin), pensez aux séries qui marquent : Lastman, Blacksad, Le Tour de Gaule (Bastien Vivès), L'Arabe du futur, Persepolis. Pour les BD jeunesse : Aldobrando, Mortelle Adèle, Géronimo Stilton selon l'âge.",
                ],
            },
            {
                heading: "Le passionné de beaux livres (cuisine, art, photo)",
                paragraphs: [
                    "Beaux livres de cuisine : Yotam Ottolenghi, Anissa Helou, Olia Hercules, ou les livres Marabout / Phaidon de référence. Photo : les monographies Taschen, les portraits d'auteurs (Sebastião Salgado, Annie Leibovitz). Art : les catalogues d'expo récents, les éditions Phaidon ou Hazan.",
                ],
            },
            {
                heading: "Petits budgets : la collection « poche »",
                paragraphs: [
                    "Un Folio, Livre de Poche ou J'ai Lu d'un grand classique remis au goût du jour. Un Tracts Gallimard (essai très court, 4-5 €) sur un sujet qui colle à ses centres d'intérêt. Une carte cadeau Fnac de 30 € le laisse choisir.",
                ],
            },
        ],
        faq: [
            {
                q: "Comment savoir ce qu'il/elle a déjà lu ?",
                a: "Regardez sa bibliothèque, demandez à un proche, ou fonctionnez par valeur sûre : la rentrée littéraire ou le Prix Goncourt récent ont peu de chance d'être déjà chez la personne. À défaut, une carte cadeau Fnac/librairie.",
            },
            {
                q: "Faut-il dédicacer le livre ?",
                a: "Oui mais avec discrétion : votre prénom + la date sur la page de garde, éventuellement une phrase courte sincère. Pas une longue dédicace qui s'imposerait à chaque future relecture.",
            },
        ],
    },
    {
        slug: "cadeau-noel-femme",
        title: "Cadeau de Noël pour une femme : des idées qui font mouche",
        metaTitle: "Cadeau de Noël femme : des idées qui plaisent | Kado-Box",
        metaDescription: "Qu’offrir à une femme à Noël ? Notre sélection d'idées cadeaux par budget et par personnalité, du petit prix au cadeau d'exception.",
        intro: "Trouver le cadeau de Noël parfait pour une femme — sa compagne, sa mère, sa sœur, une amie — peut vite tourner au casse-tête. Pour vous épargner les heures de recherche, on a réuni les idées qui plaisent vraiment, classées par budget et par profil. Vérifiez le prix, la disponibilité et la livraison pour votre adresse chez le marchand.",
        publishedAt: "2026-06-10",
        readingMinutes: 6,
        occasionSlug: "noel",
        recipientSlug: "femme",
        sections: [
            {
                heading: "La valeur sûre : un coffret beauté ou un parfum",
                paragraphs: [
                    "Un coffret peut plaire si son contenu correspond à ses habitudes. Un coffret soin, maquillage ou un parfum qu'elle aime déjà combine plusieurs produits dans une présentation soignée qui fait son effet au pied du sapin.",
                    "L'astuce qui ne trompe pas : regardez ce qu'elle utilise déjà dans sa salle de bain et restez dans la même gamme ou la même marque. On offre rarement le bon parfum « au hasard » — mais on ne se trompe jamais en complétant ce qu'elle aime.",
                ],
            },
            {
                heading: "Pour la touche émotion : un bijou délicat",
                paragraphs: [
                    "Un bracelet fin, un collier discret ou une paire de boucles d'oreilles restent des cadeaux qui marquent. Inutile de viser le diamant : un bijou en argent 925 ou plaqué or, choisi avec goût, a bien plus de valeur sentimentale que de prix.",
                    "Privilégiez les pièces sobres qu'elle pourra porter au quotidien plutôt qu'une pièce voyante réservée aux grandes occasions. Et gardez le ticket : pour les bijoux, mieux vaut prévoir l'échange de taille.",
                ],
            },
            {
                heading: "Petits budgets (moins de 25 €) : la bougie ou le thé d'exception",
                paragraphs: [
                    "À petit prix, une belle bougie parfumée en cire végétale (soja ou colza) reste imbattable. Choisissez un parfum doux et consensuel — vanille, fleur d'oranger, bois de santal — plutôt qu'une senteur trop marquée.",
                    "Autre piste : un coffret de thés rares ou une sélection d'infusions. C'est un cadeau qui se déguste dans le temps, parfait pour les longues soirées d'hiver.",
                ],
            },
            {
                heading: "Pour la cocooning : confort et bien-être",
                paragraphs: [
                    "Plaid en maille épaisse, chaussons douillets, coffret de soins relaxants ou diffuseur d'huiles essentielles : tout ce qui évoque le réconfort fonctionne particulièrement bien à Noël.",
                    "Ce type de cadeau dit « prends soin de toi » sans en faire trop — un message qui touche, surtout après une année chargée.",
                ],
            },
            {
                heading: "Pour marquer le coup (plus de 100 €)",
                paragraphs: [
                    "Si vous voulez frapper fort : une montre élégante, un sac en cuir, un bijou de marque ou un appareil tech qu'elle convoite depuis longtemps. Le secret d'un gros cadeau réussi, c'est qu'il réponde à un désir qu'elle a déjà exprimé — pas à ce que vous imaginez qu'elle aimerait.",
                ],
            },
        ],
        faq: [
            {
                q: "Quel budget prévoir pour un cadeau de Noël femme ?",
                a: "Tout dépend du lien : 15 à 30 € pour une collègue ou une amie, 40 à 80 € pour une sœur ou une mère, et au-delà de 100 € pour une compagne si vous le souhaitez. L'attention compte plus que le montant.",
            },
            {
                q: "Comment éviter de me tromper ?",
                a: "Restez dans ce qu'elle aime déjà (sa marque de parfum, son style de bijou) plutôt que de tenter une surprise risquée, et gardez toujours le ticket de caisse pour permettre un échange discret.",
            },
        ],
    },
    {
        "slug": "cadeau-noel-homme",
        "title": "Cadeau de Noël homme 2026 : idées par budget",
        "metaTitle": "Cadeau Noël homme 2026 : idées par budget | Kado-Box",
        "metaDescription": "Quel cadeau offrir à un homme à Noël 2026 ? Idées à moins de 25 €, de 25 à 50 €, de 50 à 100 € et au-delà, avec les vérifications avant achat.",
        "intro": "Pour choisir un cadeau de Noël, partez d’une habitude précise : lire dans le train, cuisiner le week-end, jouer entre amis ou bricoler. Ce guide propose des pistes par budget et par envie, avec les points à vérifier avant de commander. Les budgets sont des enveloppes de recherche, pas des prix garantis.",
        "publishedAt": "2026-06-10",
        "updatedAt": "2026-11-06",
        "readingMinutes": 7,
        "occasionSlug": "noel",
        "recipientSlug": "homme",
        "sections": [
            {
                "heading": "Commencer par trois indices avant de choisir",
                "paragraphs": [
                    "Notez ce qu’il utilise déjà, ce dont il se plaint et ce qu’il aimerait essayer. Une batterie qui se vide en déplacement peut orienter vers un accessoire de charge ; un livre toujours dans son sac vers une idée de lecture. Vérifiez discrètement qu’il ne possède pas déjà l’objet.",
                    "Demandez-vous ensuite s’il préfère une surprise, un modèle précis ou un moment ensemble. Pour une passion technique, une référence demandée ou un achat choisi à deux évite d’offrir un accessoire inutilisable."
                ]
            },
            {
                "heading": "Moins de 25 € : une petite attention bien ciblée",
                "paragraphs": [
                    "Pour un lecteur, cherchez un poche d’un auteur qu’il aime en vérifiant les titres déjà lus. Pour un amateur de café, choisissez une petite sélection adaptée à sa cafetière : grains s’il a un moulin, mouture adaptée sinon. Pour quelqu’un qui écrit, un carnet dans un format qu’il emportera est plus utile qu’un bel objet trop encombrant.",
                    "Un jeu de cartes peut aussi convenir aux soirées entre amis. Avant d’acheter, contrôlez la langue, le nombre de joueurs, l’âge conseillé et la durée d’une partie. Ce budget demande de comparer les références ; il ne garantit pas le prix d’un produit de notre sélection."
                ]
            },
            {
                "heading": "De 25 à 50 € : privilégier un loisir qu’il pratique déjà",
                "paragraphs": [
                    "Explorez un puzzle avec un thème qu’il aime, une cafetière à piston s’il apprécie cette préparation, une trousse de toilette pour ses déplacements ou un accessoire de cuisine qu’il a repéré. Pour un puzzle, pensez à la place disponible pour laisser la construction en cours.",
                    "Un petit set de construction peut plaire à un adulte qui aime assembler et exposer ses créations. Le thème compte davantage que le genre du destinataire : botanique, architecture ou véhicule, choisissez selon ses goûts. Vérifiez dimensions, référence exacte et prix actuel avant de retenir une boîte."
                ]
            },
            {
                "heading": "De 50 à 100 € : vérifier le modèle avant de monter en gamme",
                "paragraphs": [
                    "Pour un amateur de musique, comparez les casques ou enceintes selon son usage : transport, bureau ou pièce à vivre. Confort, encombrement et connexions comptent autant que la fiche technique. Vérifiez les appareils auxquels il veut les relier et ce qui est fourni dans la boîte.",
                    "Pour un cuisinier, un moulin manuel ou un ustensile durable peut être pertinent s’il en a exprimé l’envie. Pour une montre ou un portefeuille, observez plutôt son style actuel, le format et les dimensions ; ne choisissez pas uniquement sur une photo promotionnelle."
                ]
            },
            {
                "heading": "Plus de 100 € : un achat à valider avec lui",
                "paragraphs": [
                    "Une liseuse, un casque plus élaboré ou une expérience à deux mérite souvent de demander une préférence avant de commander. Une liseuse convient surtout à quelqu’un qui veut lire sur écran : vérifiez sa bibliothèque numérique, les formats pris en charge, le modèle exact et les options de la version vendue.",
                    "Pour un atelier ou une sortie, assurez-vous qu’il peut se déplacer et réserver aux dates proposées. Vérifiez ce qui est inclus, la validité et les conditions de modification. Offrir ensemble peut financer un choix précis sans multiplier les objets."
                ]
            },
            {
                "heading": "Adapter le cadeau à votre relation",
                "paragraphs": [
                    "Pour un conjoint, partez d’une envie évoquée dans l’année et ajoutez un mot personnel. Pour un père ou un frère, une activité partagée peut compléter un petit objet lié à ses habitudes. Pour un collègue, gardez une attention simple, compatible avec le budget convenu et sans message trop personnel.",
                    "L’âge seul ne permet pas de bien choisir. Un joueur de 60 ans et un lecteur de 25 ans n’attendent pas les mêmes cadeaux : les loisirs, l’espace disponible et les habitudes sont de meilleurs repères."
                ]
            },
            {
                "heading": "Avant Noël : livraison, retours et coûts à anticiper",
                "paragraphs": [
                    "Avant de payer, relisez la date de livraison pour votre adresse, le vendeur réel, les frais de port et les conditions de retour. Les délais et les politiques peuvent varier selon l’offre ; ne supposez pas qu’une livraison avant Noël ou une période de retour prolongée est automatique.",
                    "Pour un cadeau personnalisé, vérifiez l’orthographe et le délai de fabrication avant validation. Pour un appareil, pensez aux accessoires nécessaires et aux éventuels abonnements. Si le colis risque d’arriver trop tard, une invitation écrite à une sortie ou un cadeau choisi en magasin peut éviter une commande précipitée."
                ]
            }
        ],
        "faq": [
            {
                "q": "Quel cadeau de Noël choisir pour un homme dont on connaît mal les goûts ?",
                "a": "Choisissez une attention facile à utiliser : un assortiment gourmand après vérification de ses préférences alimentaires, un jeu pour un groupe qu’il fréquente ou un bon dans une boutique qu’il apprécie. Évitez parfum, vêtements ajustés et matériel technique sans indice précis."
            },
            {
                "q": "Que peut-on offrir à un homme avec moins de 25 € ?",
                "a": "Un livre de poche lié à sa passion, du café dans la bonne mouture, un petit jeu ou un carnet sont des pistes à comparer dans cette enveloppe. Ajoutez un mot qui explique votre choix et comptez les frais de livraison dans le budget."
            },
            {
                "q": "Qu’offrir à un homme qui a déjà tout ?",
                "a": "Un consommable qu’il aime ou un moment partagé limite les doublons : café, chocolat, atelier, sortie ou repas préparé ensemble. Pour une expérience, vérifiez le lieu, les dates, la durée de validité et les éventuels suppléments."
            },
            {
                "q": "Faut-il attendre une promotion pour acheter le cadeau ?",
                "a": "Fixez votre plafond avant de comparer et regardez le coût total livré. Une remise ne rend pas utile un produit mal choisi. Vérifiez aussi la date de livraison annoncée pour votre adresse et la période de retour applicable au vendeur."
            }
        ]
    },
    {
        slug: "cadeau-meilleure-amie",
        title: "Cadeau pour sa meilleure amie : des idées qui touchent",
        metaTitle: "Cadeau meilleure amie : des idées qui touchent | Kado-Box",
        metaDescription: "Idées cadeaux pour votre meilleure amie : bijou, beauté, cocooning, cadeau personnalisé. Notre sélection pour lui montrer qu'elle compte.",
        intro: "Pour sa meilleure amie, on veut un cadeau qui dit « je te connais par cœur » — pas le énième bon d'achat impersonnel. Voici nos idées préférées, du clin d'œil complice au cadeau qui marque, selon votre budget et sa personnalité.",
        publishedAt: "2026-06-11",
        readingMinutes: 5,
        recipientSlug: "femme",
        sections: [
            {
                heading: "Le cadeau complice : personnalisé ou plein de sens",
                paragraphs: [
                    "Rien ne touche plus une amie qu'un cadeau qui rappelle votre histoire commune : un bijou gravé, un objet personnalisé, un album de vos souvenirs. La valeur sentimentale prime largement sur le prix.",
                    "Si vous manquez d'idées personnalisées, un bijou délicat reste une valeur sûre : il se porte au quotidien et lui rappellera votre amitié à chaque fois.",
                ],
            },
            {
                heading: "Pour la cocooning : bien-être et détente",
                paragraphs: [
                    "Coffret de soins, bougie parfumée, plaid douillet, thé d'exception : tout ce qui évoque le réconfort fait mouche. C'est le cadeau « prends du temps pour toi » qui touche toujours, surtout pour une amie qui en fait beaucoup pour les autres.",
                ],
            },
            {
                heading: "Pour la coquette : beauté et parfum",
                paragraphs: [
                    "Vous connaissez ses goûts mieux que personne : un coffret maquillage de sa marque préférée, un soin qu'elle adore mais ne s'offre jamais, ou son parfum signature. L'avantage d'être proche, c'est de viser juste.",
                ],
            },
            {
                heading: "Petits budgets : l'attention qui compte",
                paragraphs: [
                    "Une jolie bougie, un mug original, un carnet pour ses listes et ses idées, ou un livre qui lui ressemble : à moins de 20 €, on peut faire un cadeau qui a du cœur. Ajoutez un petit mot manuscrit, c'est ce qu'elle gardera.",
                ],
            },
        ],
        faq: [
            {
                q: "Cadeau personnalisé ou cadeau « utile » ?",
                a: "Pour une meilleure amie, le personnalisé l'emporte presque toujours : c'est la preuve de l'attention. Mais un cadeau utile qu'elle adore (sa marque de soin, son parfum) fonctionne aussi très bien si vous connaissez ses goûts.",
            },
            {
                q: "Combien dépenser pour sa meilleure amie ?",
                a: "Entre 20 et 50 € convient dans la plupart des cas. Au-delà, le geste peut mettre mal à l'aise si elle ne peut pas rendre la pareille : misez plutôt sur l'originalité que sur le montant.",
            },
        ],
    },
    {
        slug: "cadeau-anniversaire-femme-40-ans",
        title: "Cadeau d'anniversaire 40 ans femme : des idées d'exception",
        metaTitle: "Cadeau 40 ans femme : des idées d'exception | Kado-Box",
        metaDescription: "Les 40 ans d'une femme, ça se fête. Nos idées cadeaux pour marquer le coup : bijou, beauté, expérience, cadeau d'exception.",
        intro: "Les 40 ans, c'est un cap qui se célèbre comme il se doit. Pour cette femme — votre compagne, sœur, mère ou amie — il faut un cadeau à la hauteur de l'occasion. Voici nos idées pour marquer durablement cet anniversaire, du cadeau symbolique à la belle pièce.",
        publishedAt: "2026-06-11",
        readingMinutes: 5,
        recipientSlug: "femme",
        sections: [
            {
                heading: "Le cadeau qui marque : un beau bijou",
                paragraphs: [
                    "Un anniversaire rond appelle un cadeau qui dure. Un bijou — bracelet, collier, bague — traverse les années et se charge de souvenir. C'est l'occasion idéale pour offrir une pièce un peu plus belle que d'habitude.",
                    "Si le budget le permet, une montre élégante coche les mêmes cases : objet précieux, intemporel, porté au quotidien.",
                ],
            },
            {
                heading: "L'expérience plutôt que l'objet",
                paragraphs: [
                    "À 40 ans, beaucoup de femmes ont déjà l'essentiel. Un coffret expérience — soin en institut, week-end, dégustation, activité qu'elle rêve d'essayer — crée un souvenir plutôt qu'un objet de plus. C'est souvent le cadeau dont on se souvient le plus longtemps.",
                ],
            },
            {
                heading: "Beauté et bien-être premium",
                paragraphs: [
                    "Un coffret de soins haut de gamme, un parfum d'exception ou un rituel beauté complet : on monte en gamme par rapport au cadeau habituel. Restez dans ses goûts connus pour ne pas vous tromper sur un produit aussi personnel.",
                ],
            },
            {
                heading: "La touche personnalisée et émotion",
                paragraphs: [
                    "Un bijou gravé d'une date, un objet personnalisé, un album retraçant 40 ans de souvenirs : l'émotion fait toute la différence sur un anniversaire rond. À combiner avec un cadeau plus « matériel » pour un effet complet.",
                ],
            },
        ],
        faq: [
            {
                q: "Faut-il un gros cadeau pour les 40 ans ?",
                a: "Pas forcément un cadeau cher, mais un cadeau qui marque. Un bijou symbolique, une expérience mémorable ou un cadeau très personnel valent mieux qu'un objet onéreux mais sans signification particulière.",
            },
            {
                q: "Quelle idée pour une femme « qui a tout » ?",
                a: "Misez sur l'expérience (week-end, soin, activité) ou sur le personnalisé : ce sont les seuls cadeaux qui échappent au doublon et créent un vrai souvenir.",
            },
        ],
    },
    {
        slug: "cadeau-anniversaire-homme-50-ans",
        title: "Cadeau d'anniversaire 50 ans homme : des idées marquantes",
        metaTitle: "Cadeau 50 ans homme : des idées qui marquent | Kado-Box",
        metaDescription: "Un homme fête ses 50 ans ? Nos idées cadeaux pour célébrer ce demi-siècle : montre, tech, gastronomie, expérience et cadeaux d'exception.",
        intro: "Cinquante ans, c'est un anniversaire qu'on ne fête qu'une fois — autant viser juste. Pour cet homme qui compte, on a réuni des idées qui marquent le coup sans tomber dans le cliché de la « crise de la cinquantaine ». À chaque budget, son cadeau mémorable.",
        publishedAt: "2026-06-12",
        readingMinutes: 5,
        recipientSlug: "homme",
        sections: [
            {
                heading: "L'intemporel : une belle montre",
                paragraphs: [
                    "Pour un cap aussi symbolique, la montre reste le cadeau de référence. Elle accompagne au quotidien, se transmet, et marque le passage du temps avec élégance. Choisissez un modèle sobre qui colle à son style plutôt qu'une pièce tape-à-l'œil.",
                ],
            },
            {
                heading: "La gastronomie haut de gamme",
                paragraphs: [
                    "Coffret de spécialités fines, sélection de cafés rares, accessoires de cuisine pour le gastronome : à 50 ans, on apprécie le bon plus que le clinquant. Un beau coffret gourmand est une valeur sûre, surtout pour un homme difficile à surprendre.",
                ],
            },
            {
                heading: "La tech qu'il n'oserait pas s'offrir",
                paragraphs: [
                    "Casque audio premium, liseuse, enceinte de qualité, accessoire connecté : la tech fonctionne bien si vous visez un objet qu'il convoite sans se l'autoriser. L'effet « je n'aurais jamais osé l'acheter » fait toute la valeur du cadeau.",
                ],
            },
            {
                heading: "L'expérience pour créer un souvenir",
                paragraphs: [
                    "Plutôt qu'un objet de plus, offrez-lui un moment : une activité qui le sort de son quotidien, un week-end, une dégustation. À cet âge, les souvenirs valent souvent plus que les objets — surtout pour un homme qui a déjà l'essentiel.",
                ],
            },
        ],
        faq: [
            {
                q: "Comment éviter le cadeau « cliché des 50 ans » ?",
                a: "Fuyez tout ce qui blague sur l'âge ou la vieillesse. Misez sur un cadeau valorisant — belle montre, expérience, objet lié à sa passion — qui célèbre l'homme plutôt que de souligner les années.",
            },
            {
                q: "Quel budget pour les 50 ans ?",
                a: "Pour un anniversaire rond, on monte généralement en gamme : 80 à 150 € pour un proche, davantage si plusieurs personnes participent à un cadeau commun comme une montre ou une expérience.",
            },
        ],
    },
    {
        slug: "cadeau-collegue-depart",
        title: "Cadeau de départ d'un collègue : des idées qui font plaisir",
        metaTitle: "Cadeau départ collègue : des idées sûres | Kado-Box",
        metaDescription: "Pot de départ, retraite, mutation : nos idées cadeaux pour un collègue, faciles à offrir en groupe et qui font toujours plaisir.",
        intro: "Départ à la retraite, changement de poste, fin de contrat : le cadeau de départ d'un collègue est un grand classique de la vie de bureau. L'enjeu : trouver une idée qui plaît sans être trop personnelle, facile à financer en groupe. Voici nos valeurs sûres.",
        publishedAt: "2026-06-12",
        readingMinutes: 5,
        recipientSlug: "femme",
        sections: [
            {
                heading: "La valeur sûre : un coffret gourmand",
                paragraphs: [
                    "Coffret de chocolats, sélection de cafés ou thés, panier d'épicerie fine : le cadeau gourmand est parfait pour un collègue dont on connaît mal les goûts personnels. Il se partage, se savoure, et ne risque pas de tomber à côté.",
                    "Avantage pratique : c'est facile à financer à plusieurs et à présenter joliment lors du pot de départ.",
                ],
            },
            {
                heading: "Pour un départ à la retraite : le cadeau « temps libre »",
                paragraphs: [
                    "C'est le moment d'offrir ce qui accompagnera ses nouveaux loisirs : matériel de jardinage, accessoire de cuisine, beau livre, équipement pour son futur hobby. Le cadeau qui dit « profite enfin » a toujours du succès.",
                    "Une expérience (week-end, activité, dégustation) marque aussi joliment cette nouvelle étape de vie.",
                ],
            },
            {
                heading: "Le cadeau collectif qui marque",
                paragraphs: [
                    "Quand toute l'équipe participe, on peut viser plus haut : une belle montre, un bagage de qualité, un objet déco ou tech. Désignez une personne pour centraliser la cagnotte et choisir, afin d'éviter le cadeau « comité » sans cohérence.",
                ],
            },
            {
                heading: "À éviter pour un collègue",
                paragraphs: [
                    "Restez sur du neutre : pas de parfum (trop personnel), pas de vêtement (question de taille et de goût), pas d'humour qui pourrait mal passer. Un cadeau consensuel et soigné vaut mieux qu'une idée originale risquée dans un cadre professionnel.",
                ],
            },
        ],
        faq: [
            {
                q: "Combien donner pour un cadeau de départ collectif ?",
                a: "En général 5 à 15 € par personne selon la proximité et la taille de l'équipe. L'organisateur fixe une fourchette pour que chacun participe à l'aise, sans pression.",
            },
            {
                q: "Faut-il une carte avec le cadeau ?",
                a: "Oui, c'est même souvent ce qui touche le plus : une carte signée par toute l'équipe, avec quelques mots de chacun, accompagne idéalement le cadeau et devient un souvenir à part entière.",
            },
        ],
    },
    {
        slug: "cadeau-femme-qui-a-tout",
        title: "Quoi offrir à une femme qui a déjà tout : des idées malignes",
        metaTitle: "Cadeau femme qui a tout : des idées malignes | Kado-Box",
        metaDescription: "Elle a déjà tout ? Nos idées cadeaux pour surprendre une femme difficile : expérience, personnalisé, consommable premium, plaisir rare.",
        intro: "Il y a les cadeaux faciles, et il y a la femme « qui a déjà tout ». Pas de panique : quand l'objet ne suffit plus, on change d'angle. Voici nos idées pour surprendre celle qui semble n'avoir besoin de rien — l'émotion, l'expérience et le plaisir rare prennent le relais.",
        publishedAt: "2026-06-13",
        readingMinutes: 5,
        recipientSlug: "femme",
        sections: [
            {
                heading: "Misez sur l'expérience, pas l'objet",
                paragraphs: [
                    "Quand on a déjà tout, ce qui manque, c'est du temps et des moments. Un soin en institut, un atelier, une dégustation, un week-end : l'expérience crée un souvenir au lieu d'ajouter un objet à une étagère déjà pleine.",
                ],
            },
            {
                heading: "Le consommable premium qu'elle ne s'offre jamais",
                paragraphs: [
                    "Une femme qui a tout possède l'essentiel, mais s'offre rarement le superflu de qualité : un thé rare, un soin haut de gamme, une bougie de créateur, un chocolat d'exception. Ces petits luxes qu'on n'achète pas pour soi font des cadeaux parfaits.",
                ],
            },
            {
                heading: "Le personnalisé : impossible à avoir en double",
                paragraphs: [
                    "Un bijou gravé, un objet à son prénom, un cadeau qui rappelle un souvenir commun : par définition, le personnalisé est unique. C'est l'arme imparable contre le « elle l'a déjà ».",
                ],
            },
            {
                heading: "Surprenez avec un domaine inexploré",
                paragraphs: [
                    "Et si vous l'emmeniez vers quelque chose qu'elle n'a jamais essayé ? Un loisir créatif, un accessoire pour une activité qu'elle évoque sans jamais franchir le pas. Vous offrez une porte d'entrée vers une nouvelle passion — le plus beau des cadeaux.",
                ],
            },
        ],
        faq: [
            {
                q: "Quel est le cadeau le plus sûr pour quelqu'un de difficile ?",
                a: "L'expérience et le consommable premium. Impossible de faire doublon avec un week-end ou un thé rare, contrairement à un objet du quotidien qu'elle possède probablement déjà.",
            },
            {
                q: "Comment trouver une idée si elle ne demande rien ?",
                a: "Écoutez ses « j'aimerais bien un jour… » lâchés en passant, observez ses petits plaisirs, ou demandez discrètement à un proche. Le bon cadeau est souvent un désir qu'elle a exprimé sans y prêter attention.",
            },
        ],
    },
    {
        slug: "cadeau-homme-qui-a-tout",
        title: "Quoi offrir à un homme qui a déjà tout : des idées futées",
        metaTitle: "Cadeau homme qui a tout : des idées futées | Kado-Box",
        metaDescription: "Impossible à surprendre ? Nos idées cadeaux pour un homme qui a déjà tout : expérience, gastronomie premium, gadget malin, personnalisé.",
        intro: "Le casse-tête classique : un homme qui s'achète tout ce qu'il veut, quand il le veut. Pour le surprendre, on abandonne l'objet « utile » au profit du plaisir, de l'expérience et du détail malin. Voici nos meilleures idées pour celui qui « n'a besoin de rien ».",
        publishedAt: "2026-06-13",
        readingMinutes: 5,
        recipientSlug: "homme",
        sections: [
            {
                heading: "L'expérience qui sort du quotidien",
                paragraphs: [
                    "Pilotage, dégustation, activité sportive ou sensation forte : un homme qui a tout n'a souvent pas pris le temps de vivre certaines expériences. Offrez-lui le moment plutôt que l'objet, c'est ce dont il se souviendra.",
                ],
            },
            {
                heading: "La gastronomie d'exception",
                paragraphs: [
                    "Café rare, coffret de spécialités fines, accessoire pour le cuisinier amateur : le bon goût se savoure même quand on a déjà tout. C'est le consommable haut de gamme qu'on ne s'offre pas soi-même qui fait mouche.",
                ],
            },
            {
                heading: "Le gadget malin qu'il n'a pas vu venir",
                paragraphs: [
                    "Même un homme suréquipé peut être surpris par un objet astucieux : un accessoire connecté bien pensé, un outil ingénieux pour son hobby, un gadget qui résout un petit tracas du quotidien. La surprise vaut autant que l'objet.",
                ],
            },
            {
                heading: "Le personnalisé : la carte de l'émotion",
                paragraphs: [
                    "Un objet gravé, un cadeau qui rappelle un souvenir partagé, une pièce unique à son image : impossible d'avoir ça en double. Pour un homme qui a tout, c'est souvent le geste le plus touchant et le plus inattendu.",
                ],
            },
        ],
        faq: [
            {
                q: "Quelle idée quand il s'achète tout lui-même ?",
                a: "Visez ce qu'il ne s'offre jamais : une expérience marquante ou un consommable premium (café, gastronomie). Ce sont les cadeaux qui échappent au réflexe « je l'ai déjà » et créent la surprise.",
            },
            {
                q: "Un gadget, n'est-ce pas trop risqué ?",
                a: "Pas si vous restez dans l'un de ses centres d'intérêt. Un accessoire malin pour une passion qu'il pratique déjà a toutes les chances de plaire — c'est le gadget hors sujet qu'il faut éviter.",
            },
        ],
    },
    {
        slug: "cadeau-ado-fille-15-ans",
        title: "Cadeau pour une ado de 15 ans : des idées qui plaisent vraiment",
        metaTitle: "Cadeau ado fille 15 ans : des idées sûres | Kado-Box",
        metaDescription: "Qu’offrir à une adolescente de 15 ans ? Tech, beauté, déco, accessoires tendance : des pistes à choisir avec elle selon ses envies et votre budget.",
        intro: "Offrir à une ado de 15 ans, c'est marcher sur un fil : ni trop « bébé », ni à côté des tendances du moment. Bonne nouvelle, certaines valeurs sûres font toujours mouche. Voici nos idées pour viser juste, classées par budget et par centre d'intérêt.",
        publishedAt: "2026-06-14",
        readingMinutes: 5,
        recipientSlug: "ado",
        sections: [
            {
                heading: "La tech : valeur sûre absolue",
                paragraphs: [
                    "Écouteurs, enceinte bluetooth, accessoires pour smartphone, liseuse pour les lectrices : la tech est presque toujours un succès à cet âge. Visez l'usage qu'elle en aura vraiment plutôt que le modèle le plus cher.",
                    "Renseignez-vous discrètement sur ce qu'elle possède déjà pour éviter le doublon et rester compatible avec son téléphone.",
                ],
            },
            {
                heading: "Beauté et soin : la découverte en douceur",
                paragraphs: [
                    "À 15 ans, l'univers beauté attire : coffret de soins doux, palette de maquillage festive, kit de cosmétiques pour débuter. Privilégiez des produits adaptés à une peau jeune et des marques qu'elle connaît via ses réseaux.",
                ],
            },
            {
                heading: "Déco et personnalisation de sa chambre",
                paragraphs: [
                    "La chambre, c'est son territoire. Guirlande lumineuse, coussin original, déco murale, objet à personnaliser : tout ce qui rend son espace plus « à elle » a beaucoup de succès à cet âge.",
                ],
            },
            {
                heading: "Petits budgets et carte cadeau",
                paragraphs: [
                    "Un accessoire tendance, un carnet créatif, un livre de sa saga préférée : on trouve de belles idées à moins de 20 €. Et en cas de doute total, la carte cadeau reste une option respectée par les ados — elle choisit, vous ne vous trompez pas.",
                ],
            },
        ],
        faq: [
            {
                q: "La carte cadeau, est-ce un cadeau « paresseux » ?",
                a: "Pas pour une ado : à cet âge, choisir soi-même fait partie du plaisir. Une carte cadeau accompagnée d'un petit présent symbolique est souvent la combinaison gagnante.",
            },
            {
                q: "Comment connaître ses goûts du moment ?",
                a: "Les tendances vont vite à 15 ans. Le plus simple : jeter un œil à ce qu'elle suit sur les réseaux, ou demander à un frère, une sœur ou une amie proche pour viser la bonne marque.",
            },
        ],
    },
    {
        slug: "cadeau-fiancailles",
        title: "Cadeau de fiançailles : des idées pour féliciter le couple",
        metaTitle: "Cadeau de fiançailles : des idées pour le couple | Kado-Box",
        metaDescription: "Des fiançailles à célébrer ? Nos idées cadeaux pour le couple : objet déco, expérience à deux, gastronomie, cadeau personnalisé.",
        intro: "Entre la demande et le mariage, les fiançailles méritent leur propre célébration — et donc leur cadeau. L'idée : féliciter le couple et marquer cette étape, sans empiéter sur la future liste de mariage. Voici nos suggestions pour faire plaisir aux deux.",
        publishedAt: "2026-06-14",
        readingMinutes: 5,
        recipientSlug: "couple",
        sections: [
            {
                heading: "L'expérience à deux : le cadeau qui crée un souvenir",
                paragraphs: [
                    "Un dîner, un week-end, une activité à partager : pour des fiancés, le plus beau cadeau est souvent un moment à vivre ensemble. Ça change de l'objet et ça colle parfaitement à l'esprit de cette étape qui célèbre leur couple.",
                ],
            },
            {
                heading: "Pour leur futur foyer",
                paragraphs: [
                    "Bel objet déco, accessoire de cuisine de qualité, machine à café : un cadeau pour leur intérieur accompagne leur projet de vie commune. Attention toutefois à ne pas anticiper la liste de mariage — visez l'objet plaisir plutôt que l'électroménager utilitaire.",
                ],
            },
            {
                heading: "Le gourmand à partager",
                paragraphs: [
                    "Coffret de spécialités fines, sélection de chocolats, panier gourmand à déguster en amoureux : c'est un cadeau consensuel, facile à offrir même quand on connaît mal leurs goûts déco, et qui se savoure à deux.",
                ],
            },
            {
                heading: "Le personnalisé pour l'émotion",
                paragraphs: [
                    "Objet gravé à leurs initiales et à la date des fiançailles, cadre photo, présent unique à leur image : la touche personnalisée transforme un joli cadeau en souvenir qu'ils garderont. Parfait pour des proches qui veulent marquer le coup.",
                ],
            },
        ],
        faq: [
            {
                q: "Faut-il offrir un cadeau pour des fiançailles ?",
                a: "Ce n'est pas obligatoire, mais c'est un geste apprécié, surtout pour les proches. Un cadeau plus modeste qu'au mariage suffit : l'idée est de féliciter le couple, pas de rivaliser avec la liste de mariage.",
            },
            {
                q: "Quel budget pour un cadeau de fiançailles ?",
                a: "Comptez généralement 30 à 60 € pour un proche, moins pour une simple connaissance. On garde une marge pour le cadeau de mariage, qui reste le moment fort des célébrations.",
            },
        ],
    },
];

const situations: Record<string, GuideSection> = {
    "cadeau-enfant-fabriquer-stylos": {
        heading: "Un atelier pour quatre enfants",
        paragraphs: ["Comptez les corps de stylos et les recharges avant de compter les décorations. Un coffret de six stylos pour quatre enfants permet à chacun de repartir avec une création. Pour éviter de répartir les deux restants au hasard, proposez de fabriquer ensemble deux cadeaux pour la classe."],
    },
    "offrir-la-femme-de-menage-se-marie": {
        heading: "Le doute entre deux éditions",
        paragraphs: ["Demandez une photo de la pile de livres, tranche visible. Si la personne lit aussi en numérique, vérifiez avec elle les titres déjà téléchargés. Pour garder la surprise, demandez-lui quel épisode lui manque plutôt que de citer le mariage dans votre message."],
    },
    "cadeau-roman-decouverte-litteraire": {
        heading: "Une librairie, deux romans et cinq minutes",
        paragraphs: ["Lisez les premières lignes à voix haute. Lequel des deux livres ressemble le plus à la façon dont votre proche raconte une histoire ? Pour quelqu’un qui lit par petites pauses, regardez aussi où se termine le premier chapitre. Une prose agréable peut compter davantage que le sujet annoncé."],
    },
    "cadeau-bandes-resistance-tissu": {
        heading: "Reproduire le format d’une boucle",
        paragraphs: ["Si votre proche aime sa bande actuelle, demandez sa largeur et sa longueur posée à plat, sans tension. Une boucle qui mesure 35 cm à plat fait environ 70 cm de tour. Vérifiez quelle mesure utilise le vendeur avant de comparer deux fiches."],
    },
    "cadeau-sport-compact-sac": {
        heading: "Le test de la poche de sac",
        paragraphs: ["Découpez un rectangle aux dimensions de la pochette du kit. Essayez de le glisser dans la poche prévue avec la gourde déjà en place. Si la fermeture force, privilégiez un seul accessoire demandé et une pochette lavable plutôt qu’un lot encombrant."],
    },
    "cadeau-accessoire-salle-poulie": {
        heading: "Ce que la salle fournit déjà",
        paragraphs: ["Posez une question précise à l’accueil avant l’achat. « Vos abonnés peuvent-ils apporter une sangle personnelle et quel système d’attache acceptez-vous ? » Si le prêt est déjà compris et que la personne en est satisfaite, gardez le budget pour un accessoire qu’elle attend."],
    },
    "cadeau-fitness-comparer-elastiques": {
        heading: "Trois ou cinq bandes pour le même prix ?",
        paragraphs: ["Sur un lot à 15 €, trois bandes réellement utilisées reviennent à 5 € chacune. Sur un lot de cinq au même prix dont seules deux conviennent, le coût par bande utile monte à 7,50 €. Demandez quels niveaux servent déjà et comparez les résistances annoncées pour un même allongement."],
    },
    "cadeau-ecran-gaming-bureau": {
        heading: "Simuler le pied de l’écran",
        paragraphs: ["Sur un bureau de 60 cm de profondeur, un pied avançant de 24 cm et un clavier de 18 cm laissent 18 cm pour les poignets et les câbles. Reproduisez les deux empreintes avec du papier puis ajoutez la souris. Cette simulation révèle les conflits que la diagonale de l’écran ne montre pas."],
    },
    "cadeau-ssd-interne-compatibilite": {
        heading: "Ajouter un disque ou remplacer le seul existant ?",
        paragraphs: ["Demandez le nombre d’emplacements libres, pas seulement la capacité actuelle. Si un ordinateur possède un seul emplacement occupé par 512 Go, le remplacement par 1 To apporte environ 488 Go supplémentaires en capacité commerciale. Prévoyez avec son propriétaire la sauvegarde et la migration avant toute intervention."],
    },
    "cadeau-carte-microsd-appareil": {
        heading: "Combien de séquences peut-on conserver ?",
        paragraphs: ["Prenez un exemple filmé avec l’appareil et les réglages habituels. Si cinq minutes occupent 2 Go, une heure demandera environ 24 Go. Gardez une marge pour les photos et les variations de débit. Vérifiez ensuite dans la notice la capacité acceptée et la classe d’écriture demandée."],
    },
    "cadeau-photos-sans-abonnement": {
        heading: "Préparer une clé que l’on peut ouvrir tout de suite",
        paragraphs: ["Créez un dossier « À regarder ensemble » avec dix photos numérotées puis rangez les autres par année. Essayez la clé sur le type d’appareil du destinataire, avec son accord. Si la télévision lit mal les fichiers, un tirage de la photo principale permet de profiter du cadeau le jour même."],
    },
    "cadeau-guitariste-debutant-accessoires": {
        heading: "La répétition a lieu dans un appartement",
        paragraphs: ["Demandez au guitariste de montrer la sortie casque de son matériel. Si elle manque, un casque seul ne résout pas la question du volume. Pour une pédale, ajoutez au budget les câbles et l’alimentation recommandée lorsque ces éléments sont absents du coffret."],
    },
    "cadeau-soiree-jeux-sans-telephone": {
        heading: "Un seul téléphone pour toute la table",
        paragraphs: ["Si le jeu utilise une application musicale, désignez la personne qui apportera son téléphone et essayez une manche avant l’arrivée des invités. En cas de réseau incertain, glissez aussi un paquet de cartes dans le sac. Pour une soirée vraiment déconnectée, choisissez directement une mécanique sur papier."],
    },
    "cadeau-travail-bureau-accessoires-utiles": {
        heading: "Un bureau partagé deux jours par semaine",
        paragraphs: ["Faites la liste de ce que la personne remet dans son sac le soir. Si elle transporte déjà une souris, un tapis souple qui se roule peut être plus utile qu’un second modèle. Pour un équipement qui reste sur place, vérifiez qu’elle dispose d’un casier personnel."],
    },
    "cadeau-coin-lecture": {
        heading: "Quand la table de chevet est minuscule",
        paragraphs: ["Posez un livre ouvert et un verre d’eau à l’endroit habituel. Si toute la surface est prise, mesurez l’épaisseur du rebord où une lampe à pince pourrait tenir. Si aucun support ne convient, offrez le prochain livre attendu avec un marque-page personnel."],
    },
    "cadeau-gamer-petit-bureau": {
        heading: "Une souris qui heurte le clavier",
        paragraphs: ["Tracez au crayon le contour du clavier et demandez au joueur de balayer le tapis comme en partie. Si la souris bute sur le pavé numérique, un tapis plus large ne résoudra rien. Avant de choisir un clavier compact, vérifiez que le pavé ne sert pas aussi à ses travaux quotidiens."],
    },
    "cadeau-collectionneur-cartes": {
        heading: "Dimensionner un classeur pour la série suivante",
        paragraphs: ["Pour 180 cartes et 36 nouvelles attendues, comptez 216 emplacements. À neuf cartes par face, il en faut 24. Vérifiez si le fabricant compte les feuilles ou les faces et mesurez une carte avec sa protection. Les doubles destinés aux échanges peuvent rester dans une boîte séparée."],
    },
    "cadeau-photo-souvenir": {
        heading: "Pourquoi une photo 10 × 15 ne remplit pas un A4",
        paragraphs: ["Un tirage 10 × 15 cm centré sur une feuille A4 laisse 5,5 cm de chaque côté et 7,35 cm en haut et en bas. Utilisez cette marge pour écrire le lieu et la date. Pour remplir tout le cadre, prévisualisez le recadrage avant de commander le tirage."],
    },
    "cadeau-terrasse-balcon": {
        heading: "Mesurer le balcon porte ouverte",
        paragraphs: ["Tracez l’ouverture de la porte et la place occupée par une chaise reculée. Une jardinière qui tient sur le plan peut empêcher de sortir. Pour une guirlande, suivez le trajet réel du câble avec une ficelle et vérifiez que le modèle convient à un usage extérieur."],
    },
    "cadeau-initiale-lumineuse": {
        heading: "Une initiale pour une chambre partagée",
        paragraphs: ["Si les deux enfants portent des prénoms commençant par la même lettre, demandez à chacun de choisir une couleur ou un motif. Vérifiez le côté où se trouve l’interrupteur. Une lettre destinée à une étagère haute devient vite pénible à allumer si le bouton se trouve au dos."],
    },
    "cadeau-linge-lit": {
        heading: "Le piège des deux oreillers",
        paragraphs: ["Deux taies carrées de 65 × 65 cm et deux taies rectangulaires de 50 × 70 cm peuvent accompagner la même taille de lit. Demandez une photo des étiquettes des oreillers et de la couette. Si seule la dimension du matelas est connue, attendez avant de commander une parure."],
    },
    "cadeau-corde-sauter": {
        heading: "Une corde pour deux utilisateurs",
        paragraphs: ["Si deux personnes comptent se la partager, regardez comment se règle la longueur. Un modèle à recouper ne permettra pas de récupérer la partie supprimée. Cherchez un réglage réversible et demandez si le surplus peut se ranger dans les poignées."],
    },
    "cadeau-roman-suspense": {
        heading: "Un indice de lecture sans dévoiler la fin",
        paragraphs: ["Demandez quel thriller votre proche a abandonné et pourquoi. « Trop de personnages » oriente vers un récit resserré. « Je voyais venir la fin » invite à chercher une narration à plusieurs points de vue. Sur la carte, indiquez ce qui a guidé le choix sans annoncer de retournement."],
    },
    "cadeau-deux-romans": {
        heading: "Un duo qui laisse le choix",
        paragraphs: ["Emballez les livres séparément. Écrivez sur le premier « Pour le trajet » et sur le second « Pour un dimanche au calme ». Si les deux récits dépendent du même tome précédent, remplacez-en un par un roman indépendant que la personne pourra ouvrir immédiatement."],
    },
    "cadeau-roman-mot-personnel": {
        heading: "Un mot à glisser sans écrire sur le livre",
        paragraphs: ["Découpez une bande de papier et inscrivez un souvenir au recto. Au verso, proposez un rendez-vous de lecture. « Ce village m’a rappelé notre détour sous la pluie. Quand tu auras fini, on en parle devant un chocolat ? » Le marque-page restera même si le livre circule."],
    },
    "cadeau-creatif-sans-ecran-adulte": {
        heading: "Un atelier sur une table de cuisine",
        paragraphs: ["Demandez si la table doit être libérée chaque soir. Pour une peinture à terminer en plusieurs fois, prévoyez un plateau rigide qui passe dans une étagère. Si aucun rangement horizontal n’est disponible, un petit modèle en briques se déplace plus facilement entre deux séances."],
    },
    "cadeau-soiree-jeux-deux": {
        heading: "La règle à deux tient-elle sur une page ?",
        paragraphs: ["Regardez la section réservée au duo. Si elle impose de gérer un joueur fictif, demandez-vous si les destinataires aimeront aussi jouer ce troisième rôle. Pour deux débutants qui disposent de vingt minutes, une partie courte sans gestion supplémentaire sera plus facile à relancer."],
    },
    "cadeau-petit-appartement": {
        heading: "Le cadeau une fois déballé",
        paragraphs: ["Une boîte de construction plate peut devenir un objet de 35 cm de haut. Mesurez la hauteur libre entre deux étagères et gardez un peu de jeu pour saisir le modèle. S’il ne rentre nulle part, choisissez une activité qui se range dans sa boîte une fois terminée."],
    },
    "cadeau-hote-repas": {
        heading: "Après un dîner où tout était prévu",
        paragraphs: ["Le lendemain, envoyez une photo de la table avec un mot sur le plat qui vous a marqué. Pour prolonger l’invitation, proposez deux dates où vous cuisinerez à votre tour. Si vous apportez un produit le soir même, précisez qu’il peut être gardé pour plus tard."],
    },
    "organiser-budget-cadeaux-noel": {
        heading: "Un budget de 180 € pour huit paquets",
        paragraphs: ["Retirez 12 € de livraison et 8 € d’emballage. Sur les 160 € restants, réservez 30 € à chacun des deux cadeaux communs. Les six autres disposent de 100 €, soit quatre enveloppes de 17 € et deux de 16 €. Notez les contributions reçues séparément pour éviter de les compter deux fois."],
    },
    "cadeau-noel-sans-ecran": {
        heading: "Le défi du réveillon sans connexion",
        paragraphs: ["Ouvrez la notice et repérez chaque étape qui réclame un écran. Un tutoriel facultatif gêne peu si le livret papier suffit. Une application indispensable au lancement change la soirée. Pour occuper plusieurs générations, répartissez les rôles entre lecture des règles, distribution et première démonstration."],
    },
    "cadeau-noel-derniere-minute": {
        heading: "Le retrait prévu avant le départ",
        paragraphs: ["Vous partez à 17 h et le détour en magasin prend 40 minutes. Avec 20 minutes de marge, fixez votre décision à 16 h. Sans confirmation de mise à disposition à cette heure, passez à une invitation manuscrite qui précise l’activité, la date et ce que vous prenez en charge."],
    },
    "cadeau-lego-a-construire": {
        heading: "Une voiture, un bouquet ou un monument ?",
        paragraphs: ["Dessinez l’empreinte au sol du modèle terminé. Une voiture demande de la longueur, un bouquet de la hauteur et un monument une surface stable. Pour un amateur de cinéma, vérifiez aussi la version exacte du véhicule en regardant avec lui une photo de sa scène préférée."],
    },
    "cadeau-nintendo-switch-jeux-accessoires": {
        heading: "Offrir un jeu à deux foyers",
        paragraphs: ["Deux enfants veulent jouer ensemble chacun chez soi. Vérifiez sur la fiche du jeu la différence entre coopération sur un écran, réseau local et jeu en ligne. Comptez les exemplaires et les éventuels abonnements nécessaires avant de partager le coût entre les familles."],
    },
    "cadeaux-jeux-imagination-enfant": {
        heading: "Un scénario à glisser dans le paquet",
        paragraphs: ["Préparez trois cartes avec un lieu, un personnage et un problème. Exemple à tirer au hasard, une gare, un renard et une valise qui chante. L’enfant peut construire le décor ou dessiner la suite. Cette petite règle permet de réutiliser les figurines qu’il possède déjà."],
    },
    "cadeau-musique-ecoute-guitare-karaoke": {
        heading: "Une surprise musicale sans se tromper de matériel",
        paragraphs: ["Posez une seule question sur le dernier morceau écouté. La personne voulait-elle entendre les détails du mixage, retrouver un son de guitare ou chanter avec des amis ? La réponse oriente vers un casque, un effet ou un micro. Demandez ensuite sur quel appareil elle compte le brancher."],
    },
    "cadeaux-utiles-voyage-week-end": {
        heading: "Un week-end avec un seul sac",
        paragraphs: ["Demandez ce qui a manqué pendant le dernier trajet. Si le téléphone était à plat avant l’arrivée, vérifiez le câble déjà emporté. Si la difficulté concernait le poids du retour, un pèse-bagage peut être partagé par tout le groupe. Inutile de prévoir un exemplaire par voyageur."],
    },
    "quel-freida-mcfadden-offrir": {
        heading: "Reconstituer une bibliothèque sans révéler le cadeau",
        paragraphs: ["Sur une feuille, faites trois colonnes pour les livres lus, achetés et empruntés. Un tome absent de l’étagère peut déjà avoir été rendu à la bibliothèque. Si la série est complète, demandez si la personne souhaite retrouver ces personnages ou découvrir une intrigue indépendante de la même autrice."],
    },
    "idees-cadeaux-fete-des-meres-2026": {
        heading: "Un dimanche à organiser de bout en bout",
        paragraphs: ["Si votre mère parle souvent du jardin où vous alliez enfant, préparez un itinéraire avec un point de rendez-vous, une pause et une solution en cas de pluie. Ajoutez une photo ancienne à l’invitation. Le cadeau comprend aussi les réservations et le trajet que vous organisez."],
    },
    "idees-cadeaux-fete-des-peres-2026": {
        heading: "Le cadeau qui termine un projet",
        paragraphs: ["Repérez un chantier laissé en attente et demandez ce qui manque. S’il dispose déjà des outils pour monter une étagère mais attend une deuxième paire de mains, proposez un samedi précis. Prenez les mesures ensemble avant tout achat de matériel."],
    },
    "idees-cadeaux-anniversaire-femme": {
        heading: "Transformer une envie en sortie réalisable",
        paragraphs: ["Elle évoque un atelier de poterie mais travaille le samedi. Avant d’acheter un bon, consultez les créneaux du soir et vérifiez si une seconde visite est prévue pour récupérer la pièce. Incluez le trajet et cette visite dans votre proposition."],
    },
    "idees-cadeaux-noel-2026": {
        heading: "Une liste familiale sans doublons",
        paragraphs: ["Confiez à une personne la liste des cadeaux déjà réservés. Pour chaque console, inscrivez le modèle et les jeux possédés. Pour les livres, notez le titre et le tome. Deux personnes qui visent le même cadeau peuvent ainsi se regrouper avant de payer."],
    },
    "cadeau-saint-valentin-femme": {
        heading: "Une soirée avec une heure devant soi",
        paragraphs: ["Choisissez trois photos d’une sortie et préparez une enveloppe par souvenir. Dans la dernière, glissez une invitation à retourner sur place. Si les horaires sont compliqués, prévoyez un premier moment à la maison avec la musique de cette journée."],
    },
    "cadeau-saint-valentin-homme": {
        heading: "Un rendez-vous autour de sa playlist",
        paragraphs: ["Demandez-lui trois morceaux qui lui rappellent votre rencontre. Préparez trois cartes où vous racontez votre souvenir de chacun. Pour offrir aussi des écouteurs, vérifiez le type de connexion du téléphone et s’il préfère garder les oreilles libres pendant ses déplacements."],
    },
    "cadeau-anniversaire-homme": {
        heading: "Une surprise pour quelqu’un qui choisit son équipement",
        paragraphs: ["Pour un passionné de musique, réservez une écoute en magasin avec un plafond convenu. Glissez dans la carte deux titres qu’il connaît très bien pour comparer les casques. Laissez-lui la possibilité de repartir sans achat si aucun modèle ne lui convient."],
    },
    "cadeau-grand-mere": {
        heading: "Un album que l’on feuillette à deux",
        paragraphs: ["Préparez six photos et laissez une page libre après chacune. Au premier goûter, demandez à votre grand-mère qui était derrière l’appareil et ce qui s’est passé ensuite. Avec son accord, inscrivez ses réponses dans l’album et faites une copie pour les autres proches."],
    },
    "cadeau-grand-pere": {
        heading: "Une carte de ses lieux préférés",
        paragraphs: ["Imprimez un plan du quartier de son enfance et marquez trois adresses qu’il évoque souvent. Glissez un calque dans le cadre pour qu’il puisse ajouter ses propres repères. Si vous habitez loin, envoyez une copie du plan avant de l’appeler pour suivre ensemble le trajet."],
    },
    "cadeau-ado-fille": {
        heading: "Une déco qui lui laisse la main",
        paragraphs: ["Demandez une photo de l’étagère à aménager et proposez deux ambiances. Si elle partage sa chambre, choisissez un élément qu’elle peut déplacer et éteindre depuis son lit. Gardez le justificatif pour qu’elle puisse changer de couleur."],
    },
    "cadeau-ado-garcon": {
        heading: "Avant de compléter son installation de jeu",
        paragraphs: ["Demandez sur quelle machine il joue avec ses amis et quel accessoire il emprunte le plus souvent. Une deuxième manette sert pour les parties locales. S’il joue surtout à distance, vérifiez plutôt ce qu’il utilise pour communiquer et ce qui le gêne dans son casque actuel."],
    },
    "cadeau-enfant-3-6-ans": {
        heading: "Un jeu pour deux âges différents",
        paragraphs: ["Pour des enfants de trois et six ans, commencez par vérifier que le matériel convient au plus jeune. Avec des animaux à assembler, le petit peut retrouver les paires et le grand inventer un animal puis le décrire pour le faire deviner. Chacun a son propre rôle."],
    },
    "cadeau-enfant-7-10-ans": {
        heading: "Un projet à montrer le lendemain",
        paragraphs: ["Pour un enfant qui aime expliquer ses découvertes, ajoutez au coffret créatif trois fiches à compléter. Il pourra y raconter son premier essai, la difficulté rencontrée et sa solution. S’il préfère jouer en groupe, prévoyez assez de matériel pour un camarade."],
    },
    "cadeau-naissance": {
        heading: "Quand les parents reçoivent déjà beaucoup de colis",
        paragraphs: ["Proposez deux choix précis, un dîner livré le soir de leur retour ou un cadeau qu’ils choisiront dans trois mois. Pour le dîner, demandez leurs préférences et l’heure de dépôt. Pour le second choix, notez vous-même la date de rappel."],
    },
    "cadeau-couple": {
        heading: "Un cadeau pour deux emplois du temps",
        paragraphs: ["Si le couple n’a qu’une soirée commune par semaine, comparez le temps de préparation, de jeu et de rangement. Une activité de 45 minutes qui réclame 20 minutes d’installation dépasse déjà une heure. Pour un projet long, offrez aussi une boîte où conserver les étapes en cours."],
    },
    "cadeau-anniversaire-mariage": {
        heading: "Remonter le fil des anniversaires",
        paragraphs: ["Choisissez une photo de la première année et une du même lieu aujourd’hui. Présentez-les côte à côte et laissez une place pour la prochaine visite. En famille, demandez à chacun une phrase datée afin de composer une chronologie courte que le couple pourra compléter."],
    },
    "cadeau-cremaillere": {
        heading: "Le premier soir dans le logement",
        paragraphs: ["Demandez si la cuisine est déjà équipée. Si les casseroles sont encore en carton, proposez un repas prêt à partager et apportez de quoi servir. Pour un cadeau durable, attendez que les meubles soient placés avant de choisir la taille d’une lampe ou d’une plante."],
    },
    "cadeau-secret-santa": {
        heading: "Un échange de paquets sans destinataire connu",
        paragraphs: ["Dans une équipe de douze où chacun peut échanger son paquet, évitez de choisir un jeu uniquement parce qu’il plaît à votre voisin de bureau. Vérifiez combien de collègues prennent la pause ensemble. Si vous êtes habituellement trois, lisez d’abord la configuration à trois joueurs."],
    },
    "cadeau-noel-petit-budget": {
        heading: "Trois cadeaux à expédier séparément",
        paragraphs: ["Pour trois proches à trois adresses, comptez trois fois les frais de port. À 4 € par envoi sur un total de 54 €, il reste 42 € pour les articles, soit 14 € par personne. Si deux proches passent le réveillon ensemble, demandez si un colis commun est possible."],
    },
    "cadeau-gourmand": {
        heading: "Comparer deux coffrets de thé",
        paragraphs: ["Un coffret à 18 € contient six sachets de 10 g. Il revient à 30 € les 100 g. Une boîte de 100 g à 21 € est plus économique au poids. Choisissez la première pour explorer plusieurs parfums et la seconde si vous connaissez déjà le mélange préféré."],
    },
    "cadeau-beaute-femme": {
        heading: "Retrouver la bonne variante",
        paragraphs: ["Pour racheter un soin apprécié, demandez une photo de face et une du dessous du flacon. Relevez la gamme, la texture et la référence de teinte éventuelle. Si le coffret ajoute deux miniatures que la personne n’utilise jamais, comparez son prix au produit seul dans le même format."],
    },
    "cadeau-tech-utile": {
        heading: "Le coût du câble oublié",
        paragraphs: ["Un accessoire à 32 € qui exige un adaptateur à 12 € coûte 44 € une fois utilisable. Un modèle à 39 € livré avec la bonne connectique économise 5 €. Vérifiez que le câble fourni assure bien la fonction attendue, notamment le transfert de données."],
    },
    "cadeau-livre-par-profil": {
        heading: "Trouver un livre à partir d’un abandon",
        paragraphs: ["Demandez à quel moment la personne a reposé son dernier livre. Si elle s’est perdue dans les changements d’époque, cherchez une narration chronologique. Si elle regrette surtout les longueurs, feuilletez un recueil dont chaque nouvelle peut se lire dans le train."],
    },
    "cadeau-noel-femme": {
        heading: "Une activité pour la semaine entre les fêtes",
        paragraphs: ["Si elle aime créer mais reçoit toute la famille, offrez un kit avec une proposition de date après le départ des invités. Regardez la place nécessaire pour laisser sécher ou exposer la création. Une boîte qui se referme facilement permet de fractionner l’activité."],
    },
    "cadeau-noel-homme": {
        heading: "Le cadeau qui tient dans le bagage retour",
        paragraphs: ["Demandez quel sac il emporte pour les fêtes. Pour un casque, mesurez l’étui fermé et incluez les accessoires. Si la place manque, faites livrer avec son accord chez lui et glissez dans le paquet une playlist à écouter dès le trajet retour."],
    },
    "cadeau-meilleure-amie": {
        heading: "Une boîte à ouvrir à distance",
        paragraphs: ["Préparez deux enveloppes identiques, une pour chacune. Glissez-y une photo de votre dernière escapade et trois propositions pour la suivante. Ouvrez-les ensemble en appel et choisissez une date avant de raccrocher. Le projet peut rester aussi simple qu’une balade à mi-chemin."],
    },
    "cadeau-anniversaire-femme-40-ans": {
        heading: "Quarante ans en quatre voix",
        paragraphs: ["Demandez à quatre proches de raconter chacun un souvenir en moins d’une minute. Assemblez les messages dans l’ordre des rencontres et joignez une transcription manuscrite. Demandez son accord avant toute diffusion pendant la soirée, surtout si les souvenirs sont intimes."],
    },
    "cadeau-anniversaire-homme-50-ans": {
        heading: "Une cagnotte pour une première expérience",
        paragraphs: ["Avec six participants à 25 €, la cagnotte atteint 150 €. Pour une visite à deux à 60 € par personne, il reste 30 € de transport. Contrôlez les dates disponibles avec l’accompagnant avant de réserver et confiez les billets à une seule personne."],
    },
    "cadeau-collegue-depart": {
        heading: "Un souvenir auquel les collègues à distance participent",
        paragraphs: ["Envoyez la même consigne à chaque participant, raconter en deux phrases une chose apprise grâce au collègue. Fixez la collecte trois jours avant le départ. Imprimez le recueil et remettez aussi un fichier qu’il pourra garder après la fermeture de son compte professionnel."],
    },
    "cadeau-femme-qui-a-tout": {
        heading: "Faire revivre une habitude disparue",
        paragraphs: ["Recherchez dans vos souvenirs une activité qu’elle a laissée de côté faute de temps. Pour un ancien rituel de cinéma, choisissez deux séances et prenez en charge l’organisation. Gardez une option à domicile si elle préfère une soirée tranquille."],
    },
    "cadeau-homme-qui-a-tout": {
        heading: "Une réparation qu’il veut vraiment",
        paragraphs: ["S’il tient à une vieille sacoche, proposez de financer la remise en état et demandez un devis avec lui. Convenez des éléments à conserver, comme une patine ou une boucle d’origine. Attendez son accord avant de confier l’objet à l’artisan."],
    },
    "cadeau-ado-fille-15-ans": {
        heading: "Un choix à deux avec une part de surprise",
        paragraphs: ["Demandez-lui de choisir la catégorie et de vous envoyer deux exemples dans le budget. Pour une lampe, laissez-la préciser la couleur et l’endroit prévu. Gardez pour le jour de la fête une petite surprise, comme une photo imprimée de sa sortie préférée."],
    },
    "cadeau-fiancailles": {
        heading: "Un souvenir à conserver jusqu’au mariage",
        paragraphs: ["Offrez deux cartes et deux enveloppes. Chacun peut écrire en privé un souvenir du jour des fiançailles et une envie pour la suite. Laissez au couple le choix de la date d’ouverture. Cette attention fonctionne aussi quand aucune date de cérémonie n’est encore fixée."],
    },
};

export const GUIDES: Guide[] = baseGuides.map(guide => {
    const scenario = situations[guide.slug];
    if (!scenario) return guide;
    const sections = [scenario, ...guide.sections];
    const words = [guide.intro, ...sections.flatMap(s => [s.heading, ...s.paragraphs]),
        ...(guide.faq ?? []).flatMap(item => [item.q, item.a])].join(" ").trim().split(/\s+/).length;
    return { ...guide, sections, updatedAt: "2026-12-22", readingMinutes: Math.ceil(words / 200) };
});

export function getGuideBySlug(slug: string): Guide | undefined {
    return GUIDES.find((g) => g.slug === slug);
}
