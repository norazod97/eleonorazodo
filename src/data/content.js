// All editable text for the site lives here.
// Paths under public/ are referenced relative to the site root (no leading slash)
// so they work at https://<user>.github.io/<repo>/.

export const profile = {
  name: 'Eleonora Zodo',
  nickname: 'Eleonora',
  greeting: 'Ciao!',
  tagline: 'Researcher in Human-Robot Collaboration:\nI investigate how humans interact with Physical AI.',
  // Phrases in the tagline that must never break across lines
  keepTogether: ['Human-Robot Collaboration', 'Physical AI'],
  photo: 'images/profile.jpg',
  landingPhoto: 'images/profile-landing.jpg',
  email: 'eleonora.zodo@gmail.com',
  linkedin: 'https://www.linkedin.com/in/eleonora-zodo/',
  offer: {
    title: 'What I offer to my employer:',
    items: [
      'Ability to learn and intellectual honesty, with an inquisitive and reflective approach.',
      'Lateral thinking for creative problem solving.',
      'Experience working in diverse teams (in terms of age, expertise, nationality and walks of life) with a sensitive, collaborative and open-minded attitude.',
    ],
  },
};

export const cv = {
  // Put your CV file at public/cv/Eleonora_Zodo_CV.pdf
  pdf: 'cv/Eleonora_Zodo_CV.pdf',
  pdfName: 'Eleonora_Zodo_CV.pdf',
};

// "My Story" — DRAFT: rewrite these paragraphs in your own words.
export const story = {
  intro: 'Vision developed along the way, knowledge built step by step.',
  // Personal timeline, from the "I'm not a robot" poster. Oldest first.
  path: [
    {
      place: 'Milan, Italy',
      when: 'On a breezy late summer ’97 evening…',
      text: 'Born and raised in Milan — but nobody taught me how to be a **fashion victim**.',
      image: {
        src: 'images/story-milan.jpg',
        alt: 'The glass dome of the Galleria Vittorio Emanuele II in Milan, seen from below',
        portrait: true,
        author: 'Alessandro Rossi',
        authorUrl: 'https://unsplash.com/@allered?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
        sourceUrl: 'https://unsplash.com/photos/the-ceiling-of-a-building-with-a-glass-dome-7DMhEQQqKsM?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
      },
    },
    {
      place: 'Düsseldorf, Germany',
      when: 'At 21, time to leave the nest…',
      text: 'Thanks to an **Erasmus scholarship**, I completed the 3rd semester of my **BSc in Psychological Sciences and Techniques** at Heinrich Heine University and learnt **Deutsch**.',
      image: {
        src: 'images/story-duesseldorf.jpg',
        alt: 'Glass ball reflecting the Düsseldorf skyline and Rheinturm at sunset',
        portrait: true,
        author: 'Webster Mutisya',
        authorUrl: 'https://unsplash.com/@endlesimagiation?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
        sourceUrl: 'https://unsplash.com/photos/a-ball-sitting-in-the-middle-of-a-body-of-water-q-JIcUKP04w?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
      },
    },
    {
      place: 'Trento, Italy',
      when: 'Escaping Covid, hiding in remote valleys…',
      text: 'At 23, I was accepted into the **Master’s program in Human-Computer Interaction** at the University of Trento: together with 24 other students, I studied how to integrate **human factors** into technology design and wandered in the **Dolomites**.',
      image: {
        src: 'images/story-trento.jpg',
        alt: 'Jagged Dolomite peaks above a wooden mountain hut and green meadows',
        author: 'Luca',
        authorUrl: 'https://unsplash.com/@luca1898_?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
        sourceUrl: 'https://unsplash.com/photos/a-mountain-range-with-a-small-cabin-in-the-foreground-7pqniW5rLtg?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
      },
    },
    {
      place: 'Vienna, Austria',
      when: 'A 2nd Erasmus at 24, right across the border…',
      text: 'I won a scholarship to study at **TU Wien** for one semester, then – after a short break working as an **intern** for an Italian digital agency – I returned to this beautiful capital to write a **research thesis on Human-Robot Collaboration** at the Austrian Institute of Technology.',
      image: {
        src: 'images/story-vienna.jpg',
        alt: 'The colourful façade of the Hundertwasserhaus in Vienna',
        portrait: true,
        author: 'steffen wienberg',
        authorUrl: 'https://unsplash.com/@wnbrg?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
        sourceUrl: 'https://unsplash.com/photos/a-tall-building-with-many-windows-and-balconies-yvdozpQAKCU?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
      },
    },
    {
      place: 'Brisbane, Australia',
      when: 'Bold enough to start a PhD at 26…',
      text: 'With a master’s diploma in my pocket, I flew down under to continue my research at the **Australian Cobotics Centre**, in the **sunshine**. After my first year, I moved back to Europe and chose a more applied path with the Engineering Doctorate at TU/e.',
      image: {
        src: 'images/story-brisbane.jpg',
        alt: 'Palm trees and the South Bank lagoon with the Brisbane skyline',
        portrait: true,
        author: 'ROMAIN TERPREAU',
        authorUrl: 'https://unsplash.com/@romainterpreau?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
        sourceUrl: 'https://unsplash.com/photos/people-on-beach-during-daytime-fA7Xd3dwkaQ?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
      },
    },
    {
      place: 'Eindhoven, The Netherlands',
      when: 'Transferring to a more applied research track…',
      text: 'Now I am in the final stretch of an [Engineering Doctorate in Designing Human-System Interaction](https://www.tue.nl/en/education/graduate-school/engd-designing-human-system-interaction/) at TU/e Eindhoven, realizing that **learning is never-ending**.',
      image: {
        src: 'images/story-eindhoven.jpg',
        alt: 'The saucer-shaped Evoluon building in Eindhoven, lit blue at night',
        author: 'ruddy.media',
        authorUrl: 'https://unsplash.com/@ruddymedia?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
        sourceUrl: 'https://unsplash.com/photos/space-building-sN8LGWF7A0I?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
      },
    },
  ],
  facts: {
    title: 'Side activities',
    // Photo gallery. Text supports **bold** and [links](url).
    gallery: [
      {
        image: 'images/fact-alpbach.jpg',
        alt: 'Eleonora with seven other young people in front of the “Recharge Europe” wall at the European Forum Alpbach',
        text: 'I am a board member of [Club Alpbach Italy](https://alpbach-italia.lovable.app/board) (formerly Club Alpbach Trentino), which I joined after winning a scholarship to participate in the [European Forum Alpbach 2022](https://www.alpbach.org/). I have covered the roles of social media manager and fundraising & alumni engagement.',
      },
      {
        image: 'images/fact-scouts.jpg',
        alt: 'A large group of scouts sitting together on a cobbled square in front of a domed church',
        text: 'When I was 9 years old, I joined the [CNGEI](https://cngei.it/) secular scout movement in Italy. Once an adult, I volunteered as a scout leader for scouts aged 8–16. **Once a scout, always a scout.**',
      },
      {
        image: 'images/fact-donatues.jpg',
        alt: 'Friends smiling around a table set for an Italian dinner, with Italian flag bunting overhead',
        text: 'I am part of the [Donatues](https://donatues.com/) community: from time to time I like to host an **Italian dinner** for **neurodivergent** students on TU/e campus.',
        note: 'Faces blurred at the request of some of the individuals portrayed.',
      },
      {
        image: 'images/fact-atm.jpg',
        alt: 'Group photo in a tiled courtyard, with some people holding up a hand-drawn paper collage',
        text: 'In 2026, I was selected with 24 other young changemakers for the 3rd edition of the [Académie des Talents Méditerranéens](https://www.academie-des-talents-med.com/en) (ATM), with training online, in Marseille and in Tunis. My project with the cooperative Maroc Nature Culture promotes **responsible tourism in rural Morocco** and forms cultural mediators and tour guides among the Moroccan diaspora in Europe. I introduce it in [this podcast episode](https://www.radiogrenouille.com/tous-les-episodes/atm-podcast-sustainable-tourism/), in my bad French.',
      },
    ],
    closing: 'I read, run, sing, share and I stay curious.\nI don’t like heuristics, but mistakes make us human.',
  },
  skills: [
    'User research',
    'Contextual inquiry',
    'Task modelling',
    'Mixed-methods studies',
    'Think-aloud & interviews',
    'Thematic analysis',
    'Sketching & wireframing',
    'VR / Mixed Reality prototyping',
    'Worker-centred design',
    'Workshop facilitation',
  ],
};

