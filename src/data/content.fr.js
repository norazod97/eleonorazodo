// Traduction française. Seuls les textes sont ici : liens, images et noms
// viennent de content.js. Les tableaux suivent le même ordre que l’anglais ;
// `null` = garder la version anglaise.

export default {
  cv: {
    pdf: 'cv/Eleonora_Zodo_CV_FR.pdf',
    pdfName: 'Eleonora_Zodo_CV_FR.pdf',
  },

  profile: {
    tagline: 'Chercheuse en collaboration humain-robot :\nj’étudie comment les humains interagissent avec l’IA physique.',
    keepTogether: ['collaboration humain-robot', 'l’IA physique'],
    offer: {
      title: 'Ce que j’apporte à mon employeur :',
      items: [
        'Capacité d’apprentissage et honnêteté intellectuelle, avec une approche curieuse et réflexive.',
        'Pensée latérale pour résoudre les problèmes de façon créative.',
        'Expérience au sein d’équipes diverses (en âge, expertise, nationalité et parcours de vie), avec une attitude sensible, collaborative et ouverte d’esprit.',
      ],
    },
  },

  story: {
    intro: 'Une vision développée en chemin, des connaissances construites pas à pas.',
    path: [
      {
        place: 'Milan, Italie',
        when: 'Par un soir venteux de la fin de l’été 97…',
        text: 'Née et élevée à Milan — mais personne ne m’a appris à être une **fashion victim**.',
        image: { alt: 'La coupole de verre de la Galleria Vittorio Emanuele II à Milan, vue d’en bas' },
      },
      {
        place: 'Düsseldorf, Allemagne',
        when: 'À 21 ans, l’heure de quitter le nid…',
        text: 'Grâce à une **bourse Erasmus**, j’ai suivi le 3e semestre de ma **licence en sciences et techniques psychologiques** à l’Université Heinrich Heine et j’ai appris l’**allemand**.',
        image: { alt: 'Une boule de verre reflétant les toits de Düsseldorf et la Rheinturm au coucher du soleil' },
      },
      {
        place: 'Trente, Italie',
        when: 'Fuyant le Covid, cachée dans des vallées reculées…',
        text: 'À 23 ans, j’ai été admise au **master en interaction humain-machine** de l’Université de Trente : avec 25 autres étudiants, j’ai appris à intégrer les **facteurs humains** dans la conception technologique et j’ai arpenté les **Dolomites**.',
        image: { alt: 'Les sommets découpés des Dolomites au-dessus d’un refuge en bois et de prairies verdoyantes' },
      },
      {
        place: 'Vienne, Autriche',
        when: 'Un 2e Erasmus à 24 ans, juste de l’autre côté de la frontière…',
        text: 'J’ai obtenu une bourse pour étudier un semestre à la **TU Wien**, puis – après une courte pause comme **stagiaire** dans une agence digitale italienne – je suis revenue dans cette belle capitale pour écrire un **mémoire de recherche sur la collaboration humain-robot** à l’Institut autrichien de technologie.',
        image: { alt: 'La façade colorée de la Hundertwasserhaus à Vienne' },
      },
      {
        place: 'Brisbane, Australie',
        when: 'Assez audacieuse pour commencer un doctorat à 26 ans…',
        text: 'Mon diplôme de master en poche, je me suis envolée pour l’autre bout du monde afin de poursuivre mes recherches à l’**Australian Cobotics Centre**, sous le **soleil**. Après ma première année, je suis revenue en Europe et j’ai choisi une voie plus appliquée avec l’Engineering Doctorate à la TU/e.',
        image: { alt: 'Des palmiers et le lagon de South Bank avec les gratte-ciel de Brisbane' },
      },
      {
        place: 'Eindhoven, Pays-Bas',
        when: 'Cap sur une recherche plus appliquée…',
        text: 'Je suis maintenant dans la dernière ligne droite d’un [Engineering Doctorate in Designing Human-System Interaction](https://www.tue.nl/en/education/graduate-school/engd-designing-human-system-interaction/) à la TU/e d’Eindhoven, et je réalise qu’**on n’a jamais fini d’apprendre**.',
        image: { alt: 'Le bâtiment de l’Evoluon à Eindhoven, en forme de soucoupe, éclairé en bleu la nuit' },
      },
    ],
    facts: {
      title: 'Activités annexes',
      gallery: [
        {
          alt: 'Eleonora avec sept autres jeunes devant le mur « Recharge Europe » du Forum européen d’Alpbach',
          text: 'Je suis membre du conseil d’administration du [Club Alpbach Italy](https://alpbach-italia.lovable.app/board) (anciennement Club Alpbach Trentino), que j’ai rejoint après avoir obtenu une bourse pour prendre part au [Forum européen d’Alpbach 2022](https://www.alpbach.org/). J’ai occupé les fonctions de social media manager et de fundraising & alumni engagement.',
        },
        {
          alt: 'Un grand groupe de scouts assis ensemble sur une place pavée devant une église à coupole',
          text: 'À 9 ans, j’ai rejoint le [CNGEI](https://cngei.it/), le mouvement scout laïque en Italie. Une fois adulte, j’ai été cheffe scoute bénévole pour des jeunes de 8 à 16 ans. **Scout un jour, scout toujours.**',
        },
        {
          alt: 'Des amis souriants autour d’une table dressée pour un dîner italien, sous des fanions aux couleurs de l’Italie',
          text: 'Je fais partie de la communauté [Donatues](https://donatues.com/) : de temps en temps, j’aime organiser un **dîner italien** pour des étudiants **neurodivergents** sur le campus de la TU/e.',
          note: 'Visages floutés à la demande de certaines des personnes photographiées.',
        },
        {
          alt: 'Photo de groupe dans une cour carrelée, plusieurs personnes tenant un collage en papier dessiné à la main',
          text: 'En 2026, j’ai été sélectionnée avec 24 autres jeunes acteurs du changement pour la 3e édition de l’[Académie des Talents Méditerranéens](https://www.academie-des-talents-med.com/en) (ATM), avec des formations en ligne, à Marseille et à Tunis. Mon projet avec la coopérative Maroc Nature Culture promeut le **tourisme responsable dans le Maroc rural** et forme des médiateurs culturels et des guides touristiques de la diaspora marocaine en Europe. Je le présente dans [cet épisode de podcast](https://www.radiogrenouille.com/tous-les-episodes/atm-podcast-sustainable-tourism/), dans mon mauvais français.',
        },
      ],
    },
  },

  projects: [
    {
      title: 'Renforcer l’autonomie et la compétence des soudeurs face à l’automatisation',
      subtitle: 'Concevoir des interfaces homme-machine pour piloter des cellules multi-robots de soudage à l’arc sur mesure',
      tags: ['Collaboration humain-robot', 'Fabrication centrée sur l’humain', 'Design d’IHM', 'Recherche utilisateur en méthodes mixtes'],
      location: 'Eindhoven, Pays-Bas',
      summary:
        'Une étude mêlant entretiens, questionnaire et expériences sur la façon dont des cellules de soudage multi-robots pilotées par l’IA vont transformer la pratique des soudeurs, et sur la manière dont la conception d’un système Human-in-the-Loop peut soutenir leur bien-être psychologique.',
      role: 'Engineering Doctorate (EngD) Trainee',
      funding: {
        before: 'Le projet COROB (Cooperative robotics powered by AI and data for flexible production cells) est financé par le programme ',
        linkText: 'Horizon Europe',
        after: ' de l’UE dans le cadre de la convention de subvention n° 101120640. Les points de vue et avis exprimés n’engagent toutefois que leur(s) auteur(s) et ne reflètent pas nécessairement ceux de l’Union européenne. Ni l’Union européenne ni l’autorité chargée de l’octroi ne sauraient en être tenues pour responsables.',
      },
      problem:
        'L’intégration de modèles avancés de Machine Learning (ML) pour piloter les robots va transformer des soudeurs qualifiés en superviseurs passifs de processus automatisés. L’automatisation promet d’améliorer la sécurité et la productivité, mais la recherche a à peine exploré son impact sur les besoins psychologiques des travailleurs.\nComment l’interface humain-machine peut-elle soutenir le sentiment de contrôle et de compétence des soudeurs sur l’assemblage automatisé, et leur permettre de résoudre les défaillances à la racine ?',
      roleDetail: [
        'J’ai mené l’enquête contextuelle et l’entretien d’expert au centre de R&D de [LORTEK](https://www.lortek.es/en) pour comprendre le fonctionnement d’une cellule multi-robots destinée à souder des composants sur mesure et imaginer une solution HITL (human-in-the-loop).',
        'J’ai diffusé un questionnaire basé sur des scénarios auprès d’experts en automatisation de la production (du consortium COROB) pour estimer la future expérience utilisateur de l’opérateur des cellules robotiques.',
        'J’ai mené des focus groups basés sur des scénarios (avec des user personas et le flux de travail comme sondes) pour identifier les problèmes potentiels liés à l’adoption des robots par les utilisateurs finaux.',
        'J’ai analysé les données à travers le cadre METUX ([Peters & Hollanek, 2025](https://dl.acm.org/doi/10.14236/ewic/BCSHCI2025.1)) et traduit les résultats en lignes directrices pour la conception de l’interface.',
      ],
      outcomes: [
        'J’ai cartographié les points de friction du passage du soudage manuel au soudage robotisé.',
        '5 implications de conception (p. ex. intégration progressive, points de validation des décisions basées sur l’IA, alertes avec résolution guidée des erreurs).',
        'Module d’interface low-code pour entraîner des modèles de ML à la détection de défauts (concept).',
      ],
      background: [
        { label: 'Contexte', text: '[COROB](https://corob-project.eu/), un projet européen Horizon Europe qui développe deux cellules multi-robots pilotées par l’IA : le soudage à l’arc sans gabarit (GMAW) et la réparation d’outils par fabrication additive arc-fil (WAAM). Mon équipe à la [TU/e](https://corob-project.eu/2024/08/19/meet-the-consortium-eindhoven-university-of-technology-tu-e/) a piloté la conception et l’évaluation UX centrées sur l’humain de la plateforme logicielle COROB.' },
        { label: 'Périmètre du projet', text: 'Explorer comment l’adoption des robots va transformer les pratiques de travail manuel des opérateurs, et comment l’interface humain-machine devrait être conçue pour soutenir leurs besoins psychologiques fondamentaux.' },
        { label: 'Méthode', text: 'Étude de cas de conception ([Wulf et al., 2011](https://doi.org/10.1145/1958824.1958902)) avec des méthodes de recherche qualitatives et quantitatives. J’ai analysé les données recueillies de manière inductive et déductive à travers le prisme du cadre METUX ([Peters & Hollanek, 2025](https://dl.acm.org/doi/10.14236/ewic/BCSHCI2025.1)) pour anticiper la façon dont l’adoption des robots affectera le sentiment d’autonomie et de compétence des opérateurs.' },
      ],
      process: [
        {
          title: 'Base de connaissances',
          imageCaption: 'Cartographie des dispositifs edge pour en déduire la répartition des tâches et le workflow utilisateur.',
          short: 'J’ai passé en revue des publications scientifiques et la documentation technique du consortium COROB.',
          paragraphs: [
            'J’ai étudié la documentation du projet COROB pour **cartographier** les **fonctionnalités et les contraintes** des **deux cellules multi-robots** à leur niveau de maturité technologique (TRL) visé et en déduire une configuration Human-in-the-Loop réaliste. L’objectif était de cerner le rôle des soudeurs en tant que futurs early adopters de la technologie et d’identifier les compétences nécessaires pour configurer, surveiller et contrôler la qualité finale des procédés automatisés, ainsi que les fonctionnalités que l’interface devrait intégrer pour faciliter le contrôle des procédés.',
            'Pour maximiser la sécurité et l’efficacité, humains et robots partagent l’espace de travail et l’objectif mais agissent de manière séquentielle : l’ordonnancement relève de la collaboration séquentielle ([Park et al., 2025](https://www.sciencedirect.com/science/article/pii/S0278612525002390)). Ma revue de publications récentes pertinentes a révélé un **manque d’études** prenant en compte les **facteurs humains** et les **dimensions psychologiques de l’expérience utilisateur (UX)** lors du développement des IHM et de la conception de l’architecture de systèmes human-in-the-loop.',
          ],
        },
        {
          title: 'Enquête contextuelle',
          short: 'J’ai visité le [centre R&D de LORTEK](https://www.lortek.es/en) pour faire du shadowing auprès du personnel qui travaille au développement des cellules de soudage à l’arc.',
          paragraphs: [
            'Au [centre de R&D de LORTEK](https://www.lortek.es/en), le principal partenaire du projet, j’ai suivi le personnel (shadowing) dans les cellules de soudage à l’arc et le laboratoire d’essais destructifs, en observant comment l’environnement physique façonne la production et son interaction avec les outils numériques. L’objectif était de comprendre ce qu’impliquait le passage de procédés de fabrication manuels à automatisés et d’ancrer dans la recherche de terrain la conception d’une interface riche en données pour les cellules multi-robots. J’ai mené un entretien semi-directif avec un ancien soudeur manuel devenu technicien en soudage robotisé, avec la médiation d’un ingénieur de recherche junior qui a aidé à traduire de l’anglais vers l’espagnol/le basque (et inversement) si nécessaire.',
            'Grâce au codage ouvert, j’ai identifié des thèmes comme le passage d’un savoir-faire tacite à une démarche fondée sur les données, le gain de sécurité et de productivité face à la perte du savoir-faire artisanal, l’obstacle d’une mise en place chronophage et d’une exécution rigide de l’assemblage, et la montée en compétences par le mentorat d’experts en automatisation.',
          ],
        },
        {
          title: 'Questionnaire',
          short: 'J’ai mené un questionnaire auprès de 12 experts en automatisation industrielle et en soudage, recrutés via le [consortium COROB](https://corob-project.eu/meet-the-consortium/), pour étudier l’acceptation et la perception de la technologie et recueillir leur avis sur la répartition des tâches et les modalités d’interaction proposées.',
          chart: {
            title: 'Résultats du questionnaire',
            subtitle: 'Moyennes sur 7. N = 12, mesuré sur une échelle de Likert en 5 points et converti linéairement sur une échelle en 7 points, le format d’origine de TAM-R et HUROX. Les scores élevés indiquent une attitude plus favorable envers la technologie.',
            caption: 'Les implications éthiques et sociales (crainte de perdre son emploi et le contact avec les collègues) sont inversées : un score élevé signifie peu d’inquiétude. Trois items de l’ATI sont aussi inversés : utiliser la technologie par choix, s’intéresser au fonctionnement et aller au-delà des bases.',
            groups: [
              {
                title: 'Affinité technologique (ATI)',
                items: [
                  { label: 'Tester de nouvelles fonctions', desc: 'J’aime tester les fonctions des nouveaux systèmes techniques.' },
                  { label: 'Explorer les systèmes en détail', desc: 'J’aime m’occuper des systèmes techniques de manière approfondie.' },
                  { label: 'S’intéresser au fonctionnement', desc: 'Il me suffit qu’un système technique fonctionne ; peu m’importe comment ou pourquoi.' },
                  { label: 'Comprendre le fonctionnement', desc: 'J’essaie de comprendre comment un système technique fonctionne exactement.' },
                  { label: 'Exploiter pleinement un système', desc: 'J’essaie d’exploiter pleinement les capacités d’un système technique.' },
                  { label: 'Découvrir de nouveaux systèmes', desc: 'J’aime passer du temps à me familiariser avec un nouveau système technique.' },
                  { label: 'Aller au-delà des bases', desc: 'Il me suffit de connaître les fonctions de base d’un système technique.' },
                  { label: 'Essayer de nouveaux systèmes', desc: 'Quand j’ai un nouveau système technique devant moi, je l’essaie intensivement.' },
                  { label: 'Utiliser la technologie par choix', desc: 'Je m’occupe de systèmes techniques surtout parce que c’est nécessaire.' },
                ],
              },
              {
                title: 'Acceptation technologique (TAM-R)',
                items: [
                  { label: 'Norme subjective', desc: 'Sentir que les personnes qui comptent pour moi pensent que je devrais utiliser les robots.' },
                  { label: 'Auto-efficacité', desc: 'Me sentir capable de faire fonctionner les robots.' },
                  { label: 'Implication éthique (crainte de perdre son emploi)', desc: 'Craindre que les robots puissent me prendre mon emploi.' },
                  { label: 'Implication sociale (crainte de perdre le contact avec les collègues)', desc: 'Craindre que travailler avec les robots réduise le contact avec les collègues.' },
                  { label: 'Sécurité perçue', desc: 'Me sentir en sécurité en travaillant près des robots.' },
                  { label: 'Intention comportementale', desc: 'Avoir l’intention d’utiliser les robots une fois disponibles.' },
                  { label: 'Démontrabilité des résultats', desc: 'Pouvoir expliquer aux autres les avantages de l’utilisation des robots.' },
                  { label: 'Pertinence pour le travail', desc: 'Trouver les robots pertinents pour mon travail.' },
                  { label: 'Plaisir perçu', desc: 'Trouver agréable de travailler avec les robots.' },
                  { label: 'Qualité du résultat', desc: 'M’attendre à ce que les robots fournissent un travail de haute qualité.' },
                  { label: 'Utilité perçue', desc: 'M’attendre à ce que les robots améliorent mes performances au travail.' },
                  { label: 'Sécurité au travail', desc: 'M’attendre à ce que les robots réduisent les risques pour la santé et la pénibilité physique au travail.' },
                  { label: 'Comportement d’usage', desc: 'M’attendre à utiliser régulièrement les robots dans mon travail quotidien.' },
                  { label: 'Facilité d’utilisation perçue', note: 'modérée', desc: 'Trouver les robots faciles à utiliser.' },
                  { label: 'Image', desc: 'M’attendre à ce que l’utilisation des robots améliore mon image auprès des collègues.' },
                  { label: 'Protection des données', note: 'préoccupation nette', desc: 'Ne pas vouloir que le robot enregistre des informations personnelles.' },
                ],
              },
              {
                title: 'Expérience humain-robot (HUROX)',
                items: [
                  { label: 'Satisfaction', desc: 'Être à l’aise en travaillant aux côtés des robots.' },
                  { label: 'Facilité d’apprentissage', desc: 'Pouvoir utiliser le système dès le premier contact et le maîtriser avec la pratique.' },
                  { label: 'Contrôlabilité', desc: 'Le sentiment de maîtriser les robots.' },
                  { label: 'Confiance', desc: 'Croire que les robots fonctionneront comme prévu sans blesser personne.' },
                ],
              },
            ],
          },
          paragraphs: [
            'Pour trianguler, j’ai diffusé un questionnaire en ligne via les partenaires du consortium COROB, en anglais, espagnol castillan et grec. Les 12 répondants étaient des ingénieurs, soudeurs et techniciens de l’industrie manufacturière, tous des hommes de 21 à 41 ans avec jusqu’à plus de 10 ans d’expérience. Ils se sont imaginés aux commandes d’une cellule de soudage multi-robots et ont rempli les échelles Affinity for Technology Interaction (ATI; [Franke et al., 2019](https://ati-scale.org/)), TAM Reloaded (TAM-R; [Bröhl et al., 2016](https://link.springer.com/chapter/10.1007/978-3-319-40548-3_16)) et HUROX ([Apraiz et al., 2023](https://www.researchgate.net/publication/375406376_Development_and_validation_of_Human-Robot_Experience_HUROX_questionnaire_for_industrial_collaborative_contexts)), ainsi que des questions ouvertes sur l’interaction et la visualisation des données. J’ai combiné les échelles pour mesurer des **dimensions UX de plus haut niveau**, en excluant les construits qui se recoupaient. Ce sont trois **échelles psychométriques** validées.',
            'Les répondants s’attendaient à une **forte satisfaction**, c’est-à-dire *être à l’aise en travaillant aux côtés des robots* (M = 5,67/7), et à une **bonne facilité d’apprentissage**, c’est-à-dire *pouvoir utiliser le système dès le premier contact et le maîtriser avec la pratique* (5,13). La **contrôlabilité**, c’est-à-dire *le sentiment de maîtriser les robots* (4,92), et surtout la **confiance**, c’est-à-dire *croire que les robots fonctionneront comme prévu sans blesser personne* (4,38), ont obtenu des **scores plus faibles**. La **préoccupation** la plus nette concernait la **protection des données**, c’est-à-dire *ne pas vouloir que le robot enregistre des informations personnelles* (2,38).',
          ],
        },
        {
          title: 'Focus groups',
          short: 'J’ai animé des ateliers de design fiction avec des experts du domaine pour réfléchir de manière critique à la future adoption des robots dans de nouveaux environnements et recueillir les besoins et les points de friction des utilisateurs.',
          paragraphs: [
            'Les tentatives de visiter sur place des entreprises de soudage et des écoles locales n’ont pas abouti ; j’ai donc organisé **deux focus groups en ligne fondés sur des scénarios** :\n- **Parties prenantes de COROB** (30 min) : un ingénieur senior en automatisation, deux chercheurs en digitalisation et commande robotique, un architecte de données IIoT et un ingénieur logiciel spécialisé en anthropologie.\n- **Experts externes** (75 min), recrutés via mon réseau professionnel : un consultant en transformation numérique dans la métallurgie et ancien soudeur, un consultant UX/UI titulaire d’un doctorat en HRI et un chercheur senior en HRI.',
            'Les participants ont parcouru des sondes de flux de travail de chaque cellule et quatre personas fictifs, d’un soudeur senior avec 30 ans d’expérience à un jeune ingénieur en robotique, et ont discuté des moments où les opérateurs se sentiraient maîtres ou dépossédés du contrôle.',
          ],
        },
        {
          title: 'Analyse des données et synthèse avec le cadre METUX',
          imageCaption: 'Moi et mon poster à NordiCHI ’26.',
          link: { label: 'Voir le poster de conférence' },
          short: 'J’ai analysé les données recueillies à chaque phase pour anticiper la façon dont l’adoption initiale des robots dans une interaction orientée tâche affecte l’autonomie et la compétence perçues par les utilisateurs (via la matrice METUX).',
          paragraphs: [
            'J’ai triangulé les résultats entre les trois sources et les ai rapportés à l’autonomie, la compétence et l’appartenance à l’aide du **cadre METUX** (Motivation, Engagement and Thriving in UX; [Peters & Hollanek, 2025](https://dl.acm.org/doi/10.14236/ewic/BCSHCI2025.1)). METUX décrit si et comment une technologie – et son design – satisfait ou frustre trois besoins psychologiques fondamentaux : l’**autonomie**, c’est-à-dire se sentir acteur, adhérer pleinement à ses propres actions (auto-approbation) et en garder la maîtrise ; la **compétence**, c’est-à-dire se sentir capable, efficace et en mesure de progresser ; et l’**appartenance sociale**, c’est-à-dire se sentir lié aux autres et intégré. Parmi les six sphères d’expérience technologique de la matrice METUX, je me suis concentrée sur trois : l’**adoption**, l’**interface** et la **tâche**. Trois thèmes se sont dégagés :\n- L’intégration et la mise en place sont des freins majeurs à l’adoption.\n- L’expertise tacite du soudage et les compétences en robotique sont complémentaires, pas interchangeables.\n- Les opérateurs veulent de la transparence et le dernier mot sur les décisions basées sur l’IA (prédictions).',
            'J’ai traduit ces résultats, ancrés dans la recherche de terrain, en 5 implications de conception :\n1. Proposer un accueil aux nouveaux opérateurs (tutoriel et chatbot basé sur un LLM).\n2. Permettre aux opérateurs de configurer l’assemblage et les guider, en particulier pour de nouveaux lots personnalisés.\n3. Afficher les paramètres essentiels du procédé et des messages d’erreur explicites avec causes probables et étapes de résolution (via un assistant), fondés sur le journal d’activité d’opérateurs experts.\n4. Afficher clairement les possibilités de reprendre la main sur l’activité des robots et les points de contrôle qui requièrent l’intervention de l’opérateur pour les décisions critiques.\n5. Impliquer les opérateurs dans l’entraînement des algorithmes de ML via des solutions low-code de détection et de classification des défauts.',
          ],
        },
        {
          title: 'Concept d’interface',
          short: 'J’ai réalisé une maquette de la plateforme numérique COROB (IHM).',
          paragraphs: [
            'En parallèle de la recherche utilisateur qui a cadré l’expérience utilisateur (UX) anticipée, nous avons travaillé sur la **maquette de l’interface web**. Crédits à [Yuanyuan Wu](https://www.linkedin.com/in/yuanyuan-wu-974a79301/), qui a contribué à développer le design system dans le cadre de son Final Master Project en Industrial Design à la TU/e.',
            'En tant que membre de l’équipe, je me suis concentrée sur la conception du **module d’inspection qualité**. Cette fonctionnalité sert d’outil low-code permettant aux experts du soudage d’entraîner des modèles de ML pour la détection de défauts. Elle s’appuie sur la solution d’Active Learning que des partenaires de COROB ont développée. Les soudeurs annotent les données captées pendant le procédé, valident les défauts détectés et en ajoutent de nouveaux, de sorte que leur expertise reste centrale.',
          ],
          after: [
            'Nous avons fait évoluer la maquette de la V1.0 à la V2.2 au fil d’évaluations heuristiques avec les partenaires de COROB, en veillant à respecter les lignes directrices de Frijns et Schmidbauer ([Frijns & Schmidbauer, 2021](https://link.springer.com/content/pdf/10.1007/978-3-030-85613-7_28.pdf)). Le livrable public [D3.3 « Human-centred UX Design and Evaluation »](https://corob-project.eu/wp-content/uploads/2026/05/COROB_D3.3_Human-centred-UX-Design-and-Evaluation_v1.0.pdf) documente le concept et les écrans. La maquette a servi de référence pour la plateforme numérique réelle, développée par les [bénéficiaires du consortium COROB](https://corob-project.eu/beneficiaries/) dans le cadre de la solution CAN-IA. Les vidéos ci-dessous donnent un aperçu de la plateforme mise en œuvre.',
          ],
        },
      ],
      nextSteps: [
        'Je travaille sur un prototype fonctionnel de l’interface (avec des frameworks front-end modernes) qui se connecte au jumeau numérique des cellules multi-robots via des protocoles réseau industriels IIoT. J’intégrerai dans la conception du prototype de nouveaux travaux sur l’application du ML à l’automatisation du soudage à l’arc sur mesure et j’explorerai des solutions d’IA explicable pour mieux faire comprendre aux utilisateurs les prédictions de l’IA.',
        'Je le testerai lors d’une étude en laboratoire en Magicien d’Oz avec les groupes d’utilisateurs cibles.',
        'Je comparerai deux configurations qui diffèrent par le type d’assistance offerte à l’utilisateur.',
        'J’évaluerai l’UX avec des échelles validées pour mesurer la qualité de la collaboration humain-robot et de l’interaction humain-IA.',
      ],
    },
    {
      "title": "Lire dans l’esprit du robot",
      "subtitle": "Étudier la visualisation des intentions du robot dans la collaboration humain-robot",
      "location": "Brisbane, Australie",
      "summary": "La première année d’un doctorat sur la manière dont les robots collaboratifs peuvent communiquer leur état et leurs intentions aux équipes qui travaillent avec eux, en chirurgie orthopédique et dans la fabrication de dispositifs médicaux.",
      "role": "Doctorante",
      "methods": "Revue de la littérature, observation non participante",
      "outcomes": ["Le projet de ma proposition de recherche doctorale, accepté lors de la confirmation de candidature."],
      "results": [
        "J’ai rédigé ma proposition de recherche doctorale, autour de la question de recherche : *Comment un robot utilisé dans une application collaborative peut-il communiquer ses intentions pour renforcer la conscience qu’ont les utilisateurs de l’état actuel et des actions futures du système ?*",
        "J’ai franchi ma première étape clé, la confirmation de candidature, et ma proposition de recherche a été acceptée."
      ],
      "tags": [
        "Collaboration humain-robot",
        "Chirurgie assistée par robot",
        "Revue de la littérature",
        "Observation non participante"
      ],
      "problem": "Les robots interviennent de plus en plus dans un travail d’équipe à fort enjeu, comme la chirurgie orthopédique. Pourtant, la recherche sur la manière dont les robots communiquent leur état et leurs intentions part rarement des besoins des utilisateurs ou du contexte d’usage réel.\nComment un robot utilisé dans une application collaborative peut-il communiquer ses intentions pour renforcer la conscience qu’ont les utilisateurs de l’état actuel et des actions futures du système ?",
      "roleDetail": [
        "J’ai mené une revue de la littérature sur la collaboration humain-robot au bloc opératoire et en usine.",
        "J’ai mené une observation non participante au bloc opératoire pour étudier l’utilisation de [Mako SmartRobotics](https://www.stryker.com/us/en/joint-replacement/systems/Mako_SmartRobotics_Overview.html) en chirurgie orthopédique (pose d’implants)."
      ],
      "background": [
        {
          "label": "Contexte",
          "text": "Doctorat à l’[Australian Cobotics Centre](https://www.australiancobotics.com/), au sein de la School of Design de la QUT, en partenariat avec Stryker et Cook Medical."
        },
        {
          "label": "Méthode",
          "text": "Conception participative dans une démarche de Research through Design."
        }
      ],
      "process": [
        {
          "title": "Revue de la littérature",
          "short": "La collaboration humain-robot au bloc opératoire et en usine.",
          "paragraphs": [
            "J’ai analysé les études sur l’interaction humain-robot au bloc opératoire et dans les ateliers de production, ainsi que sur la manière dont les robots communiquent leurs intentions.",
            "Les chercheurs en HRC appellent à davantage d’études de terrain longitudinales, qui impliquent toutes les parties prenantes concernées par l’adoption de la technologie et tiennent compte du contexte d’usage réel, au-delà de l’interaction dyadique humain-robot. À mesure que des personnes sans expertise en ingénierie robotique dépendent des robots pour leur pratique professionnelle, étudier les robots en tant que technologie interactive devient essentiel.",
            "En chirurgie assistée par robot, la recherche a à peine exploré comment la communication des intentions du robot par une ou plusieurs modalités influe sur la conscience qu’ont les utilisateurs de l’état et du comportement du système. Cela tient probablement à l’autonomie limitée des robots chirurgicaux actuels : ils exigent la co-présence de la technologie et du chirurgien, et leurs effecteurs doivent être manœuvrés ou téléopérés par le chirurgien pour respecter les mesures de sécurité et les règles de responsabilité. Opie (2020) les décrit avec la métaphore de l’« Artiste-Instrument » : des outils intelligents qui exigent encore la dextérité manuelle de chirurgiens expérimentés. Pourtant, l’étude de la manière dont les données cliniques sont transmises du robot à l’équipe chirurgicale gagne en importance à mesure que les robots chirurgicaux deviennent plus autonomes.",
            "Dans l’industrie manufacturière, peu d’études ont adopté une approche centrée sur l’humain pour concevoir les IHM des robots collaboratifs. Elles n’ont pas impliqué les utilisateurs finaux à toutes les étapes de la conception de l’IHM (idéation, co-conception et tests d’utilisabilité), ou elles se sont limitées au laboratoire plutôt qu’au contexte d’usage réel.",
            "La recherche sur les intentions des robots s’est surtout concentrée sur les robots compagnons, les véhicules sans pilote et les manipulateurs industriels, généralement en laboratoire. Peu d’études ont adopté une approche centrée sur l’utilisateur dès le début du développement de la technologie, et la plupart se sont concentrées sur les aspects pragmatiques plutôt qu’hédoniques de l’expérience utilisateur et sur l’interaction entre une personne et un robot.",
            "Ce sont les utilisateurs humains qui anthropomorphisent les robots et leur attribuent une intentionnalité : des études avec des humanoïdes indiquent qu’attribuer une posture intentionnelle à un robot peut favoriser l’adoption de la technologie (Parenti et al., 2022).",
            "Pascher et al. (2023) ont passé en revue les études sur la manière dont les robots montrent leurs intentions aux humains, surtout en milieu professionnel. Ils distinguent l’intention de mouvement, l’intention d’attention (signaux qui captent l’attention humaine), l’intention d’état (signaux qui montrent l’état interne du robot) et l’intention d’instruction (signaux qui adressent une demande à l’utilisateur). La plupart des études transmettent ces signaux de façon visuelle, par exemple en les projetant dans l’environnement (Andersen et al., 2016). Les signaux visuels peuvent être combinés à des retours vibrotactiles ou à des sons pour garantir que le message soit reçu rapidement. Les auteurs appellent à davantage d’études empiriques testant des combinaisons de types d’intention transmises de manière multimodale. [Holthaus et al. (2023)](https://doi.org/10.1145/3568162.3578631) ont proposé une typologie des signaux de communication des robots."
          ]
        },
        {
          "title": "Observation non participante",
          "imageCaptions": ["Affichage du positionnement préopératoire de l’implant fémoral sur l’interface graphique de Mako SmartRobotics™, adapté de Roche (2021).","Affichage des guides virtuels pour la résection osseuse peropératoire sur l’interface graphique de Mako SmartRobotics™, adapté de Roche (2021)."],
          "short": "Observer Mako SmartRobotics en chirurgie orthopédique (pose d’implants) au bloc opératoire.",
          "paragraphs": [
            "La suite Mako SmartRobotics™ comprend une interface graphique qui affiche le plan peropératoire, avec la précision de la résection osseuse et du positionnement de l’implant en temps réel. Les chirurgiens ne peuvent regarder l’écran que de temps en temps, car ils doivent garder les yeux sur l’anatomie du patient, et comptent sur leurs assistants pour leur lire à voix haute les données affichées.",
            "J’ai observé l’utilisation de Mako SmartRobotics lors d’arthroplasties au bloc opératoire, en examinant comment la technologie influe sur la coordination, la communication et la répartition des tâches au sein de l’équipe chirurgicale."
          ]
        },
        {
          "title": "Proposition de recherche",
          "short": "La rédaction de ma proposition de recherche doctorale.",
          "paragraphs": [
            "J’ai rédigé ma proposition de recherche doctorale, en définissant la question de recherche et un plan de conception participative en trois phases : explorer, créer et évaluer. Elle a été acceptée lors de la confirmation de candidature, ma première étape clé."
          ]
        }
      ]
    },
    {
      subtitle: 'Conception d’une interface par projection pour la collaboration humain-robot dans l’inspection qualité et la finition semi-automatisées de surfaces polies',
      tags: ['Collaboration humain-robot', 'Tests utilisateurs en RV', 'Fabrication centrée sur l’humain', 'Recherche utilisateur à méthodes mixtes'],
      location: 'Vienne, Autriche',
      summary:
        'Une solution Human-in-the-Loop pour semi-automatiser l’inspection qualité et le polissage de lavabos en céramique, conçue avec et pour les ouvriers d’atelier et évaluée dans une simulation en réalité virtuelle.',
      role: 'Jeune chercheuse en collaboration humain-robot',
      problem:
        'Inspecter la qualité et polir la surface de lavabos en céramique pour corriger les défauts est une tâche manuelle physiquement éprouvante qui exige un savoir tacite développé au fil d’années de pratique. Des PME autrichiennes voulaient la semi-automatiser avec un robot tout en gardant les opérateurs experts dans la boucle.\nDe quelle manière ouvriers et robots peuvent-ils exécuter la tâche manuelle ensemble de façon sûre et efficace, et qui paraisse naturelle ?',
      roleDetail: [
        'J’ai participé à l’enquête contextuelle chez [Lottmann](https://www.helopal.com/unternehmen/).',
        'J’ai contribué à modéliser le nouveau scénario de tâche humain-robot.',
        'J’ai dessiné les esquisses numériques des quatre concepts d’interaction.',
        'J’ai mené l’étude utilisateur en RV et l’analyse des données correspondante.',
      ],
      outcomes: [
        'Un modèle de répartition des tâches fondé sur la pratique d’origine et compatible avec l’environnement de travail des ouvriers en atelier.',
        'Quatre configurations d’interface pour médier la collaboration humain-robot, comparées comme quatre conditions dans une expérience intra-sujets en RV (N = 28).',
        'Analyse des résultats pour identifier la configuration d’interface optimale et orienter son développement futur.',
      ],
      background: [
        { label: 'Contexte', text: 'Projet phare sur l’automatisation de processus de fabrication sur mesure, en coopération avec des PME autrichiennes ([Lottmann Fensterbänke](https://www.helopal.com/unternehmen/) et [Profactor](https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/)).' },
        { label: 'Périmètre du projet', text: 'Développement d’une solution de collaboration humain-robot pour la semi-automatisation de processus de fabrication, avec une approche centrée sur l’utilisateur qui tient compte des facteurs contextuels.' },
        { label: 'Méthode', text: 'Recherche utilisateur à méthodes mixtes, conception centrée sur l’humain.' },
      ],
      process: [
        {
          title: 'Enquête contextuelle',
          short: 'J’ai suivi (shadowing) et interrogé des artisans au travail chez [Lottmann Fensterbänke](https://www.helopal.com/unternehmen/).',
          paragraphs: [
            'Pour comprendre les pratiques manuelles concrètes et situées des ouvriers chargés du contrôle qualité et de la finition des lavabos en céramique, j’ai visité l’usine de [Lottmann Fensterbänke](https://www.helopal.com/unternehmen/). J’ai suivi les ouvriers pendant la tâche (shadowing) et je les ai interrogés afin d’identifier les bonnes pratiques et les difficultés inhérentes à la tâche manuelle, en observant comment l’environnement physique façonne leur travail. L’atelier est bruyant et sale : j’ai donc privilégié un retour visuel plutôt qu’auditif pour l’interface.',
          ],
        },
        {
          title: 'Modèle de tâche',
          short: 'J’ai modélisé un scénario de collaboration humain-robot (HRC) sans barrière, dans lequel les artisans de Lottmann effectuent le contrôle qualité et le polissage avec l’aide d’un cobot.',
          paragraphs: [
            'J’ai synthétisé les données recueillies lors de l’enquête contextuelle et passé en revue la littérature scientifique sur la conception d’interfaces permettant de contrôler des cobots industriels et de semi-automatiser des procédés de fabrication sur mesure. J’ai conçu le modèle de répartition des tâches pour qu’il se rapproche de la pratique d’origine des ouvriers tout en réduisant l’effort physique qu’elle exigeait, en confiant le polissage au robot.',
          ],
        },
        {
          title: 'Prototypage itératif',
          imageCaption: 'Aperçu de la configuration C1 (à titre illustratif).',
          short: 'J’ai esquissé 4 variantes d’interaction par projection et je les ai révisées de manière itérative avec des ingénieurs de recherche de l’AIT et des ingénieurs de Profactor jusqu’à obtenir une version validée.',
          paragraphs: [
            'À partir du modèle de répartition des tâches, j’ai imaginé une interface par projection pour médier l’exécution de la tâche. L’agent humain (HA) (c’est-à-dire l’ouvrier) et l’agent robotique (RA) (c’est-à-dire le cobot) collaborent de façon fluide, mais toujours séquentielle : 1. L’ouvrier marque les défauts de surface avec un stylo, en traçant le périmètre de la zone à polir et la trajectoire à suivre. 2. Le système robotique scanne la vasque et affiche les marques détectées au moyen de rectangles bleus que les utilisateurs peuvent supprimer. 3. L’ouvrier définit ou ajuste des paramètres comme la pression et la trajectoire et lance le polissage automatisé.',
            'Pour concevoir sur tout le spectre numérique-physique, j’ai proposé deux supports qui diffèrent en termes de résolution et de portabilité : directement sur la pièce ou sur un écran tactile (c’est-à-dire comme interface utilisateur graphique portable – GUI), dans quatre configurations :\n- **C1 :** marquer et modifier sur la pièce.\n- **C2 :** marquer sur la pièce, modifier sur l’écran tactile.\n- **C3 :** marquer sur l’écran tactile, modifier sur la pièce.\n- **C4 :** marquer et modifier sur l’écran tactile.',
            'J’ai esquissé les configurations numériquement avec Procreate. Lors de critiques de design régulières, j’ai revu et amélioré les configurations esquissées de façon itérative, jusqu’à ce que des ingénieurs experts en informatique centrée sur l’humain les valident.',
          ],
        },
        {
          title: 'Tests utilisateurs',
          short: 'J’ai développé une simulation en RV au [AIT Technology Experience Lab](https://www.ait.ac.at/en/technology-experience-lab) et l’ai testée avec 28 participants pour identifier la configuration optimale en termes de performance dans la tâche et d’expérience utilisateur (UX).',
          imageCaptions: ['Capture d’écran illustrative de la configuration C3.', 'Capture d’écran illustrative de la configuration C4.', ''],
          paragraphs: [
            'Avec l’aide d’un ingénieur logiciel junior, j’ai transformé mes esquisses numériques en une simulation en réalité virtuelle (RV) pour reproduire et tester le scénario d’usage de façon immersive. Nous avons développé la simulation dans **Unity** pour le casque **Varjo XR-3**, avec un stylo imprimé en 3D suivi par un HTC Vive Tracker.',
            'Les participants ont inspecté et poli en RV autant de lavabos que possible en 10 minutes par condition. L’étude suivait un plan intra-sujets avec un ordre des conditions aléatoire, et les participants pensaient à voix haute tout au long de la tâche. Avant les conditions expérimentales, chaque participant a suivi une démo d’introduction pour s’habituer à l’environnement de RV.',
            'Sur 30 participants, j’ai retenu 28 cas valides pour l’analyse et exclu 2 en raison de sessions incomplètes :\n- **Étude pilote :** 5 ouvriers qualifiés de Lottmann, dans leur usine en Haute-Autriche.\n- **Étude principale :** 23 personnes au profil technique, recrutées via le panel de participants de l’AIT et parmi les étudiants de la TU Wien, à l’Extended Reality Lab de l’AIT à Vienne.',
            'Mesures de performance (par condition) :\n- **Temps d’exécution :** le temps moyen (en secondes) nécessaire pour polir et livrer une pièce.\n- **Lavabos livrés :** le nombre de pièces polies et livrées dans les 10 minutes.\n- **Taux de défauts non détectés :** le nombre de défauts non marqués divisé par le nombre total de défauts générés (c’est-à-dire la proportion de points manqués) comme mesure de la précision de la tâche.',
            'Questionnaires et entretien :\n- **Questionnaire préalable :** affinité pour l’interaction technologique (ATI ; [Franke et al., 2019](https://ati-scale.org/)), expérience préalable des machines industrielles (12 types de robots, adapté de Schomakers et al., 2021), ainsi qu’*anxiété face aux robots* et *implications éthiques* issues de TAM Reloaded (TAM-R; [Bröhl et al., 2016](https://link.springer.com/chapter/10.1007/978-3-319-40548-3_16)).\n- **Questionnaire après chaque condition :** charge de travail (NASA-TLX ; Hart & Staveland, 1988), expérience utilisateur (UX; UEQ-S ; Schrepp et al., 2017), acceptation technologique (12 facteurs de TAM-R) et *confiance dans l’automatisation* (un item adapté de Beller et al., 2013). Pour contrôler l’habituation, j’ai inversé les points d’ancrage de certains items d’une condition à l’autre.\n- **Entretien semi-directif :** un débriefing d’environ 15 minutes autour de trois questions :\n  1. Imaginez collaborer avec le robot pour polir des surfaces à l’avenir. Laquelle des quatre configurations préféreriez-vous, et pourquoi ?\n  2. Quels sont les principaux avantages et inconvénients de chacune des quatre conditions ?\n  3. Si vous pouviez changer la position et les fonctionnalités des dispositifs au poste de travail, à quoi ressemblerait cette cinquième configuration ?',
          ],
        },
        {
          title: 'Résultats',
          short: 'J’ai triangulé les données pour identifier la configuration d’interface optimale en termes d’expérience utilisateur (UX).',
          chart: {
            title: 'Résultats du pré-questionnaire, moyennes',
            caption: 'SD = écart type.',
            groups: [
              {
                title: 'Affinité technologique (ATI, 1–6)',
                items: [
                  { label: 'Sous-échantillon usine (N = 5)' },
                  { label: 'Sous-échantillon laboratoire (N = 23)' },
                ],
              },
              {
                title: 'Familiarité avec les robots (1–5)',
                items: [
                  { label: 'Sous-échantillon usine (N = 5)' },
                  { label: 'Sous-échantillon laboratoire (N = 23)' },
                ],
              },
              {
                title: 'Anxiété face aux robots (TAM-R, 1–7)',
                items: [
                  { label: 'Sous-échantillon usine (N = 5)' },
                  { label: 'Sous-échantillon laboratoire (N = 23)' },
                ],
              },
              {
                title: 'Implications éthiques (TAM-R, 1–7)',
                items: [
                  { label: 'Sous-échantillon usine (N = 5)' },
                  { label: 'Sous-échantillon laboratoire (N = 23)' },
                ],
              },
            ],
          },
          bottomImage: { caption: 'Codage ouvert des transcriptions verbatim des entretiens post-tâche.' },
          postChart: {
            title: 'Résultats du questionnaire après chaque configuration, moyennes',
            subtitle: 'N = 28. Les participants ont rempli le questionnaire après chacune des quatre conditions.',
            caption: 'SD = écart type.',
            groups: [
              {
                title: 'Charge de travail (NASA-TLX, somme brute 6–60)',
                note: 'Pour la charge de travail, les scores bas sont meilleurs.',
                items: [
                  { label: 'C1 : pièce' },
                  { label: 'C2 : pièce + écran tactile' },
                  { label: 'C3 : écran tactile + pièce' },
                  { label: 'C4 : écran tactile' },
                ],
              },
              {
                title: 'Expérience utilisateur (UX) globale (UEQ-S, de −3 à +3)',
                items: [
                  { label: 'C1 : pièce' },
                  { label: 'C2 : pièce + écran tactile' },
                  { label: 'C3 : écran tactile + pièce' },
                  { label: 'C4 : écran tactile' },
                ],
                subgroups: [
                  {
                  title: 'Qualité pragmatique (UEQ-S, de −3 à +3)',
                  items: [
                    { label: 'C1 : pièce' },
                    { label: 'C2 : pièce + écran tactile' },
                    { label: 'C3 : écran tactile + pièce' },
                    { label: 'C4 : écran tactile' },
                  ],
                },
                  {
                  title: 'Qualité hédonique (UEQ-S, de −3 à +3)',
                  items: [
                    { label: 'C1 : pièce' },
                    { label: 'C2 : pièce + écran tactile' },
                    { label: 'C3 : écran tactile + pièce' },
                    { label: 'C4 : écran tactile' },
                  ],
                },
                ],
              },
              {
                title: 'Confiance dans l’automatisation (1–7)',
                items: [
                  { label: 'C1 : pièce' },
                  { label: 'C2 : pièce + écran tactile' },
                  { label: 'C3 : écran tactile + pièce' },
                  { label: 'C4 : écran tactile' },
                ],
              },
            ],
          },
          paragraphs: [
            'Pour comparer les conditions et défendre le bien-être des utilisateurs finaux, j’ai combiné des données quantitatives (la performance dans la simulation en RV et les scores des questionnaires après chaque condition) avec des enseignements qualitatifs (une analyse thématique des transcriptions d’entretiens et des notes d’observation).',
            '**Caractéristiques de l’échantillon :** 71 % des participants se sont identifiés comme hommes et 29 % comme femmes (N = 28), avec un âge moyen de 39 ans (SD = 13). L’échantillon était globalement favorable à la technologie. Parmi les participants en laboratoire (N = 23), 82,6 % avaient déjà utilisé la RV et en appréciaient surtout l’immersion et le réalisme, mais beaucoup trouvaient fatigant de porter le casque longtemps.',
            '**Performance :** les participants étaient significativement plus rapides et productifs en travaillant uniquement avec l’écran (C4), mais sa mauvaise résolution gênait une détection soigneuse des défauts. C1 était le meilleur compromis entre temps, pièces livrées et défauts manqués.',
            '**Expérience subjective :** aucune configuration ne s’est clairement démarquée ; chacune avait des avantages et des inconvénients, avec une marge d’amélioration. L’expérience utilisateur (UX) globale et la qualité pragmatique, les dimensions individuelles de la charge de travail et l’acceptation technologique ne différaient pas significativement. Des différences significatives sont apparues uniquement pour la qualité hédonique (UEQ-S, de −3 à +3), plus élevée en C4 (M = 1,07) qu’en C2 (M = 0,63), et pour la *confiance dans l’automatisation* (1–7), plus élevée en C3 (M = 5,82) qu’en C2 (M = 5,32).',
            '**Analyse des données qualitatives :** une analyse thématique des transcriptions d’entretiens et des notes d’observation a fait émerger ces thèmes :\n- Les défauts paraissaient flous sur le moniteur, si bien que les participants vérifiaient le lavabo lui-même avant de marquer.\n- Alterner entre la pièce et le moniteur était fatigant et déroutant, si bien que les participants préféraient travailler à un seul poste.\n- Les participants appréciaient malgré tout le moniteur pour sa vue d’ensemble de toute la pièce, sans pour autant s’y fier seul.\n- Les préférences dépendaient de caractéristiques personnelles, comme la taille et la vue, ce qui plaide pour une configuration personnalisable.\n- L’interface semblait intuitive et explicite, mais ses touches étaient trop petites et trop rapprochées pour être sélectionnées avec précision au stylet.\n- Les participants en laboratoire ont trouvé fastidieux de régler les paramètres de polissage, tandis que les ouvriers de l’usine ont proposé davantage d’options pour une finition précise.',
            '**Limites :**\n- Accent mis sur la tâche plutôt que sur les facteurs contextuels.\n- Influence de la présence des chercheurs et de la rémunération.\n- Effets secondaires de la RV.\n- Barrières linguistiques.',
          ],
        },
        {
          title: 'Recommandations de conception',
          short: 'J’ai formulé des recommandations de conception pour l’interface finale, mise en œuvre par le partenaire industriel [Profactor](https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/).',
          paragraphs: [
            'J’ai dégagé 4 recommandations de conception pour orienter la configuration finale de l’interface :\n- Réduire au minimum les déplacements et l’interaction dispersée dans l’espace.\n- Conserver une interface personnalisable.\n- Utiliser un écran mobile avec zoom et luminosité réglable, pour avoir une vue d’ensemble de la zone à polir et commander le robot à distance.\n- Utiliser la vasque comme référence pour marquer les défauts, puis la vérifier au toucher.',
            'La solution a finalement été mise en œuvre par [Profactor](https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/) dans un prototype interactif tangible.',
          ],
        },
      ],
      results: [
        'Je suis coautrice d’un article publié au [6th International Workshop on Virtual, Augmented, and Mixed-Reality for Human-Robot Interactions](https://publications.ait.ac.at/en/publications/unlocking-the-potential-of-virtual-reality-in-human-robot-interac/) (HRI 2023).',
        'Concept approfondi par des chercheurs de l’AIT Center for Technology Experience et utilisé comme base pour [d’autres publications](https://dl.acm.org/doi/epdf/10.1145/3594739.3610719).',
        'Mis en œuvre par le partenaire industriel [Profactor](https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/).',
      ],
      learnings: [
        'J’ai affiné mes compétences en design numérique et en esquisse.',
        'J’ai utilisé plusieurs outils de recherche et méthodes d’analyse pour parvenir à une triangulation.',
        'J’ai amélioré mes compétences de rédaction et de présentation en anglais et en allemand.',
        'Travail d’équipe dans un environnement multiculturel et interdisciplinaire.',
      ],
    },
    {
      subtitle: 'Stagiaire UX designer en agence digitale',
      tags: ['Design CX', 'Agile', 'Wireframing', 'UAT', 'Stage'],
      summary:
        'Un stage curriculaire de 6 mois dans une agence digitale : idéation, conception et tests de plateformes web pour le Consortium pour l’innovation technologique de l’Union des Chambres de commerce italiennes, avec une approche Agile.',
      role: 'Stagiaire UX Design',
      problem:
        'Le Consortium pour l’innovation technologique de l’[Union des Chambres de commerce italiennes](https://www.unioncamere.gov.it/) a commandé la refonte de deux plateformes web autour de leurs utilisateurs, avec une livraison selon une approche Agile.',
      roleDetail: [
        'J’ai créé des personas par recherche documentaire (desk research).',
        'J’ai esquissé un parcours client pour cartographier l’expérience utilisateur (UX).',
        'J’ai créé des wireframes de pages web avec le jeune designer graphique et je me suis coordonnée avec l’équipe de développement pour la passation des fonctionnalités.',
        'J’ai préparé le tableur des tests d’acceptation utilisateur (UAT) internes.',
      ],
      outcomes: [
        'Wireframes revus et ajustés selon les retours des parties prenantes.',
        'Plusieurs cycles de tests Alpha pour repérer bugs et problèmes d’utilisabilité avant la mise en ligne.',
        'Plateformes web lancées dans leur version complète fin 2022.',
      ],
      background: [
        { label: 'Projets', text: 'Deux projets principaux commandés par le Consortium pour l’innovation technologique de l’[Union des Chambres de commerce italiennes](https://www.unioncamere.gov.it/).' },
        { label: 'Méthode', text: 'Design Thinking, conception centrée utilisateur et prototypage Agile.' },
      ],
      process: [
        {
          title: 'Idéation',
          short: 'Consultation des parties prenantes, personas, parcours client.',
          paragraphs: [
            'Les projets ont commencé par une consultation avec les parties prenantes pour identifier les principales exigences de conception.',
            'J’ai mené une recherche documentaire (desk research) pour élaborer des personas des principaux groupes d’utilisateurs auxquels la plateforme web était destinée. J’ai créé une carte du parcours client (customer journey map) pour visualiser les actions et l’état d’esprit des utilisateurs à travers les points de contact, et identifier les points de friction et les opportunités de conception.',
          ],
        },
        {
          title: 'Conception itérative',
          short: 'Wireframes dans Miro, revus avec l’équipe interne et les parties prenantes externes.',
          paragraphs: [
            'Avec le jeune designer graphique, j’ai créé des wireframes de pages web dans un [tableau Miro](https://miro.com/). Nous avons progressivement revu et ajusté les prototypes selon les retours des parties prenantes.',
          ],
        },
        {
          title: 'Débogage',
          short: 'Tableur UAT et cycles de tests Alpha.',
          paragraphs: [
            'J’ai préparé le tableur des tests d’acceptation utilisateur (UAT) internes et travaillé avec l’équipe de développement sur plusieurs cycles de tests Alpha avant la mise en ligne, pour identifier bugs et problèmes d’utilisabilité.',
            'Les projets se sont poursuivis après la fin de mon stage en juillet 2022, et les plateformes web sont sorties dans leur version complète fin 2022.',
          ],
        },
      ],
      learnings: [
        'Le développement Agile dans l’environnement en constante évolution d’une agence digitale.',
        'Compétences créatives et de résolution de problèmes en idéation et en conception.',
        'Travail d’équipe avec des designers et des développeurs sur les livrables UX.',
        'Rédaction de rapports et présentations aux parties prenantes.',
      ],
    },
  ],

  masterHci: {
    title: 'Master en IHM',
    intro: 'Projets auxquels j’ai contribué pendant mon master en [interaction humain-machine](https://corsi.unitn.it/en/human-computer-interaction), entre Trente et Vienne.',
  },

  uniProjects: [
    {
      imageAlt: 'Esquisse du concept : l’écran d’un téléphone montre des arbres virtuels et un banc devant l’entrée d’une station de métro, qui poussent à mesure qu’un capteur compte les passants',
      subtitle: 'Imaginer une installation en réalité augmentée à Vienne',
      tags: ['Recherche générative', 'UXR qualitative', 'Maquettes'],
      university: 'TU Wien — MSc Media and Human-Centered Computing (Erasmus)',
      course: 'Design Thinking — Idéation',
      role: 'Chercheuse et créative dans une équipe horizontale',
      method: 'Design thinking, recherche qualitative, atelier et jeux de conception',
      output: 'Résultats de recherche, concept de design',
      brief:
        'Projet de groupe : une application de réalité augmentée pour encourager les gestes écologiques et l’usage de l’espace public dans le quartier de [Seestadt Aspern](https://www.seestadt.at/de/aktuelles), à Vienne.',
      steps: [
        { title: 'Explorer Seestadt', text: 'Lors d’une visite guidée, nous avons constaté un manque de verdure et une faible utilisation des espaces publics.' },
        { title: 'Idéer', text: 'Un système de RA projetant des arbres et des objets virtuels pour animer l’espace gris devant la station de métro.' },
        { title: 'Littérature et experts', text: 'J’ai étudié la littérature et interrogé 3 experts d’applications VR/RA centrées utilisateur sur les facteurs humains à prendre en compte.' },
        { title: 'Sondes culturelles', text: 'Deux défis hebdomadaires sur la mobilité durable et sur les équipements que les habitants aimeraient avoir près de chez eux.' },
        { title: 'Personas et scénarios', text: 'Des parcours utilisateurs pour identifier les points de friction et les pistes de conception.' },
        { title: 'Atelier de conception', text: 'Définition du mobilier de l’installation et de critères pour éviter la surcharge visuelle.' },
        { title: 'Jeu de conception', text: 'Un jeu de plateau sur ce que l’on ressent en partageant un espace virtuel et en le modifiant collectivement.' },
        { title: 'Objet provocateur', text: 'Une affiche plaidant pour plus de voitures, testée à Seestadt et à la TU Wien.' },
      ],
      result:
        'Un mobilier modulaire et accessible, équipé de capteurs et d’un QR code, et un environnement en RA où des plantes poussent à mesure que le nombre d’usagers du métro augmente.',
      learnings: [
        'Adoption d’un état d’esprit design thinking.',
        'Utilisation de multiples outils de recherche et de création.',
        'Résolution de problèmes et coordination d’équipe malgré les contraintes du confinement.',
      ],
    },
    {
      title: 'Plateforme d’e-learning',
      imageAlt: 'Diagramme entité-association dans Miro : les entités élève, leçon, activité et image avec leurs attributs, et les actions créer, lire, modifier et supprimer pour chacune',
      subtitle: 'Pour des élèves à besoins éducatifs particuliers',
      tags: ['Design accessible', 'Prototypage itératif', 'Évaluation heuristique'],
      university: 'Université de Trente — MSc Human-Computer Interaction',
      course: 'Technologies éducatives',
      role: 'UX designer dans une équipe horizontale',
      method: 'Conception centrée utilisateur, approche itérative',
      output: 'Wireframes haute fidélité de l’interface de la plateforme',
      brief:
        'Projet de groupe : conception d’une plateforme d’e-learning pour des élèves ayant des troubles de l’apprentissage, sous la supervision de psychologues cognitivistes et de développeurs web.',
      steps: [
        { title: 'Concevoir pour l’accessibilité', text: 'Revue des principes WCAG et recherche bibliographique pour concevoir une plateforme d’apprentissage destinée aux élèves dyslexiques.' },
        { title: 'Définition des exigences utilisateur', text: 'Questions-réponses avec le comité d’experts sur les utilisateurs finaux, le contexte d’usage et les fonctionnalités clés. Nous avons travaillé sur l’interface enseignant.' },
        { title: 'Architecture de l’information', text: 'Diagrammes entité-relation et modèles de tâches pour des scénarios comme l’enseignement synchrone ou asynchrone.' },
        { title: 'Conception de la maquette', text: 'Croquis papier, puis wireframes dans InVision et Miro.' },
      ],
      result:
        'Une maquette à laquelle experts et professeurs ont attribué la note maximale, destinée à rejoindre la plateforme complète pour les écoles du Trentin-Haut-Adige, en Italie.',
      learnings: [
        'Travail d’équipe interdisciplinaire.',
        'Diagrammes pour retracer le parcours utilisateur et identifier les fonctionnalités clés.',
        'Coordination avec les parties prenantes.',
      ],
    },
    {
      title: 'MyTē',
      images: [
        { alt: 'Emballage MyTē dans l’herbe, près d’une fleur de mauve : un porte-bocal en carton crème avec le logo rond MyTē et le slogan « your essence infused », qui tient un bocal de thé' },
        { alt: 'Le porte-bocal MyTē vu du dessus : à l’intérieur, une boule à thé en maille, une ficelle verte avec des pâquerettes et, au premier plan, un bocal en verre de tisane en vrac' },
      ],
      subtitle: 'Identité de marque et emballage pour des mélanges de thé personnalisés',
      university: 'Université de Trente — MSc Human-Computer Interaction',
      course: 'Design visuel',
      role: 'Designer visuelle (projet individuel)',
      method: 'Conception d’identité de marque, design d’emballage, prototypage',
      output: 'Logo, étiquette et prototype d’emballage',
      tags: ['Design visuel', 'Branding', 'Design d’emballage'],
      brief:
        'Projet individuel : une marque et un produit pour des mélanges de tisanes personnalisés, créés pendant que j’apprenais les bases de l’Adobe Creative Suite.',
      steps: [
        { title: 'Concept de marque', text: 'MyTē, une marque de thé dont les mélanges sont adaptés à chaque client, résumée par le slogan « your essence infused ».' },
        { title: 'Création du logo', text: 'Dans Adobe Illustrator, j’ai dessiné un logo au trait : une tasse d’où s’élève un brin de feuilles, dans une étiquette ronde.' },
        { title: 'Supports de marque', text: 'J’ai composé l’étiquette et les supports de marque dans Illustrator et InDesign, avec une palette douce crème et verte qui évoque les plantes.' },
        { title: 'Création du produit', text: 'Un porte-bocal en carton crème avec des poignées découpées, qui tient un bocal de thé en vrac et une boule à thé, noué d’une ficelle verte.' },
      ],
      result:
        'Un coffret de thé prêt à offrir, avec une identité de marque cohérente, du nom et du logo jusqu’à l’emballage.',
      learnings: [
        'Pratique d’Adobe Illustrator et d’InDesign.',
        'Construction d’une identité de marque cohérente, du nom à l’emballage.',
        'Passage d’un concept à un prototype de produit physique.',
      ],
    },
  ],

  references: [
    { date: 'Décembre 2026', context: 'Trainee en Engineering Doctorate, COROB · projet européen Horizon Europe' },
    { date: 'Novembre 2026', context: 'Trainee en Engineering Doctorate, Université de technologie d’Eindhoven' },
    { date: 'Février 2026', context: 'Trainee en Engineering Doctorate, COROB · projet européen Horizon Europe' },
    { date: 'Juin 2024', context: 'Tutrice, DXB110 Principles of Interaction and UX Design' },
    { date: 'Juin 2023', context: 'Bourse de doctorat, Australian Cobotics Centre' },
    { date: 'Avril 2023', context: 'Chercheuse diplômée, AIT Center for Technology Experience' },
  ],
};
