import type { TheoryPage } from "./types";

export const frameworks: TheoryPage[] = [
  {
    slug: "overview",
    kind: "framework",
    number: "01",
    title: "How many intelligences are there?",
    eyebrow: "The map",
    tagline:
      "The answer depends on the scientific lens. Psychometrics sees a hierarchy. Education sees a set of talents. This atlas holds both.",
    minutes: 7,
    icon: "compass",
    operations: [
      "Distinguish g-factor, multiple intelligences, triarchic, and emotional models",
      "Read a scientific claim without collapsing it into a slogan",
    ],
    body: [
      {
        type: "p",
        text: "There is no single, settled count of human intelligences. The number you get depends on the paradigm you use to look. That is not a failure of science. It is a sign that “intelligence” names more than one kind of thing: a psychometric factor, a biopsychological potential, a practical skill, and an emotional competence.",
      },
      {
        type: "p",
        text: "In contemporary psychometrics and cognitive psychology, the consensus is not that the mind splits into fully independent engines. It is that cognitive abilities form a hierarchy. At the top sits a general factor — Spearman’s g — formalized today in the Cattell–Horn–Carroll (CHC) model. CHC describes three strata: general intelligence (Stratum III), roughly 16 to 18 broad domains (Stratum II), and more than 70 narrow abilities (Stratum I).",
      },
      {
        type: "p",
        text: "Against that unitary-hierarchical picture stands the most influential pluralist framework in education: Howard Gardner’s theory of multiple intelligences. Gardner defines intelligence as a biopsychological potential to process a specific kind of information, activated in a cultural setting to solve problems or create products that a culture values. He currently recognizes eight intelligences and a ninth candidate — existential intelligence — which he has called “half an intelligence” because the neural evidence is thinner.",
      },
      {
        type: "h",
        text: "Two other maps worth keeping",
      },
      {
        type: "p",
        text: "Robert Sternberg’s triarchic theory of successful intelligence adds a different cut: analytic, creative, and practical. John Mayer and Peter Salovey’s ability model of emotional intelligence adds a fourth map, with four sequential branches — perceiving, using, understanding, and managing emotion.",
      },
      {
        type: "callout",
        title: "How this atlas is organized",
        text: "Study the scientific models first, then walk Gardner’s nine modalities in full, then Sternberg and emotional intelligence. The last chapter is the evidence: what holds, what does not, and why training still matters even if g is real.",
      },
      {
        type: "h",
        text: "What “training intelligence” can honestly mean",
      },
      {
        type: "p",
        text: "No reputable program can promise to raise a global IQ score by a dramatic, permanent amount through a handful of puzzles. What you can train — reliably — are the operations inside a domain: syntactic precision, spatial decomposition, proprioceptive timing, harmonic hearing, perspective-taking, metacognitive control. Those operations are the working parts of intelligence, whether you treat them as narrow CHC abilities or as Gardnerian modalities.",
      },
      {
        type: "p",
        text: "This app is built as a field guide, not a clinical test. Theory first. Practice tracks will follow, one modality at a time.",
      },
    ],
  },
  {
    slug: "chc",
    kind: "framework",
    number: "02",
    title: "The psychometric engine",
    eyebrow: "CHC theory",
    tagline:
      "One general factor at the top, broad domains in the middle, dozens of narrow abilities underneath.",
    minutes: 8,
    icon: "layers",
    operations: [
      "Name the three CHC strata",
      "Explain the positive manifold without mysticism",
    ],
    body: [
      {
        type: "p",
        text: "Give people a battery of varied cognitive tests — verbal, numerical, spatial, logical, memory — and a stubborn pattern appears. Scores correlate positively. A person who does well on logic tends, on average, to do better than chance on vocabulary and mental rotation too. Spearman called this the positive manifold. Factor analysis extracts from it a general factor, g, that accounts for a large share of the shared variance.",
      },
      {
        type: "p",
        text: "The Cattell–Horn–Carroll model is the working synthesis of that tradition. It does not deny specialized talents. It nests them.",
      },
      {
        type: "h",
        text: "Three strata",
      },
      {
        type: "ul",
        items: [
          "Stratum III — general intelligence (g). The common cognitive motor.",
          "Stratum II — broad abilities: fluid reasoning (Gf), crystallized knowledge (Gc), visual processing (Gv), short-term working memory (Gsm / Gwm), processing speed (Gs), auditory processing (Ga), long-term storage and retrieval (Glr), reading and writing (Grw), quantitative knowledge (Gq), and several others, totaling roughly 16–18 domains depending on the revision.",
          "Stratum I — more than 70 narrow abilities: inductive reasoning, lexical knowledge, visualization, memory span, and so on.",
        ],
      },
      {
        type: "p",
        text: "Fluid reasoning is the capacity to solve novel problems without relying on learned content. Crystallized knowledge is the residue of education and culture — vocabulary, general information, verbal comprehension. Visual processing covers mental rotation and spatial scanning. These names will sound familiar when you reach Gardner. The psychometric claim is that they are correlated facets of one system, not sealed modules.",
      },
      {
        type: "quote",
        text: "CHC integrates a general factor with specific cognitive abilities without artificially splitting the mind into autonomous parts.",
      },
      {
        type: "h",
        text: "Why this matters for training",
      },
      {
        type: "p",
        text: "If g is real, you should expect transfer: practice that genuinely taxes working memory, attention control, and abstract structure will often help neighboring tasks. If g is real, you should also expect limits: a week of Sudoku will not rebuild crystallized knowledge, and a vocabulary list will not create spatial visualization. The honest training target is the narrow ability, with modest hope of near transfer, not a fantasy of swapping out the whole engine.",
      },
      {
        type: "callout",
        title: "Keep this chapter in one pocket",
        text: "When a later page speaks of “musical intelligence” or “bodily-kinesthetic intelligence,” read it as a culturally useful cluster of operations. Then ask the CHC question: which broad and narrow abilities are actually being used?",
      },
    ],
  },
  {
    slug: "gardner",
    kind: "framework",
    number: "03",
    title: "Frames of mind",
    eyebrow: "Gardner",
    tagline:
      "Eight recognized intelligences and a ninth candidate, each a way of processing a particular kind of information.",
    minutes: 8,
    icon: "layout-grid",
    operations: [
      "State Gardner’s definition of intelligence",
      "List the inclusion criteria for a new intelligence",
    ],
    body: [
      {
        type: "p",
        text: "In Frames of Mind (1983), Howard Gardner proposed seven intelligences. In 1995 he added naturalistic intelligence. Later he articulated existential intelligence as a candidate ninth dimension. The project was not to invent a nicer IQ test. It was to argue that the psychometric tradition had narrowed “intelligence” to the skills schools already reward — language and logic — and ignored equally structured capacities that cultures have trained for millennia.",
      },
      {
        type: "quote",
        text: "Intelligence is a biopsychological potential to process information that can be activated in a cultural setting to solve problems or create products that are of value in a culture.",
        cite: "Howard Gardner",
      },
      {
        type: "h",
        text: "The inclusion criteria",
      },
      {
        type: "p",
        text: "Gardner did not add a new intelligence because it sounded inspiring. Each candidate had to meet a demanding set of tests: a distinctive developmental trajectory, an evolutionary rationale, identifiable core operations, susceptibility to encoding in a symbolic system, and evidence from neuropsychology — including the pattern of deficits after focal brain damage, which can spare one capacity while injuring another.",
      },
      {
        type: "h",
        text: "The nine on this atlas",
      },
      {
        type: "ul",
        items: [
          "Linguistic — meaning, syntax, sound, and use of language.",
          "Logical-mathematical — deduction, induction, number, and causal structure.",
          "Visual-spatial — seeing, rotating, and navigating form in space.",
          "Bodily-kinesthetic — precise control of the body and of objects.",
          "Musical — pitch, rhythm, timbre, and harmonic structure.",
          "Interpersonal — reading and responding to other minds.",
          "Intrapersonal — accurate self-knowledge and self-regulation.",
          "Naturalistic — classifying living forms, terrains, and patterns in complex systems.",
          "Existential (candidate) — posing and dwelling with ultimate questions.",
        ],
      },
      {
        type: "h",
        text: "Two candidates he set aside",
      },
      {
        type: "p",
        text: "Pedagogical intelligence — the capacity to teach, to diagnose another person’s current understanding, and to sequence knowledge — overlaps so heavily with interpersonal plus linguistic skill that Gardner declined to split it off. Moral intelligence he rejected more sharply. Intelligence, in his usage, is a capacity to process information. Morality is a value judgment about how those capacities are used. Cultures disagree on the second in a way they do not on the first.",
      },
      {
        type: "callout",
        title: "Read him generously and skeptically",
        text: "The next nine chapters take each modality seriously: operations, neural correlates, professions, and a worked problem. The final theory chapter returns with the psychometric critique. You need both halves.",
      },
    ],
  },
  {
    slug: "sternberg",
    kind: "framework",
    number: "13",
    title: "Successful intelligence",
    eyebrow: "Sternberg",
    tagline:
      "Analytic, creative, and practical — three components of a mind that not only scores, but copes.",
    minutes: 8,
    icon: "split",
    operations: [
      "Distinguish analytic, creative, and practical intelligence",
      "Name tacit knowledge as the core of the practical component",
    ],
    practiceSlug: "sternberg-analytic",
    body: [
      {
        type: "p",
        text: "Robert Sternberg (1985) argued that the intelligence that matters is successful intelligence: the capacity to achieve one’s goals in a given sociocultural context by adapting to the environment, shaping it, or selecting a new one. Tests that only ask you to evaluate and compare miss two of the three working parts.",
      },
      {
        type: "h",
        text: "The three components",
      },
      {
        type: "ul",
        items: [
          "Analytic (componential) — evaluate, compare, critique, judge. Closest to what conventional tests already measure.",
          "Creative (experiential) — generate original solutions in novel situations, and automate processing so that what was once hard becomes fluent.",
          "Practical (contextual) — apply tacit knowledge: the unofficial know-how of a workplace, a street, a family, a crisis. Adapt, shape, or leave.",
        ],
      },
      {
        type: "p",
        text: "The Sternberg Triarchic Abilities Test (STAT) was built to sample all three. Later psychometric work has often found that STAT still loads heavily on g — a reminder that a theoretical distinction is not automatically a statistical one. The distinction remains useful as a training design: a person can be a sharp critic of other people’s plans and still freeze when the loading dock is misrouting packages at 40 percent above baseline.",
      },
      {
        type: "h",
        text: "A worked analytic problem",
      },
      {
        type: "p",
        text: "Two energy policies. Policy A subsidizes consumer adoption of electric vehicles by 30 percent. Policy B imposes an equivalent total-capital carbon tax at the point of refinery fossil-fuel extraction. Which has lower administrative deadweight loss and greater efficiency in reducing aggregate emissions?",
      },
      {
        type: "p",
        text: "Policy B is the more efficient instrument. A tax at the extraction choke point uses an existing regulatory gate, needs little consumer-level enforcement, and raises the price of every petroleum product, so driving, logistics, and heating all respond. Policy A subsidizes vehicle production without pricing grid emissions, adds compliance overhead, and tends to pay affluent buyers who would have purchased anyway.",
      },
      {
        type: "h",
        text: "A worked creative problem",
      },
      {
        type: "p",
        text: "Design a data storage and communication protocol for a deep-space probe crossing a high-radiation nebula where magnetic and solid-state flash memory degrade within hours.",
      },
      {
        type: "p",
        text: "One serious answer: leave charge-based memory behind. Engrave binary and higher-order data as three-dimensional sub-micron refractive pits in synthetic sapphire wafers with femtosecond lasers. Sapphire keeps lattice integrity under heat and ionizing radiation. To read, spin the disk through an onboard laser; photodetectors convert interference patterns into electrical signals just in time for transmission, never parking the data in silicon for long.",
      },
      {
        type: "h",
        text: "A worked practical problem",
      },
      {
        type: "p",
        text: "A regional distribution center records 40 percent more package misroutes than its siblings. The last manager tried write-ups and instructional posters. Errors climbed. The practical diagnosis is almost never “laziness.” High-throughput misrouting is usually perceptual fatigue, poor visual contrast, and scanner latency. Recolor dock bays with high-contrast destination lighting, replace tethered guns with wearable ring scanners that give immediate haptic feedback, and rotate workers through 90-minute cycles of sorting, scanning, and forklift work. You remove the error at the source without slowing the dock.",
      },
    ],
  },
  {
    slug: "emotional",
    kind: "framework",
    number: "14",
    title: "Four branches of feeling",
    eyebrow: "Emotional intelligence",
    tagline:
      "Not a mood, and not a personality trait. A measurable ability with a sequence: perceive, use, understand, manage.",
    minutes: 7,
    icon: "heart",
    operations: [
      "Walk the four Mayer–Salovey branches in order",
      "Separate ability EI from pop-psych “EQ”",
    ],
    practiceSlug: "emotional",
    body: [
      {
        type: "p",
        text: "Peter Salovey and John Mayer (1990) defined emotional intelligence as a cognitive ability, later operationalized in the MSCEIT (Mayer–Salovey–Caruso Emotional Intelligence Test). The popular “EQ” industry often collapses this into extraversion plus niceness. The ability model is stricter, and sequential:",
      },
      {
        type: "p",
        text: "Perception of emotion → using emotion to facilitate thought → understanding emotion → managing emotion.",
      },
      {
        type: "ul",
        items: [
          "Perceiving — accurate reading of affective signals in face, voice, and body.",
          "Facilitating — using a felt state to aim attention and improve a cognitive task, rather than treating emotion as noise.",
          "Understanding — parsing blends, progressions, and the likely next state (disappointment hardening into cynicism, for example).",
          "Managing — conscious regulation in oneself and others in the service of a goal, not the suppression of feeling as such.",
        ],
      },
      {
        type: "h",
        text: "A worked case",
      },
      {
        type: "p",
        text: "A product cancellation collapses a team from enthusiasm into sarcastic detachment. An emotionally intelligent lead does not enforce cheerfulness.",
      },
      {
        type: "ul",
        items: [
          "Perceiving: the silence, the missing questions, the sarcastic humor in stand-ups are grief and vulnerability, not defiance.",
          "Facilitating: the sharp, dissatisfied mood is useful. Aim it at a real post-mortem of project vulnerabilities.",
          "Understanding: unacknowledged effort becomes feeling undervalued, which hardens into cynicism as armor against the next disappointment.",
          "Managing: a structured retrospective names the cancellation without corporate spin, then offers the team agency — they choose the next high-impact technical problem. Resentment is not papered over; it is redirected into shared purpose.",
        ],
      },
      {
        type: "callout",
        title: "Where this sits on the atlas",
        text: "Emotional intelligence overlaps Gardner’s interpersonal and intrapersonal modalities, and it correlates with personality dimensions (especially neuroticism / emotional stability). Treat it as a trained skill set, not a second IQ score.",
      },
    ],
  },
  {
    slug: "debate",
    kind: "framework",
    number: "15",
    title: "What the evidence actually says",
    eyebrow: "The reckoning",
    tagline:
      "Gardner is a powerful educational map. Psychometrics does not grant him independent intelligences. Both facts can be true.",
    minutes: 9,
    icon: "scale",
    operations: [
      "Explain the positive manifold as a problem for strong MI theory",
      "Separate talent, personality, and cognitive ability",
    ],
    body: [
      {
        type: "p",
        text: "Gardner’s theory became popular in schools because it is humane: it tells a child who is not fast at algebra that the mind has other rooms. That is a decent moral instinct. It is not, by itself, a validated model of cognitive architecture.",
      },
      {
        type: "h",
        text: "The positive manifold, again",
      },
      {
        type: "p",
        text: "The central empirical problem for a strong reading of multiple intelligences is the positive manifold. Diverse cognitive tests covary. In Beyond g: Putting Multiple Intelligences Theory to the Test (2006), Beth Visser, Michael Ashton, and Philip Vernon gave performance tasks intended to sample Gardner’s domains. Confirmatory factor analysis showed that linguistic, logical-mathematical, spatial, naturalistic, and interpersonal tasks substantially loaded the same g factor.",
      },
      {
        type: "h",
        text: "Ability, skill, and personality are not the same object",
      },
      {
        type: "p",
        text: "Lynn Waterhouse (2006) and others argue that Gardner promoted several domains to the rank of “intelligence” that psychology already classifies more tightly:",
      },
      {
        type: "ul",
        items: [
          "Bodily-kinesthetic and musical capacities behave like sensorimotor talents and highly trained skills, not like a general reasoning mechanism.",
          "Interpersonal and intrapersonal capacities overlap the Big Five personality dimensions — extraversion, agreeableness, neuroticism — more than they overlap fluid reasoning.",
          "Classroom translations often drifted into the learning-styles (VAK) industry. Decades of tests show that matching teaching to a supposed “kinesthetic learner” does not improve real outcomes.",
        ],
      },
      {
        type: "p",
        text: "CHC theory already has a place for visual processing, auditory processing, crystallized knowledge, and so on. It does not need to declare them separate intelligences in order to take them seriously.",
      },
      {
        type: "h",
        text: "What remains worth training",
      },
      {
        type: "p",
        text: "A scientific architecture and a pedagogical map are different tools. Psychometrically, there is one general cognitive motor structured as a hierarchy of related abilities. In practice, pluralist models remain a useful reminder that human potential shows up as different talents, roles, and cultural achievements — and that a curriculum which only drills vocabulary and algebra is leaving operations untrained.",
      },
      {
        type: "quote",
        text: "Train the operation in front of you. Do not wait for a new intelligence to be discovered, and do not pretend the old g-factor vanished because a classroom poster said so.",
      },
      {
        type: "h",
        text: "Sources this atlas is built on",
      },
      {
        type: "ul",
        items: [
          "Cattell–Horn–Carroll theory of cognitive abilities.",
          "Howard Gardner, Frames of Mind (1983) and later restatements of multiple intelligences.",
          "Robert Sternberg, triarchic / successful intelligence (1985–).",
          "Mayer, Salovey, and Caruso, ability model of emotional intelligence and MSCEIT.",
          "Visser, Ashton & Vernon (2006), Beyond g.",
          "Waterhouse (2006) and related critiques of MI as cognitive architecture.",
        ],
      },
    ],
  },
];