// Order = most recent first (the homepage previews the first entries).
// Optional per-step fields: image, images (gallery), imageMaxWidth, wide.
export const projects = [
  {
    slug: 'corob-welding-hrc',
    ongoing: true,
    title: "Enhancing Welders' Autonomy and Competence in the Face of Automation",
    subtitle: 'Designing human-machine interfaces to control multi-robot cells for custom arc metal welding',
    organisation: 'Eindhoven University of Technology (TU/e) — Engineering Doctorate in Designing Human-System Interaction',
    organisationUrl: 'https://www.tue.nl/en/education/graduate-school/engd-designing-human-system-interaction/',
    location: 'Eindhoven, Netherlands',
    cover: 'images/corob-cell.jpg',
    summary:
      'A study combining interviews, a survey and experiments on how AI-powered multi-robot welding cells will change welders’ practice, and how the design of a Human-in-the-Loop system can support their psychological wellbeing.',
    role: 'Engineering Doctorate (EngD) Trainee',
    methods: 'Design case study: documentation analysis, contextual inquiry, survey, scenario-based focus groups, METUX analysis',
    output: 'Design implications, interface concept, NordiCHI ’26 paper',
    funding: {
      before: 'COROB (Cooperative robotics powered by AI and data for flexible production cells) project is funded by the EU’s ',
      linkText: 'Horizon Europe',
      url: 'https://research-and-innovation.ec.europa.eu/funding/funding-opportunities/funding-programmes-and-open-calls/horizon-europe_en',
      after: ' program under Grant Agreement number 101120640. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union. Neither the European Union nor the granting authority can be held responsible for them.',
    },
    demos: [
      { label: 'GMAW welding', title: 'COROB Cooperative Welding Use Case Demonstrator', youtubeId: 'Q8nTQ_RERUA', url: 'https://www.youtube.com/watch?v=Q8nTQ_RERUA' },
      { label: 'WAAM repair', title: 'COROB WAAM Use Case Demonstrator', youtubeId: 'da92h24TwRM', url: 'https://www.youtube.com/watch?v=da92h24TwRM' },
    ],
    poster: { url: 'documents/poster-nordichi26.pdf', conference: 'NordiCHI ’26', conferenceUrl: 'https://sites.uwasa.fi/nordichi2026/' },
    tags: ['Human-robot collaboration', 'Human-centric manufacturing', 'HMI design', 'Mixed-methods user research'],
    problem:
      'The integration of advanced Machine Learning (ML) models to power robots is set to turn skilled welders into passive supervisors of automated processes. Automation promises to improve safety and productivity, but research has barely explored its impact on workers’ psychological needs.\nHow can the human-machine interface support welders’ sense of control and competence over the automated assembly and enable them to resolve failures at their root?',
    roleDetail: [
      'I conducted the contextual inquiry and expert interview at the [LORTEK](https://www.lortek.es/en) R&D centre to understand the functioning of a multi-robot cell to weld custom components and ideate a HITL (human-in-the-loop) solution.',
      'I distributed a scenario-based survey to smart manufacturing experts and welders (from the COROB consortium) to anticipate the user experience of the robotic cells’ operator.',
      'I conducted scenario-based focus groups (with user personas and workflow as probes) to identify potential issues related to end-user adoption of the robots.',
      'I analysed data via the lens of the METUX framework ([Peters & Hollanek, 2025](https://dl.acm.org/doi/10.14236/ewic/BCSHCI2025.1)) and translated findings into interface design guidelines.',
    ],
    outcomes: [
      'I mapped the friction points of moving from manual to robotic welding.',
      '5 design implications (e.g., progressive onboarding, approval checkpoints over AI-based decisions, alerts with guided error resolution).',
      'Low-code interface module to train ML models for defect detection (concept).',
    ],
    background: [
      {
        label: 'Context',
        text: '[COROB](https://corob-project.eu/), an EU Horizon Europe project developing two AI-powered multi-robot cells: jigless arc welding (GMAW) and tool repair via wire arc additive manufacturing (WAAM). My team at [TU/e](https://corob-project.eu/2024/08/19/meet-the-consortium-eindhoven-university-of-technology-tu-e/) led the human-centred UX design and evaluation of the COROB digital platform.',
      },
      {
        label: 'Project scope',
        text: 'Explore how the adoption of the robots will reshape operators’ manual work practices, and how the human-machine interface should be designed to support their basic psychological needs.',
      },
      {
        label: 'Method',
        text: 'Design case study ([Wulf et al., 2011](https://doi.org/10.1145/1958824.1958902)) using qualitative and quantitative research methods. I analysed the collected data inductively and deductively through the lens of the METUX framework ([Peters & Hollanek, 2025](https://dl.acm.org/doi/10.14236/ewic/BCSHCI2025.1)) to speculate on how the adoption of the robots will affect operators’ sense of autonomy and competence.',
      },
    ],
    process: [
      {
        title: 'Knowledge base',
        image: 'images/corob-workflow.jpg',
        imageCaption: 'Mapping of edge devices to derive task allocation and user workflow.',
        nda: true,
        short: 'I reviewed scientific publications and the technical documentation of the COROB consortium.',
        paragraphs: [
          'I reviewed the COROB project documentation to **map** the **functionalities and constraints** of the **two multi-robot cells** at their projected Technology Readiness Level (TRL) to derive a realistic Human-in-the-Loop configuration. The goal was to frame the role of welders as future early adopters of the technology and identify which skills are necessary to configure, monitor and inspect the final quality of the automated processes and which features the interface should integrate to facilitate process control.',
          'To maximize safety and efficiency, humans and robots share the workspace and goal but act sequentially: the scheduling falls under sequential collaboration ([Park et al., 2025](https://www.sciencedirect.com/science/article/pii/S0278612525002390)). My review of recent relevant publications revealed a **lack of studies** that consider **human factors** and the **psychological dimensions of user experience (UX)** when developing HMIs and designing the architecture of human-in-the-loop systems.',
        ],
      },
      {
        title: 'Contextual inquiry',
        short: 'I visited the [LORTEK R&D center](https://www.lortek.es/en) to shadow staff working on the development of the arc welding cells.',
        image: 'images/corob-cell.jpg',
        imageMaxWidth: 380,
        paragraphs: [
          'At the [LORTEK R&D centre](https://www.lortek.es/en) (main project partner), I shadowed the personnel in the arc welding cells and in the laboratory for destructive testing, observing how the physical environment shapes production and their interaction with digital tools. The goal was to understand what the transition from manual to automated manufacturing processes entailed and to ground the design of a data-rich interface for the multi-robot cells in field research. I conducted a semi-structured interview with a former manual welder now working as a robotic welding technician, with the mediation of a junior research engineer who helped with translation from English to Spanish/Euskera (and back) when needed.',
          'Through open coding, I identified themes such as the shift from tacit craft to data-driven inquiry, gains in safety and productivity versus loss of craftsmanship, the barrier of time-consuming set-up and rigid assembly execution, and upskilling via mentorship of automation experts.',
        ],
      },
      {
        title: 'Survey',
        short: 'I surveyed 12 industrial automation and welding experts, recruited via the [COROB consortium](https://corob-project.eu/meet-the-consortium/), to investigate the acceptance and perception of the technology and gather feedback on proposed task allocation and interaction modalities.',
        chart: {
          title: 'Survey results',
          subtitle: 'Mean scores out of 7. N = 12, measured on a 5-point Likert scale and linearly rescaled to a 7-point scale, the original format of TAM-R and HUROX. Higher scores indicate a more favourable attitude towards the technology.',
          collapsible: true,
          caption: 'Ethical and social implications (fear of job loss and of losing contact with colleagues) are reverse-coded, so a high score means little concern. Three ATI items are reverse-coded as well: using technology by choice, caring how a system works and going beyond the basics.',
          groups: [
            {
              title: 'Affinity for technology (ATI)', score: 5.26, sd: 0.74,
              items: [
                { label: 'Testing new functions', value: 6.25, level: 'high', desc: 'I like testing the functions of new technical systems.' },
                { label: 'Exploring systems in detail', value: 5.63, level: 'high', desc: 'I like to occupy myself in greater detail with technical systems.' },
                { label: 'Caring how a system works', value: 5.63, level: 'high', desc: 'It is enough for me that a technical system works; I don’t care how or why.' },
                { label: 'Understanding how a system works', value: 5.63, level: 'high', desc: 'I try to understand how a technical system exactly works.' },
                { label: 'Using a system to the full', value: 5.25, level: 'high', desc: 'I try to make full use of the capabilities of a technical system.' },
                { label: 'Getting to know new systems', value: 5.13, level: 'high', desc: 'I enjoy spending time becoming acquainted with a new technical system.' },
                { label: 'Going beyond the basics', value: 5, level: 'high', desc: 'It is enough for me to know the basic functions of a technical system.' },
                { label: 'Trying out new systems', value: 4.88, level: 'mid', desc: 'When I have a new technical system in front of me, I try it out intensively.' },
                { label: 'Using technology by choice', value: 4, level: 'mid', desc: 'I predominantly deal with technical systems because I have to.' },
              ],
            },
            {
              title: 'Technology acceptance (TAM-R)', score: 5.21, sd: 0.70,
              items: [
                { label: 'Subjective norm', value: 6.25, level: 'high', desc: 'Feeling that people who matter to me think I should use the robots.' },
                { label: 'Self-efficacy', value: 5.88, level: 'high', desc: 'Feeling confident that I can operate the robots.' },
                { label: 'Ethical implication (fear of job loss)', value: 5.75, level: 'high', desc: 'Worrying that the robots could take my job.' },
                { label: 'Social implication (fear of losing contact with colleagues)', value: 5.75, level: 'high', desc: 'Worrying that working with the robots would reduce contact with colleagues.' },
                { label: 'Perceived safety', value: 5.63, level: 'high', desc: 'Feeling safe when working near the robots.' },
                { label: 'Behavioural intention', value: 5.63, level: 'high', desc: 'Intending to use the robots once they are available.' },
                { label: 'Result demonstrability', value: 5.63, level: 'high', desc: 'Being able to explain to others the benefits of using the robots.' },
                { label: 'Job relevance', value: 5.5, level: 'high', desc: 'Finding the robots relevant to my job.' },
                { label: 'Perceived enjoyment', value: 5.5, level: 'high', desc: 'Finding it enjoyable to work with the robots.' },
                { label: 'Output quality', value: 5.5, level: 'high', desc: 'Expecting the robots to deliver high-quality work.' },
                { label: 'Perceived usefulness', value: 5.25, level: 'high', desc: 'Expecting the robots to improve my job performance.' },
                { label: 'Occupational safety', value: 5.13, level: 'high', desc: 'Expecting the robots to reduce health risks and physical strain at work.' },
                { label: 'Use behaviour', value: 4.75, level: 'mid', desc: 'Expecting to use the robots regularly in my daily work.' },
                { label: 'Perceived ease of use', value: 4.5, level: 'mid', note: 'moderate', desc: 'Finding the robots easy to operate.' },
                { label: 'Image', value: 4.38, level: 'mid', desc: 'Expecting that using the robots would raise my status among colleagues.' },
                { label: 'Data protection', value: 2.38, level: 'concern', note: 'clear concern', desc: 'Not wanting the robot to record personal information.' },
              ],
            },
            {
              title: 'Human-robot experience (HUROX)', score: 5.02, sd: 0.83,
              items: [
                { label: 'Satisfaction', value: 5.67, level: 'high', desc: 'Being pleased with working alongside the robots.' },
                { label: 'Learnability', value: 5.13, level: 'high', desc: 'Being able to use the system from the first encounter and become proficient with practice.' },
                { label: 'Controllability', value: 4.92, level: 'mid', desc: 'Feeling in control of the robots.' },
                { label: 'Trust', value: 4.38, level: 'mid', desc: 'Believing the robots will work as intended without harming anyone.' },
              ],
            },
          ],
        },
        paragraphs: [
          'To triangulate, I distributed an online survey via COROB consortium partners, in English, Castilian Spanish and Greek. The 12 respondents were engineers, welders and technicians employed in manufacturing, all men aged 21–41 with up to over 10 years of experience. They imagined operating a multi-robot welding cell and completed the Affinity for Technology Interaction (ATI; [Franke et al., 2019](https://ati-scale.org/)), TAM Reloaded (TAM-R; [Bröhl et al., 2016](https://link.springer.com/chapter/10.1007/978-3-319-40548-3_16)) and HUROX ([Apraiz et al., 2023](https://www.researchgate.net/publication/375406376_Development_and_validation_of_Human-Robot_Experience_HUROX_questionnaire_for_industrial_collaborative_contexts)) scales, plus open questions on interaction and data visualisation. I combined the scales to measure **higher-level UX dimensions**, excluding overlapping constructs. All three are validated **psychometric scales**.',
          'Respondents expected **high satisfaction**, i.e., *being pleased with working alongside the robots* (M = 5.67/7), and **good learnability**, i.e., *being able to use the system from the first encounter and become proficient with practice* (5.13). **Lower scores** went to **controllability**, i.e., *feeling in control of the robots* (4.92), and especially **trust**, i.e., *believing the robots will work as intended without harming anyone* (4.38). The clearest **concern** was **data protection**, i.e., *not wanting the robot to record personal information* (2.38).',
        ],
      },
      {
        title: 'Focus groups',
        image: 'images/corob-focus-group.jpg',
        nda: 'privacy',
        short: 'I ran design fiction workshops with domain experts to reflect critically on the future adoption of the robots in new environments and elicit user needs and pain points.',
        paragraphs: [
          'Attempts to physically visit local welding companies and schools were not successful, so I organized **two online, scenario-based focus groups**:\n- **COROB stakeholders** (30 min): a senior automation engineer, two researchers in digitalisation and robotic control, an IIoT data architect and a software engineer with expertise in anthropology.\n- **External experts** (75 min), recruited via my professional network: a digital transformation consultant in metalworking and former welder, a UX/UI consultant with a PhD in HRI, and a senior HRI scientist.',
          'Participants walked through workflow probes of each cell and four fictional personas, from a senior welder with 30 years of experience to a junior robotics engineer, and discussed where operators would feel in or out of control.',
        ],
      },
      {
        title: 'Data analysis and synthesis via the METUX framework',
        imageCaption: 'Me & my poster at NordiCHI ’26.',
        image: 'images/corob-nordichi-poster.jpg',
        imageMaxWidth: 300,
        imageAlt: 'Eleonora Zodo next to her poster at NordiCHI ’26',
        link: { label: 'See the conference poster', url: 'documents/poster-nordichi26.pdf' },
        short: 'I analysed the data collected in each phase to speculate on how the initial adoption of the robots in a task-oriented interaction affects users’ perceived autonomy and competence (via the METUX matrix).',
        paragraphs: [
          'I triangulated the findings across the three sources and mapped them onto autonomy, competence and relatedness through the **METUX framework** (Motivation, Engagement and Thriving in UX; [Peters & Hollanek, 2025](https://dl.acm.org/doi/10.14236/ewic/BCSHCI2025.1)). METUX describes if and how a technology – and its design – satisfies or frustrates three basic psychological needs: **autonomy**, i.e., experiencing agency and self-endorsement, and feeling in control of one’s actions; **competence**, i.e., feeling capable, effective and able to grow; and **relatedness**, i.e., feeling socially connected and that one belongs. Of the six spheres of technology experience in the METUX matrix, I focused on three: **adoption**, **interface** and **task**. Three themes stood out:\n- Onboarding and setup are major adoption barriers.\n- Tacit welding expertise and robotics skills are complementary, not interchangeable.\n- Operators want transparency and final authority over AI-based decisions (predictions).',
          'I translated these field-grounded findings into 5 design implications:\n1. Provide onboarding for new operators (tutorial and LLM-powered chatbot).\n2. Enable and guide operators to configure the assembly, in particular in case of new custom batches.\n3. Display essential process parameters and explicit error messages with likely causes & resolution steps (via wizard) based on activity log of expert operators.\n4. Clearly display affordances to override robots’ activity & checkpoints that require operator input over critical decisions.\n5. Involve operators in the training of the ML algorithms via low-code solutions for defect detection and classification.',
        ],
      },
      {
        title: 'Interface concept',
        short: 'I created a mock-up of the COROB digital platform (HMI).',
        stack: true,
        imagesRight: true,
        images: ['images/corob-qa-main.png', 'images/corob-qa-dataset.png'],
        paragraphs: [
          'In parallel with the user research that framed the anticipated user experience (UX), we worked on the **mock-up of the web-based interface**. Credits to [Yuanyuan Wu](https://www.linkedin.com/in/yuanyuan-wu-974a79301/), who contributed to developing the design system as part of her Final Master Project at TU/e Industrial Design.',
          'As a team member, I focused on the design of the **Quality Inspection module**. The feature works as a low-code tool that lets welding experts train ML models for defect detection. It builds on the Active Learning solution that COROB partners developed. Welders annotate data captured during the process, validating detected defects and adding new ones, so their expertise stays central.',
        ],
        after: [
          'We iterated the mock-up from V1.0 to V2.2 in heuristic evaluations with COROB partners, ensuring it adhered to the Frijns and Schmidbauer guidelines ([Frijns & Schmidbauer, 2021](https://link.springer.com/content/pdf/10.1007/978-3-030-85613-7_28.pdf)). The public deliverable [D3.3 “Human-centred UX Design and Evaluation”](https://corob-project.eu/wp-content/uploads/2026/05/COROB_D3.3_Human-centred-UX-Design-and-Evaluation_v1.0.pdf) documents the concept and screens. The mock-up served as a reference for the actual digital platform, developed by the [COROB consortium beneficiaries](https://corob-project.eu/beneficiaries/) as part of the CAN-IA solution. The videos below show a preview of the implemented platform.',
        ],
      },
    ],
    // Indexes of next steps already under way (shown with a check)
    nextStepsInProgress: [0],
    nextSteps: [
      'I am working on a functional prototype of the interface (using modern front-end development frameworks) that connects to the digital twin of the multi-robot cells via IIoT industrial networking protocols. I will integrate new literature on the application of ML in the automation of custom arc metal welding into the prototype design and explore explainable AI solutions to increase user understanding of AI predictions.',
      'I will test it in a Wizard-of-Oz lab study with target user groups.',
      'I will compare two configurations that differ in the type of assistance offered to the user.',
      'I will assess UX with validated scales to measure the quality of Human-Robot Collaboration and Human-AI interaction.',
    ],
  },
  {
    slug: 'acc-robot-intentions',
    earlyStage: true,
    title: 'Reading the Robot Mind',
    subtitle: 'Investigating the visualisation of robot intentions in human-robot collaboration',
    organisation: 'Queensland University of Technology (QUT) — Australian Cobotics Centre',
    organisationUrl: 'https://www.australiancobotics.com/',
    location: 'Brisbane, Australia',
    cover: 'images/acc-team.jpg',
    summary:
      'The first year of a PhD on how collaborative robots can convey their status and intentions to the teams who work with them, in orthopaedic surgery and medical device manufacturing.',
    role: 'PhD Candidate',
    methods: 'Literature review, non-participant observation',
    outcomes: ['The draft of my PhD research proposal, accepted at the confirmation of candidature.'],
    results: [
      'I wrote my PhD research proposal, around the research question: *How can a robot used in a collaborative application convey its intentions to enhance users’ awareness of the current status and future actions of the system?*',
      'I passed my first milestone, the confirmation of candidature, and my research proposal was accepted.',
    ],
    tags: ['Human-robot collaboration', 'Robotic-assisted surgery', 'Literature review', 'Non-participant observation'],
    problem:
      'Robots increasingly mediate high-stakes teamwork, such as orthopaedic surgery. Yet research on how robots convey their status and intentions rarely starts from users’ needs or from the real context of use.\nHow can a robot used in a collaborative application convey its intentions to enhance users’ awareness of the current status and future actions of the system?',
    roleDetail: [
      'I reviewed the literature on human-robot collaboration in the operating room and in the factory.',
      'I conducted non-participant observation in the operating theatre to study the use of [Mako SmartRobotics](https://www.stryker.com/us/en/joint-replacement/systems/Mako_SmartRobotics_Overview.html) for orthopaedic surgery (implant placement).',
    ],
    background: [
      {
        label: 'Context',
        text: 'PhD at the [Australian Cobotics Centre](https://www.australiancobotics.com/), within the School of Design of QUT, in partnership with Stryker and Cook Medical.',
      },
      { label: 'Method', text: 'Participatory Design within a Research through Design approach.' },
    ],
    process: [
      {
        title: 'Literature review',
        short: 'Human-robot collaboration in the operating room and in the factory.',
        paragraphs: [
          'I reviewed studies on human-robot interaction in the operating room and in factory workshops, and on how robots convey their intentions.',
          'HRC scholars call for more longitudinal field studies that engage all the stakeholders involved in the adoption of the technology and consider the original context of use, going beyond dyadic human-robot interaction. As people without expertise in robotic engineering come to rely on robots for their professional practice, studying robots as an interactive technology becomes crucial.',
          'In robotic-assisted surgery, research has barely explored how conveying robot intentions through one or more modalities affects users’ awareness of the system’s state and behaviour. This is presumably due to the limited autonomy of current surgical robots: they require the co-location of the technology and the surgeon, and their end-effectors must be manoeuvred or teleoperated by the surgeon to comply with safety measures and liability regulations. Opie (2020) describes them with the metaphor of the “Artist-Instrument”: clever tools that still require the manual deftness of senior surgeons. Still, the study of how clinical data is transmitted from the robot to the surgical team gains relevance as surgical robots become more autonomous.',
          'In manufacturing, few studies adopted a human-centred approach to design HMIs for collaborative robots. They did not involve end users in all the stages of HMI design (ideation, co-design and usability testing), or they limited their research to the lab instead of the original context of use.',
          'Research on robot intentions has mostly focused on companion robots, unmanned vehicles and industrial manipulators, typically in the lab. Few studies adopted a user-centred approach from the start of the technology development, and most focused on pragmatic rather than hedonic aspects of the user experience and on the interaction between one person and one robot.',
          'It is human users who anthropomorphise robots and attribute intentionality to them: studies with humanoids indicate that attributing an intentional stance to a robot can favour the adoption of the technology (Parenti et al., 2022).',
          'Pascher et al. (2023) reviewed studies on how robots display their intent to humans, mainly in the workplace. They distinguish motion intent, attention intent (signals that capture human attention), state intent (signals that show the robot’s internal state) and instruction intent (signals that send a request to the user). Most studies convey these signals visually, for example by projecting them into the environment (Andersen et al., 2016). Visual signals can be combined with vibro-tactile feedback or sounds to make sure the message is promptly received. The authors call for more empirical studies that test combinations of intent types conveyed in a multimodal way. [Holthaus et al. (2023)](https://doi.org/10.1145/3568162.3578631) proposed a typology of communicative robot signals.',
        ],
      },
      {
        title: 'Non-participant observation',
        stack: true,
        images: ['images/acc-mako-implant.jpg', 'images/acc-mako-resection.jpg'],
        imageCaptions: ['Display of pre-operative femoral implant placement on the Mako SmartRobotics™ graphical user interface, adapted from Roche (2021).', 'Display of virtual fixtures to guide intraoperative bone resection on the Mako SmartRobotics™ graphical user interface, adapted from Roche (2021).'],
        short: 'Observing Mako SmartRobotics for orthopaedic surgery (implant placement) in the operating theatre.',
        paragraphs: [
          'The Mako SmartRobotics™ suite includes a graphical user interface that displays the intraoperative plan, showing the accuracy of bone resection and implant positioning in real time. Surgeons can only glance at the display now and then, as they need to keep their eyes on the patient’s anatomy, and rely on their assistants to read out the data on the monitor.',
          'I observed the use of Mako SmartRobotics during arthroplasty in the operating theatre, looking at how the technology affects coordination, communication and the allocation of tasks within the surgical team.',
        ],
      },
      {
        title: 'Research proposal',
        short: 'Writing my PhD research proposal.',
        paragraphs: [
          'I wrote my PhD research proposal, defining the research question and a Participatory Design plan in three phases: explore, create and assess. It was accepted at the confirmation of candidature, my first milestone.',
        ],
      },
    ],
  },
  {
    slug: 'polishing-5-0',
    masterThesis: true,
    title: 'Polishing 5.0',
    subtitle: 'Design of a projection-based interface for human–robot collaboration for semi-automated quality inspection and finishing of polished surfaces',
    organisation: 'Austrian Institute of Technology (AIT) — Center for Technology Experience',
    organisationUrl: 'https://www.ait.ac.at/en/about-the-ait/center/center-for-technology-experience/',
    location: 'Vienna, Austria',
    cover: 'images/vr-simulation.jpg',
    summary:
      'A Human-in-the-Loop solution to semi-automate the quality inspection and polishing of ceramic washbasins, designed with and for shop-floor workers and evaluated in a VR simulation.',
    role: 'Junior Researcher in Human-Robot Collaboration',
    methods: 'Mixed methods, worker-centred design, iterative prototyping, VR-based testing',
    output: 'Research findings and design guidelines',
    implementation: {
      label: 'Profactor',
      url: 'https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/',
    },
    // Overview shown on the Work Projects page — DRAFT: check and adjust wording.
    problem:
      'Inspecting the quality and polishing the surface of ceramic washbasins to correct defects is a physically straining manual task that requires tacit knowledge developed over years of practice. Austrian SMEs wanted to semi-automate it with a robot while keeping expert operators in the loop.\nIn which way can workers and robots collaboratively execute the manual task in a safe and efficient way that feels natural?',
    roleDetail: [
      'I took part in the contextual inquiry at [Lottmann](https://www.helopal.com/unternehmen/).',
      'I helped model the new human–robot task scenario.',
      'I drew the digital sketches of the four interaction concepts.',
      'I conducted the VR user study and the related data analysis.',
    ],
    outcomes: [
      'A task allocation model based on the original practice and compatible with the operating environment of workers on the shop floor.',
      'Four interface configurations to mediate human-robot collaboration, compared as four conditions in a within-subject experiment in VR (N = 28).',
      'Analysis of findings to identify the most optimal interface configuration and guide its future development.',
    ],
    tags: ['Human-robot collaboration', 'VR user testing', 'Human-centric manufacturing', 'Mixed methods user research'],
    background: [
      {
        label: 'Context',
        text: 'Lighthouse Project on automation of custom manufacturing processes, in cooperation with Austrian SMEs ([Lottmann Fensterbänke](https://www.helopal.com/unternehmen/) and [Profactor](https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/)).',
      },
      {
        label: 'Project scope',
        text: 'Development of a Human-Robot Collaboration solution for the semi-automation of manufacturing processes, with a user-centric approach that accounts for contextual factors.',
      },
      { label: 'Method', text: 'Mixed methods user research, human-centred design.' },
    ],
    process: [
      {
        title: 'Contextual inquiry',
        short: 'I shadowed and interviewed craftsmen at work at [Lottmann Fensterbänke](https://www.helopal.com/unternehmen/).',
        stack: true,
        imagesUnderText: 1,
        images: ['images/inquiry.gif', 'images/ait-factory-visit.jpg'],
        imageAlts: ['A worker polishing a washbasin by hand', 'A worker showing the sanding tool next to a washbasin, face pixelated'],
        paragraphs: [
          'To understand the concrete and situated manual practices of workers responsible for the quality control and refinement of ceramic washbasins, I visited the [Lottmann Fensterbänke](https://www.helopal.com/unternehmen/) factory. I shadowed and interviewed the workers to identify best practices and inherent difficulties involved in the manual task, and observed how the physical environment shapes their work. The shop floor is noisy and dirty, so I chose visual feedback over auditory feedback for the interface.',
        ],
      },
      {
        title: 'Task model',
        short: 'I modelled a fenceless human-robot collaboration (HRC) scenario for Lottmann’s craftsmen to complete quality assurance and polishing with the assistance of a cobot.',
        pairNext: true,
        image: 'images/task-model.png',
        nda: true,
        imageMaxWidth: 230,
        paragraphs: [
          'I synthesized the data collected during the contextual inquiry and reviewed academic literature on the design of interfaces to control industrial cobots and semi-automate custom manufacturing processes. I developed the task allocation model to resemble the workers’ original practice whilst reducing the physical strain it demanded by handing over the polishing to the robot.',
        ],
      },
      {
        title: 'Iterative prototyping',
        short: 'I sketched 4 projection-based interaction variants and iteratively reviewed them with AIT research engineers and Profactor engineers until I obtained a validated version.',
        image: 'images/digital-sketch.png',
        imageAlt: 'Sketches of the steps in C1, from inspecting the workpiece to the end of the polishing process',
        imageCaption: 'Preview of configuration C1 (illustrative).',
        paragraphs: [
          'Starting from the task allocation model, I ideated a projection-based interface to mediate the task execution. The human agent (HA) (i.e., the worker) and the robot agent (RA) (i.e., the cobot) collaborate seamlessly still sequentially: 1. The worker marks surface defects with a pen, drawing the perimeter of the area to polish and the trajectory to follow. 2. The robotic system scans the basin and displays the markings it detected via blue rectangles that users can delete. 3. The worker sets/adjusts parameters such as pressure and trajectory and initiates the automated polishing.',
          'To design across the digital-physical spectrum, I proposed two mediums differing in terms of resolution and portability: directly on the workpiece vs. on a touchscreen (i.e., as a portable graphical user interface – GUI), across four configurations:\n- **C1:** mark and edit on the workpiece.\n- **C2:** mark on the workpiece, edit on the touchscreen.\n- **C3:** mark on the touchscreen, edit on the workpiece.\n- **C4:** mark and edit on the touchscreen.',
          'I sketched the configurations digitally with Procreate. Through regular design critiques, I iteratively reviewed and improved the sketched configurations until expert engineers in human-centered computing validated them.',
        ],
      },
      {
        title: 'User testing',
        short: 'I developed a VR simulation at the [AIT Technology Experience Lab](https://www.ait.ac.at/en/technology-experience-lab) and tested it with 28 participants to identify the optimal configuration in terms of task performance and user experience (UX).',
        imageCaptions: ['Illustrative screenshot of configuration C3.', 'Illustrative screenshot of configuration C4.', ''],
        stack: true,
        images: ['images/vr-simulation.jpg', 'images/ait-vr-scan.jpg', 'images/ait-vr-testing.jpg'],
        imageAlts: ['VR simulation of the polishing workstation', 'VR view of the screen after scanning, with two marked defects, the polishing parameters and the pen', 'A participant with a VR headset during the test, face blurred, with Eleonora Zodo in the background'],
        nda: 'privacy',
        paragraphs: [
          'With the help of a junior software engineer, I turned my digital sketches into a Virtual Reality (VR) simulation to reproduce and test the use scenario immersively. We built the simulation in **Unity** for the **Varjo XR-3** headset, with a 3D-printed pen tracked by an HTC Vive tracker.',
          'Participants inspected and polished as many washbasins as possible in VR within 10 minutes per condition. The study used a within-subject design with the order of conditions randomized, and participants thought aloud throughout. Before the experimental conditions, each participant completed an introductory demo to get used to the VR setting.',
          'Of 30 participants, I included 28 valid cases in the analysis and excluded 2 due to incomplete sessions:\n- **Pilot study:** 5 skilled workers from Lottmann, at their factory in Upper Austria.\n- **Main study:** 23 people with a technical background, recruited via the AIT participant pool and among TU Wien students, at the AIT Extended Reality Lab in Vienna.',
          'Performance measures (per condition):\n- **Completion time:** the average time (in seconds) needed to polish and deliver one workpiece.\n- **Basins delivered:** the number of workpieces polished and delivered within the 10-minute timeframe.\n- **Missed detection ratio:** the number of unmarked defects divided by the total number of generated defects (i.e., the proportion of missed spots) as a measure of task accuracy.',
          'Surveys and interview:\n- **Pre-survey:** Affinity for Technology Interaction (ATI; [Franke et al., 2019](https://ati-scale.org/)), prior experience with industrial machinery (12 robot types, adapted from Schomakers et al., 2021), and *robot anxiety* and *ethical implications* from TAM Reloaded (TAM-R; [Bröhl et al., 2016](https://link.springer.com/chapter/10.1007/978-3-319-40548-3_16)).\n- **Post-task survey after each condition:** workload (NASA-TLX; Hart & Staveland, 1988), user experience (UX; UEQ-S; Schrepp et al., 2017), technology acceptance (12 TAM-R factors), and *trust in automation* (one item adapted from Beller et al., 2013). To control for habituation, I reversed the anchor points of selected items between conditions.\n- **Semi-structured interview:** a debrief of about 15 minutes, addressing three questions:\n  1. Imagine collaborating with the robot to polish surfaces in the future. Which of the four configurations would you prefer, and why?\n  2. What are the main advantages and disadvantages of each of the four conditions?\n  3. If you could change the position and features of the devices at the workstation, what would this fifth configuration look like?',
        ],
      },
      {
        title: 'Results',
        continues: true,
        short: 'I triangulated data to identify the optimal interface configuration in terms of user experience (UX).',
        stack: true,
        chart: {
          title: 'Pre-survey results, mean scores',
          collapsible: true,
          subtitle: 'N = 28.',
          caption: 'SD = standard deviation.',
          groups: [
            {
              title: 'Affinity for technology (ATI, 1–6)',
              max: 6, score: 4.54, sd: 0.41,
              items: [
                { label: 'Factory subsample (N = 5)', value: 4.38, sd: 0.58, level: 'high' },
                { label: 'Laboratory subsample (N = 23)', value: 4.57, sd: 0.44, level: 'high' },
              ],
            },
            {
              title: 'Familiarity with robots (1–5)',
              max: 5, score: 1.69, sd: 0.26,
              items: [
                { label: 'Factory subsample (N = 5)', value: 1.28, sd: 0.14, level: 'high' },
                { label: 'Laboratory subsample (N = 23)', value: 1.78, sd: 0.29, level: 'high' },
              ],
            },
            {
              title: 'Robot anxiety (TAM-R, 1–7)',
              max: 7, score: 2.25, sd: 1,
              items: [
                { label: 'Factory subsample (N = 5)', value: 2, sd: 0.71, level: 'high' },
                { label: 'Laboratory subsample (N = 23)', value: 2.3, sd: 1.06, level: 'high' },
              ],
            },
            {
              title: 'Ethical implications (TAM-R, 1–7)',
              max: 7, score: 2.25, sd: 1.88,
              items: [
                { label: 'Factory subsample (N = 5)', value: 2.2, sd: 1.64, level: 'high' },
                { label: 'Laboratory subsample (N = 23)', value: 2.26, sd: 1.96, level: 'high' },
              ],
            },
          ],
        },
        wide: true,
        bottomImage: { src: 'images/polishing-coding.jpg', caption: 'Open coding of verbatim transcripts of the post-task interviews.' },
        postChart: {
          title: 'Post-task survey results, mean scores per configuration',
          collapsible: true,
          subtitle: 'N = 28. Participants filled in the survey after each of the four conditions.',
          caption: 'SD = standard deviation.',
          groups: [
            {
              title: 'Workload (NASA-TLX, raw sum 6–60)',
              note: 'For workload, lower scores are better.',
              max: 60, score: 28.21, sd: 8.04,
              items: [
                { label: 'C1: workpiece', value: 28.29, sd: 9.28, level: 'high' },
                { label: 'C2: workpiece + touchscreen', value: 28.53, sd: 7.76, level: 'high' },
                { label: 'C3: touchscreen + workpiece', value: 27.29, sd: 7.78, level: 'high' },
                { label: 'C4: touchscreen', value: 28.71, sd: 7.58, level: 'high' },
              ],
            },
            {
              title: 'Overall user experience (UX; UEQ-S, −3 to +3)',
              max: 3, score: 1.18, sd: 1.04,
              items: [
                { label: 'C1: workpiece', value: 1.24, sd: 1.03, level: 'high' },
                { label: 'C2: workpiece + touchscreen', value: 0.88, sd: 1.11, level: 'high' },
                { label: 'C3: touchscreen + workpiece', value: 1.35, sd: 0.99, level: 'high' },
                { label: 'C4: touchscreen', value: 1.25, sd: 1, level: 'high' },
              ],
              subgroups: [
                {
                title: 'Pragmatic quality (UEQ-S, −3 to +3)',
                max: 3, score: 1.51, sd: 1.18,
                items: [
                  { label: 'C1: workpiece', value: 1.63, sd: 1.14, level: 'high' },
                  { label: 'C2: workpiece + touchscreen', value: 1.13, sd: 1.32, level: 'high' },
                  { label: 'C3: touchscreen + workpiece', value: 1.86, sd: 0.91, level: 'high' },
                  { label: 'C4: touchscreen', value: 1.43, sd: 1.26, level: 'high' },
                ],
              },
                {
                title: 'Hedonic quality (UEQ-S, −3 to +3)',
                max: 3, score: 0.85, sd: 1.25,
                items: [
                  { label: 'C1: workpiece', value: 0.85, sd: 1.27, level: 'high' },
                  { label: 'C2: workpiece + touchscreen', value: 0.63, sd: 1.24, level: 'high' },
                  { label: 'C3: touchscreen + workpiece', value: 0.85, sd: 1.34, level: 'high' },
                  { label: 'C4: touchscreen', value: 1.07, sd: 1.18, level: 'high' },
                ],
              },
              ],
            },
            {
              title: 'Trust in automation (1–7)',
              max: 7, score: 5.64, sd: 1.05,
              items: [
                { label: 'C1: workpiece', value: 5.82, sd: 0.94, level: 'high' },
                { label: 'C2: workpiece + touchscreen', value: 5.32, sd: 1.28, level: 'high' },
                { label: 'C3: touchscreen + workpiece', value: 5.82, sd: 1.02, level: 'high' },
                { label: 'C4: touchscreen', value: 5.6, sd: 0.88, level: 'high' },
              ],
            },
          ],
        },
        paragraphs: [
          'To compare the conditions and advocate for the end users’ wellbeing, I combined quantitative data (task performance in the VR simulation and post-task survey scores) with qualitative insights (thematic analysis of interview transcripts and observation notes).',
          '**Sample characteristics:** 71% of participants identified as male and 29% as female (N = 28), with a mean age of 39 years (SD = 13). The sample was generally favourable towards technology. Of the laboratory participants (N = 23), 82.6% had used VR before and mostly appreciated its immersion and realism, though many found it tiring to wear the headset for a long time.',
          '**Task performance:** participants were significantly quicker and more productive when working only via the monitor (C4), but its poor resolution hindered careful defect detection. C1 was the best compromise across completion time, delivered items and missed defects.',
          '**Subjective experience:** no configuration clearly stood out; each had pros and cons, with room for improvement. Overall user experience (UX) and pragmatic quality, the single workload dimensions and technology acceptance did not differ significantly. Significant differences emerged only for hedonic quality (UEQ-S, −3 to +3), higher in C4 (M = 1.07) than in C2 (M = 0.63), and for *trust in automation* (1–7), higher in C3 (M = 5.82) than in C2 (M = 5.32).',
          '**Analysis of qualitative data:** a thematic analysis of the interview transcripts and observation notes surfaced these themes:\n- Defects looked blurry on the monitor, so participants checked the washbasin itself before marking.\n- Switching between workpiece and monitor was tiring and confusing, so participants preferred to work at a single station.\n- Participants still valued the monitor for its overview of the whole workpiece, but would not trust it alone.\n- Preferences depended on personal characteristics, such as height and eyesight, which calls for a customizable set-up.\n- The UI felt intuitive and self-explanatory, but its keys were too small and close together to select precisely with the pen.\n- Laboratory participants found setting the polishing parameters tedious, while the factory workers suggested more options for precise refining.',
          '**Limitations:**\n- Focus on the task rather than on contextual factors.\n- Influence of researcher presence and reward.\n- Side effects of VR.\n- Language barriers.',
        ],
      },
      {
        title: 'Design guidelines',
        short: 'I formulated design guidelines for the final interface, which was implemented by the industry partner [Profactor](https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/).',
        paragraphs: [
          'I derived 4 design guidelines to direct the final configuration of the interface:\n- Minimize movement and spatially dispersed interaction.\n- Stick to a customizable interface.\n- Use a mobile monitor with zoom and adjustable brightness, for an overview of the area to polish and remote control of the robot.\n- Use the washbasin as the reference to mark defects, and check it later by touch.',
          'The solution was finally implemented by [Profactor](https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/) in a tangible interactive prototype.',
        ],
      },
    ],
    results: [
      'I co-authored a paper published at the [6th International Workshop on Virtual, Augmented, and Mixed-Reality for Human-Robot Interactions](https://publications.ait.ac.at/en/publications/unlocking-the-potential-of-virtual-reality-in-human-robot-interac/) (HRI 2023).',
      'Concept further developed by AIT Center for Technology Experience researchers and used as a basis for [additional publications](https://dl.acm.org/doi/epdf/10.1145/3594739.3610719).',
      'Implemented by the industry partner [Profactor](https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/).',
    ],
    learnings: [
      'I sharpened my digital design and sketching skills.',
      'I used multiple research tools and analysis methods to reach triangulation.',
      'I improved my reporting and presenting in both English and German.',
      'Teamwork in a multicultural, interdisciplinary environment.',
    ],
  },
  {
    slug: 'corelab-ux-intern',
    title: 'UX Unicorn',
    emoji: '🦄',
    subtitle: 'UX Designer Intern in a digital agency',
    organisation: 'Corelab',
    organisationUrl: 'https://www.corelab.it/',
    cover: 'images/corelab-wireframes.jpg',
    confidential: true,
    summary:
      'A 6-month curricular internship in a digital agency: ideation, design and testing of web platforms for the Consortium for Technological Innovation of the Union of Italian Chambers of Commerce, with an Agile approach.',
    role: 'UX Design Intern',
    problem:
      'The Consortium for Technological Innovation of the [Union of Italian Chambers of Commerce](https://www.unioncamere.gov.it/) commissioned a redesign of two web platforms around their users, with Agile delivery.',
    roleDetail: [
      'I developed personas via desk research.',
      'I outlined a customer journey to map the user experience (UX).',
      'I created webpage wireframes with the junior visual designer and coordinated with the dev team for the handover of features.',
      'I drafted the internal User Acceptance Testing (UAT) spreadsheet.',
    ],
    outcomes: [
      'Wireframes reviewed and adjusted with stakeholder feedback.',
      'Multiple Alpha Testing cycles to catch bugs and usability issues before release.',
      'Web platforms launched in their full version at the end of 2022.',
    ],
    tags: ['CX design', 'Agile', 'Wireframing', 'UAT', 'Internship'],
    background: [
      {
        label: 'Projects',
        text: 'Two main projects commissioned by the Consortium for Technological Innovation of the [Union of Italian Chambers of Commerce](https://www.unioncamere.gov.it/).',
      },
      { label: 'Method', text: 'Design Thinking, User-Centered Design and Agile Prototyping.' },
    ],
    process: [
      {
        title: 'Ideation',
        short: 'Stakeholder consultation, personas, customer journey.',
        stack: true,
        images: ['images/corelab-personas.jpg', 'images/corelab-journey.jpg'],
        paragraphs: [
          'The projects began with an initial consultation with stakeholders to identify the key design requirements.',
          'I conducted desk research to develop personas of the main user groups the web platform was destined for. I created a customer journey map to visualise the users’ actions and state of mind across touchpoints, and to identify pain points and design opportunities.',
        ],
      },
      {
        title: 'Iterative design',
        short: 'Wireframes in Miro, reviewed with the internal team and external stakeholders.',
        image: 'images/corelab-wireframes.jpg',
        paragraphs: [
          'Together with the junior visual designer, I created wireframes of webpages in a [Miro board](https://miro.com/). We progressively reviewed and adjusted the prototypes according to the stakeholders’ feedback.',
        ],
      },
      {
        title: 'Debug',
        short: 'UAT spreadsheet and Alpha Testing cycles.',
        image: 'images/corelab-uat.jpg',
        paragraphs: [
          'I drafted the spreadsheet for the internal User Acceptance Testing (UAT) and worked with the development team on multiple cycles of Alpha Testing before release, to identify bugs and usability issues.',
          'The projects continued after my internship ended in July 2022, and the web platforms went live in their full version at the end of 2022.',
        ],
      },
    ],
    learnings: [
      'Agile development in the constantly evolving environment of a digital agency.',
      'Creative and problem-solving skills in ideation and design.',
      'Teamwork with designers and developers on UX deliverables.',
      'Reporting and presenting to stakeholders.',
    ],
  },
];

// University projects (MSc coursework) — text from the old Wix site, condensed.
export const masterHci = {
  title: 'Master in HCI',
  intro: 'Projects I contributed to during my master in [Human-Computer Interaction](https://corsi.unitn.it/en/human-computer-interaction), between Trento and Vienna.',
};

export const uniProjects = [
  {
    title: 'Unfolding Spaces',
    image: 'images/unfolding-spaces.png',
    imageAlt: 'Concept sketch: a phone screen shows virtual trees and a bench in front of a metro station entrance, growing as a sensor counts passers-by',
    subtitle: 'Ideating an AR installation in Vienna',
    university: 'TU Wien — MSc Media and Human-Centered Computing (Erasmus)',
    course: 'Design Thinking — Ideation',
    role: 'Researcher and creative in horizontal team',
    method: 'Design thinking, qualitative research, design workshop and games',
    output: 'Research findings, design concept',
    tags: ['Generative research', 'Qualitative UXR', 'Mock-ups'],
    brief:
      'Group project: AR application for promotion of environmentally friendly actions and of public space use in the [Seestadt Aspern](https://www.seestadt.at/de/aktuelles) suburb in Vienna.',
    steps: [
      { title: 'Explore Seestadt', text: 'On a guided tour we observed a lack of greenery and scarce use of public spaces.' },
      { title: 'Ideate', text: 'An AR system projecting trees and virtual objects to animate the grey area in front of the metro station.' },
      { title: 'Literature & experts', text: 'I reviewed literature and interviewed 3 experts of user-centred VR/AR applications on the human factors to consider.' },
      { title: 'Cultural probes', text: 'Two weekly challenges on sustainable mobility and on the facilities residents wished to have around.' },
      { title: 'Personas & scenarios', text: 'User journeys to identify pain points and design directions.' },
      { title: 'Design workshop', text: 'Defined the furniture for the installation and criteria to prevent overcluttering.' },
      { title: 'Design game', text: 'A board game on how it feels to share a virtual space and modify it collectively.' },
      { title: 'Provocative requisite', text: 'A poster advocating for more cars, tested in Seestadt and at TU Wien.' },
    ],
    result:
      'A modular, accessible piece of furniture with sensors and a QR code, and an AR environment where plants grow as the sensors count more metro commuters.',
    learnings: [
      'Adoption of design thinking mindset.',
      'Use of multiple research and creative tools.',
      'Problem-solving and team coordination under lockdown limitations.',
    ],
  },
  {
    title: 'E-learning platform',
    image: 'images/elearning-er-diagram.jpg',
    imageAlt: 'Entity-relationship diagram in Miro: the student, lesson, activity and image entities with their attributes, and the create, read, update and delete actions for each',
    subtitle: 'For pupils with Special Educational Needs',
    university: 'University of Trento — MSc Human-Computer Interaction',
    course: 'Educational Technology',
    role: 'UX designer in horizontal team',
    method: 'User-centred design, iterative approach',
    output: 'Hi-Fi wireframes of the platform UI',
    tags: ['Accessible design', 'Iterative prototyping', 'Heuristic evaluation'],
    brief:
      'Group project: design of an e-learning platform for students with learning impairments, supervised by cognitive psychologists and web developers.',
    steps: [
      { title: 'Design for accessibility', text: 'Review of WCAG principles and literature research to design a learning platform for dyslexic students.' },
      { title: 'Definition of user requirements', text: 'Q&A with the expert board on end users, context of use and core functionalities. We worked on the teacher interface.' },
      { title: 'Information architecture', text: 'Entity-relationship diagrams and task models for scenarios such as synchronous vs. asynchronous teaching.' },
      { title: 'Mock-up design', text: 'Paper sketches, then InVision and Miro wireframes.' },
    ],
    result:
      'A mock-up that experts and professors rated with the maximum grade, ready for integration into the full platform for schools in Trentino Alto Adige, Italy.',
    learnings: [
      'Interdisciplinary teamwork.',
      'Diagrams to trace user workflow and identify key features.',
      'Coordination with stakeholders.',
    ],
  },
  {
    title: 'MyTē',
    images: [
      { src: 'images/myte-pack.jpg', alt: 'MyTē packaging among grass and a mallow flower: a cream cardboard carrier with the round MyTē logo and the tagline “your essence infused”, holding a jar of tea' },
      { src: 'images/myte-open.jpg', alt: 'The MyTē carrier seen from above: a mesh tea infuser inside, green string with daisies, and a glass jar of loose herbal tea in the foreground' },
    ],
    subtitle: 'Branding and packaging for personalised tea blends',
    university: 'University of Trento — MSc Human-Computer Interaction',
    course: 'Visual Design',
    role: 'Visual designer (individual project)',
    method: 'Brand identity design, packaging design, prototyping',
    output: 'Logo, label and packaging prototype',
    tags: ['Visual design', 'Branding', 'Packaging design'],
    brief:
      'Individual project: a brand and a product for personalised herbal tea blends, created while I learnt the ropes of the Adobe Creative Suite.',
    steps: [
      { title: 'Brand concept', text: 'MyTē, a tea brand whose blends are tailored to each customer, summed up in the tagline “your essence infused”.' },
      { title: 'Logo design', text: 'In Adobe Illustrator I drew a line-art logo: a cup with a sprig of leaves rising from it, framed in a round label.' },
      { title: 'Brand materials', text: 'I composed the label and the brand materials in Illustrator and InDesign, with a soft cream and green palette that evokes herbs.' },
      { title: 'Product creation', text: 'A cream cardboard carrier with handle cut-outs that holds a glass jar of loose tea and a mesh infuser, tied with green string.' },
    ],
    result:
      'A ready-to-gift tea kit with a coherent brand identity, from the name and logo to the packaging.',
    learnings: [
      'Hands-on use of Adobe Illustrator and InDesign.',
      'Building a coherent brand identity, from name to packaging.',
      'Turning a concept into a physical product prototype.',
    ],
  },
];

// Reference letters. PDFs in public/references have role-specific lines blurred.
export const references = [
  {
    pdf: 'references/reference-netcompany.pdf',
    date: 'December 2026',
    context: 'Engineering Doctorate trainee, COROB · EU Horizon Europe project',
    quote: 'ability to bring the often-overlooked perspective of shopfloor operators into a predominantly engineering-driven project [...] **ability to combine sound scientific research with a practical, user-focused approach** [...] demonstrated independence, reliability and the ability to deliver effectively under tight deadlines',
    authors: [
      {
        name: 'Raimund Bröchler',
        role: 'Senior Delivery Manager / Program Manager',
        org: 'Netcompany',
        linkedin: 'https://www.linkedin.com/in/raimund-dr-br%C3%B6chler-0a2b22a/',
      },
    ],
  },
  {
    pdf: 'references/reference-tue.pdf',
    date: 'November 2026',
    context: 'Engineering Doctorate trainee, Eindhoven University of Technology',
    quote: 'The NordiCHI reviewers singled out her empirical material for particular praise [...] Eleonora brings a **curious and inclusive approach** to her design practice [...] critical, focused, and highly motivated to achieve her goals. She actively works on her professional growth, for example by attending individual and group coaching sessions. She **communicates promptly and clearly with stakeholders** and colleagues from different professional and cultural backgrounds',
    authors: [
      {
        name: 'Emilia I. Barakova',
        role: 'Associate Professor, Faculty of Industrial Design · Head of the TU/e Social Robotics Lab',
        org: 'Eindhoven University of Technology',
        linkedin: 'https://www.linkedin.com/in/emilia-barakova-695ba213/',
      },
    ],
  },
  {
    pdf: 'references/reference-lortek.pdf',
    date: 'February 2026',
    context: 'Engineering Doctorate trainee, COROB · EU Horizon Europe project',
    quote: 'Eleonora conducted, with **rigor and professionalism**, in-depth contextual inquiries [...] The teamwork resulted in an intuitive, informative HMI adapted to the dynamic constraints of the operational context, helping to strengthen safety, situation awareness, and cognitive load management for operators facing failures, while enabling them to effectively solve unexpected problems [...] she stands out for her **remarkable ability to analyse and understand the functioning of complex sociotechnical systems**',
    authors: [
      { name: 'Iñaki Sainz', role: 'Project Manager', org: 'Lortek', linkedin: 'https://www.linkedin.com/in/inakisainz/' },
    ],
  },
  {
    pdf: 'references/reference-qut.pdf',
    date: 'June 2024',
    context: 'Tutor, DXB110 Principles of Interaction and UX Design',
    quote: 'She worked consistently to create an inclusive and stimulating learning environment, taking into account the diversity of the cohort [...] She was **well-organised and reliable, collaborating effectively with the teaching team** [...] a combination of pedagogical sensitivity, technical competence, and a reflective mindset',
    authors: [
      {
        name: 'Nick Kelly',
        role: 'Associate Professor of Design Science',
        org: 'School of Design, Queensland University of Technology',
        linkedin: 'https://www.linkedin.com/in/nick-kelly-research/',
      },
    ],
  },
  {
    pdf: 'references/reference-acc.pdf',
    date: 'June 2023',
    context: 'PhD scholarship, Australian Cobotics Centre',
    quote: 'impressed with Ms Zodo’s experience and track record [...] chosen her as our preferred candidate from a field of competitive applicants',
    authors: [
      {
        name: 'Markus Rittenbruch',
        role: 'Associate Professor, Academic Lead Research, School of Design',
        org: 'Queensland University of Technology · Australian Cobotics Centre',
        linkedin: 'https://www.linkedin.com/in/markus-rittenbruch/',
      },
    ],
  },
  {
    pdf: 'references/reference-ait.pdf',
    date: 'April 2023',
    context: 'Graduate researcher, AIT Center for Technology Experience',
    quote: 'She made **significant contributions by ideating novel Human-In-The-Loop systems** and adopting advanced methodologies to test them with end users [...] a great sense of initiative, resilience and adaptability, together with strong critical thinking and problem solving qualities [...] She proved to be **proficient in German and in English, communicating with colleagues and stakeholders in an international environment** and she was able to run complex experiments independently both in the laboratory and in the field',
    authors: [
      {
        name: 'Markus Murtinger',
        role: 'Head of Competence Unit, Experience Business Transformation',
        org: 'AIT Austrian Institute of Technology',
        linkedin: 'https://www.linkedin.com/in/markus-murtinger/',
      },
      {
        name: 'Jaison Puthenkalam',
        role: 'Expert Advisor, Experience Business Transformation',
        org: 'AIT Austrian Institute of Technology',
        linkedin: 'https://www.linkedin.com/in/jaison-puthenkalam/',
      },
    ],
  },
];
