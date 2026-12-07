import type { TheoryPage } from "./types";

export const intelligences: TheoryPage[] = [
  {
    slug: "linguistic",
    kind: "intelligence",
    number: "04",
    title: "Linguistic intelligence",
    eyebrow: "Gardner I",
    tagline:
      "Sensitivity to meaning, order, sound, and use — the four working parts of language.",
    minutes: 7,
    icon: "book-open",
    practiceSlug: "linguistic",
    operations: ["Semantics", "Syntax", "Phonology", "Pragmatics"],
    neural: [
      "Left-hemisphere language cortex",
      "Broca’s area — articulation and syntax",
      "Wernicke’s area — semantic processing",
    ],
    professions: [
      "Writer",
      "Journalist",
      "Lawyer",
      "Linguist",
      "Translator",
      "Editor",
    ],
    body: [
      {
        type: "p",
        text: "Linguistic intelligence is not “being talkative.” It is a structured sensitivity to four layers of language at once: what words mean (semantics), how they are ordered (syntax), how they sound and rhythm (phonology), and what they are being used to do in a situation (pragmatics).",
      },
      {
        type: "p",
        text: "People who run this modality well can take a dense paragraph apart, hold competing interpretations, and rebuild the sentence so that only one reading survives. They can also do the inverse: carry a complex narrative without dropping its causal thread. The skill is analysis and transmission, not decoration.",
      },
      {
        type: "h",
        text: "What the nervous system is doing",
      },
      {
        type: "p",
        text: "The classic substrate sits in the left hemisphere: Broca’s region for articulation and syntactic structure, Wernicke’s for meaning. Injury can dissociate the two — fluent nonsense, or labored but meaningful speech — which is one reason Gardner treated language as a candidate intelligence rather than a generic “verbal IQ.”",
      },
      {
        type: "h",
        text: "How it is trained",
      },
      {
        type: "p",
        text: "The useful drills are not vocabulary flashcards. They are operations on ambiguity, compression, and argument: rewrite a statute so it cannot be gamed; recover the missing premise in an op-ed; strip a paragraph of rhythm and put the rhythm back without changing the claim. Upcoming practice modules will live on those operations.",
      },
    ],
    example: {
      title: "Linguistic ambiguity and rhetorical analysis",
      prompt:
        "Analyze the statement: “The minister declared that the government would cease funding the infrastructure project only when the environmental review proved unequivocally detrimental.” Explain how the syntactic placement of “only when” creates operational ambiguity, and rewrite the sentence to eliminate multiple interpretations.",
      answer:
        "The clause introduced by “only when” leaves the default operational baseline unclear. It is not specified whether funding continues until detrimental findings appear, or whether funding is already suspended and will be permanently halted on confirmation. The temporal onset of cessation is undefined. A precise revision: “The government will maintain infrastructure funding throughout the evaluation period; however, funding will immediately and permanently terminate if the environmental review establishes unequivocal ecological harm.”",
    },
  },
  {
    slug: "logical-mathematical",
    kind: "intelligence",
    number: "05",
    title: "Logical-mathematical intelligence",
    eyebrow: "Gardner II",
    tagline:
      "Deduction, induction, number, and cause — the capacity to follow a structure until it breaks or holds.",
    minutes: 8,
    icon: "sigma",
    practiceSlug: "logical-mathematical",
    operations: [
      "Deductive proof",
      "Inductive pattern",
      "Numerical lawfulness",
      "Causal analysis",
    ],
    neural: [
      "Bilateral parieto-frontal networks",
      "Intraparietal sulcus — numerical magnitude",
      "Dorsolateral prefrontal cortex — working memory and rule evaluation",
    ],
    professions: [
      "Mathematician",
      "Software engineer",
      "Logician",
      "Scientist",
      "Actuary",
      "Cryptographer",
    ],
    body: [
      {
        type: "p",
        text: "Logical-mathematical intelligence is the capacity to form hypotheses, run formal proofs, notice numerical regularities, and trace cause. It includes both the slow work of deduction and the leap of induction — seeing that a local pattern is an instance of a law.",
      },
      {
        type: "p",
        text: "Algorithmic problem-solving belongs here: not the memorization of a trick, but the ability to state an invariant and keep it true through every case. The 100 light-bulb problem below is a classic because the arithmetic is trivial and the invariant is not.",
      },
      {
        type: "h",
        text: "Neural correlates",
      },
      {
        type: "p",
        text: "Numerical magnitude depends heavily on the intraparietal sulcus. Holding a rule in mind while testing cases is a dorsolateral prefrontal job. These networks are bilateral, which is a reminder that “left-brain logic” is a magazine slogan, not a map.",
      },
      {
        type: "h",
        text: "How it is trained",
      },
      {
        type: "p",
        text: "Useful practice forces you to name the principle before you compute. Prove why, then count. Upcoming drills will mix number-theory invariants, constraint satisfaction, and short proofs that fail if a hidden assumption is left unstated.",
      },
    ],
    example: {
      title: "Algorithmic logic and a deductive invariant",
      prompt:
        "You have 100 light bulbs, all initially off, numbered 1 through 100. You make 100 passes. On pass k you toggle every k-th bulb. After all 100 passes, which numbered bulbs remain illuminated, and what mathematical principle dictates this?",
      answer:
        "The bulbs that remain on are the perfect squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, and 100. A bulb ends on if and only if it is toggled an odd number of times. The toggle count equals the number of positive divisors. Divisors generally come in distinct pairs, so the count is even. A perfect square has one divisor paired with itself (√n), so the count is odd. Only squares stay on.",
    },
  },
  {
    slug: "spatial",
    kind: "intelligence",
    number: "06",
    title: "Visual-spatial intelligence",
    eyebrow: "Gardner III",
    tagline:
      "Seeing the world, rotating it, cutting it, and finding a path through it — without moving the object.",
    minutes: 7,
    icon: "box",
    practiceSlug: "spatial",
    operations: [
      "Mental rotation",
      "3D projection from 2D",
      "Visual encoding",
      "Spatial navigation",
    ],
    neural: [
      "Dorsal visual stream — the “where” pathway",
      "Right parietal lobe",
      "Primary visual cortex in the occipital lobe",
      "Hippocampal mapping of space",
    ],
    professions: [
      "Architect",
      "Cartographer",
      "Pilot",
      "Surgeon",
      "Industrial designer",
      "Graphics engineer",
    ],
    body: [
      {
        type: "p",
        text: "Visual-spatial intelligence is the ability to perceive the visual world, manipulate forms in the mind, rotate them, take cross-sections, and navigate. It includes translating a flat drawing into a solid, and a solid back into a plan.",
      },
      {
        type: "p",
        text: "This is not the same as having a good eye for color. A person can have refined taste and still be unable to hold a regular octahedron in mind long enough to know what a mid-height cut looks like. The operation is simulation.",
      },
      {
        type: "h",
        text: "Neural correlates",
      },
      {
        type: "p",
        text: "The dorsal stream through parietal cortex carries spatial location and motion. The hippocampus contributes cognitive maps. Right-parietal injury can devastate spatial construction while leaving language almost intact — another of Gardner’s dissociation arguments.",
      },
      {
        type: "h",
        text: "How it is trained",
      },
      {
        type: "p",
        text: "The coming drills will ask for cross-sections, unfolding of polyhedra, mirror reversals, and route compression. Paper and a pencil remain undefeated tools. So does closing your eyes and rotating the object until a face lies flat.",
      },
    ],
    example: {
      title: "3D decomposition and a cross-section",
      prompt:
        "An opaque regular octahedron rests with one triangular face flush on a table. A plane cuts through it parallel to the table, exactly midway between the resting face and the uppermost parallel top vertex. What exact two-dimensional shape is the intersection?",
      answer:
        "A regular hexagon. A regular octahedron has eight equilateral triangular faces in opposing parallel pairs. Resting on one face puts the opposite face parallel at the top. A mid-height horizontal cut meets the six lateral faces. Threefold rotational symmetry around the vertical axis, plus equal distance from both bases, makes six equal edges and equal interior angles — a regular hexagon.",
    },
  },
  {
    slug: "bodily-kinesthetic",
    kind: "intelligence",
    number: "07",
    title: "Bodily-kinesthetic intelligence",
    eyebrow: "Gardner IV",
    tagline:
      "The body as an instrument: proprioception, timing, and the closed-loop correction of a movement already in flight.",
    minutes: 7,
    icon: "person-standing",
    practiceSlug: "bodily-kinesthetic",
    operations: [
      "Gross and fine motor control",
      "Proprioceptive integration",
      "Balance",
      "Spatiotemporal timing",
    ],
    neural: [
      "Primary motor cortex (precentral gyrus)",
      "Basal ganglia — sequencing of motor patterns",
      "Cerebellum — calibration of fluency and precision",
    ],
    professions: [
      "Athlete",
      "Dancer",
      "Microsurgeon",
      "Restorer",
      "Craftsperson",
      "Instrumental performer",
    ],
    body: [
      {
        type: "p",
        text: "Bodily-kinesthetic intelligence is the capacity to manipulate objects and to govern one’s own body with precision. It includes the large movements of sport and dance and the microscopic ones of surgery and restoration. The hidden half is proprioception: knowing where a joint is without looking.",
      },
      {
        type: "p",
        text: "Psychometric critics often reclassify this as a sensorimotor talent rather than a “reasoning intelligence.” For training, the label matters less than the operation. A 100-millisecond correction in a throw is still a structured information process, whether or not it belongs on an IQ battery.",
      },
      {
        type: "h",
        text: "Neural correlates",
      },
      {
        type: "p",
        text: "Primary motor cortex issues the command. Basal ganglia sequence the pattern. The cerebellum continuously calibrates timing and force. Muscle spindles and Golgi tendon organs supply the afferent stream. When that loop is late, ligaments take the load.",
      },
      {
        type: "h",
        text: "How it is trained",
      },
      {
        type: "p",
        text: "Upcoming modules cannot put a javelin in your hand through a phone. They can train the analytic side of the skill: naming the compensation, sequencing a closed-loop response, and building a mental model of the kinetic chain so that physical practice, when you do it, has a target.",
      },
    ],
    example: {
      title: "Neuromuscular timing and biomechanical compensation",
      prompt:
        "During the acceleration phase of an overhead javelin throw, the athlete’s lead planting foot slips laterally by 5 centimeters on ground contact. Describe the closed-loop proprioceptive and mechanical compensations the neuromuscular system must execute within 100 milliseconds to preserve throw trajectory and protect collateral ligaments.",
      answer:
        "Mechanoreceptors in ankle and knee (Golgi tendon organs, muscle spindles) send a rapid afferent volley via the spinocerebellar tract. (1) Stabilization: peroneus longus, tibialis anterior, and quadriceps co-contract, stiffening knee and subtalar joint against valgus torque and unloading the medial collateral ligament. (2) Redistribution: contralateral gluteus medius and obliques shift the pelvis back and re-center mass over the base of support. (3) Kinetic chain: the shoulder slightly delays humeral internal rotation and lengthens the latissimus eccentric, substituting trunk flexion for lost ground-reaction force so release velocity is preserved.",
    },
  },
  {
    slug: "musical",
    kind: "intelligence",
    number: "08",
    title: "Musical intelligence",
    eyebrow: "Gardner V",
    tagline:
      "Pitch, rhythm, timbre, and harmony — hearing structure in time, then changing it on purpose.",
    minutes: 7,
    icon: "music",
    practiceSlug: "musical",
    operations: [
      "Pitch discrimination",
      "Meter and rhythm",
      "Harmonic modulation",
      "Timbre",
    ],
    neural: [
      "Right superior temporal gyrus",
      "Heschl’s gyrus — primary auditory cortex",
      "Premotor regions for auditory–motor coupling",
    ],
    professions: [
      "Composer",
      "Conductor",
      "Instrumentalist",
      "Producer",
      "Sound engineer",
      "Acoustician",
    ],
    body: [
      {
        type: "p",
        text: "Musical intelligence is the capacity to perceive, analyze, create, and transform musical elements: pitch, rhythm, tempo, harmony, and timbre. People who run this modality well hear a wrong interval the way a proofreader sees a missing word. They also hear what a modulation will cost the inner voices.",
      },
      {
        type: "p",
        text: "Like bodily skill, musical capacity is often filed by psychometricians as a specialized talent. Gardner’s reply is developmental and neurological: music has core operations, a symbolic system (notation), a characteristic learning path, and a partly dissociable neural base.",
      },
      {
        type: "h",
        text: "Neural correlates",
      },
      {
        type: "p",
        text: "Primary auditory cortex (Heschl’s gyrus) and the right superior temporal gyrus carry much of pitch and contour. Premotor cortex couples what is heard to what can be played. That coupling is why silent score-reading can still light motor areas in a trained musician.",
      },
      {
        type: "h",
        text: "How it is trained",
      },
      {
        type: "p",
        text: "Coming drills will start on paper: four-part voice leading, detecting parallel fifths, naming the function of a secondary dominant, and rhythmic dictation. Ear training is the long game; analysis is the part an atlas can begin at once.",
      },
    ],
    example: {
      title: "Tonal modulation and harmonic voice leading",
      prompt:
        "In four-part SATB writing you modulate from G major to E minor using a secondary dominant (B7). If the soprano holds the leading tone (D♯), explain the voice-leading constraints on tenor and alto as the chord resolves into the E minor tonic triad, without parallel fifths or voice crossings.",
      answer:
        "B7 (B–D♯–F♯–A) into E minor (E–G–B): (1) Soprano D♯ resolves up a half-step to E. (2) The chordal seventh, A, in the alto, resolves down by step to G, which supplies the minor third. (3) Tenor holds F♯. To avoid parallel fifths with a bass that moves B → E, the tenor should step down to E or up to B. Stepping down to E yields a tripled tonic with the third present — complete, with no consecutive fifths and no overlap.",
    },
  },
  {
    slug: "interpersonal",
    kind: "intelligence",
    number: "09",
    title: "Interpersonal intelligence",
    eyebrow: "Gardner VI",
    tagline:
      "Other minds as readable systems: intention, affect, status, and the sentence that lowers the temperature without dropping the standard.",
    minutes: 7,
    icon: "users",
    practiceSlug: "interpersonal",
    operations: [
      "Theory of mind",
      "Nonverbal reading",
      "Empathy",
      "Negotiation and de-escalation",
    ],
    neural: [
      "Mirror neuron system",
      "Medial prefrontal cortex",
      "Temporoparietal junction (TPJ)",
      "Amygdala",
    ],
    professions: [
      "Diplomat",
      "Mediator",
      "HR leader",
      "Psychotherapist",
      "Political leader",
      "Teacher",
    ],
    body: [
      {
        type: "p",
        text: "Interpersonal intelligence is the capacity to recognize, understand, and respond to the states, intentions, motives, and feelings of other people. It includes the small data of microexpression, tone, and posture, and the large work of conflict: naming the latent threat under the stated complaint.",
      },
      {
        type: "p",
        text: "This modality correlates with personality (agreeableness, extraversion) more than some of Gardner’s other entries. It is still trainable as a skill. Diplomats are made, in part, by rehearsal.",
      },
      {
        type: "h",
        text: "Neural correlates",
      },
      {
        type: "p",
        text: "Theory of mind — representing that another person has a different model of the world — depends on medial prefrontal cortex and the temporoparietal junction. The amygdala tags salience and threat. Mirror systems support a fast, bodily estimate of what the other person is doing. None of this is mind-reading. It is structured inference under time pressure.",
      },
      {
        type: "h",
        text: "How it is trained",
      },
      {
        type: "p",
        text: "Upcoming scenarios will withhold the “right feeling” and ask for a next sentence: validate the latent stake, keep accountability, refuse the bait of the surface argument. The example below is the template.",
      },
    ],
    example: {
      title: "Stakeholder de-escalation and latent motive",
      prompt:
        "In an emergency operational review, the lead product architect says: “Management is actively sabotaging the engineering team by cutting QA cycles, and I refuse to sign off on this release.” Rather than arguing about testing schedules, identify the latent threat and compose an immediate verbal response that de-escalates hostility while preserving accountability.",
      answer:
        "The outburst is not a technical dispute. It is a defense against personal liability. The architect expects production failure and believes the team is being positioned to take the blame. Do not fight the word “sabotage.” Speak to the stake: “Your signature is your technical reputation, and you will not be asked to endorse a release whose risks are hidden. Let us put the exact QA gaps you see into a formal risk register. If executives proceed, operational liability stays with the executive committee, not the technical leads. Show us the three testing pathways that cannot be skipped.”",
    },
  },
  {
    slug: "intrapersonal",
    kind: "intelligence",
    number: "10",
    title: "Intrapersonal intelligence",
    eyebrow: "Gardner VII",
    tagline:
      "A working model of yourself: affect, bias, limits, and the protocol that stops ego from driving the next decision.",
    minutes: 7,
    icon: "user",
    practiceSlug: "intrapersonal",
    operations: [
      "Metacognition",
      "Affective differentiation",
      "Self-regulation",
      "Value-aligned choice",
    ],
    neural: [
      "Anterior cingulate cortex — conflict and error",
      "Anterior insula — interoception",
      "Ventromedial prefrontal cortex — self-valuation",
    ],
    professions: [
      "Philosopher",
      "Psychoanalyst",
      "Memoirist",
      "Researcher",
      "Strategic planner",
    ],
    body: [
      {
        type: "p",
        text: "Intrapersonal intelligence is accurate self-awareness: of emotion, of personal limits, of values, of motivation, and of cognitive bias — plus the capacity to regulate that inner weather long enough to act in line with one’s own integrity.",
      },
      {
        type: "p",
        text: "The core operation is metacognition: thinking about one’s own thinking without treating the thought as a command. A wave of anxiety after a thesis breaks is information about the body. It is not information about the market.",
      },
      {
        type: "h",
        text: "Neural correlates",
      },
      {
        type: "p",
        text: "The anterior cingulate flags conflict and error. The insula maps internal bodily state. Ventromedial prefrontal cortex contributes to how the self is valued and how decisions are weighed against that self. Damage here can leave reasoning tests intact while wrecking real-life choice — a dissociation Gardner leaned on.",
      },
      {
        type: "h",
        text: "How it is trained",
      },
      {
        type: "p",
        text: "Coming modules will be protocols, not moods: label the interoception, name the bias, run a counterfactual that removes sunk cost. The investment example below is the pattern.",
      },
    ],
    example: {
      title: "Metacognitive bias and emotional regulation",
      prompt:
        "An investment thesis you spent six months building is broken by a new regulation. You feel a physical wave of anxiety and an urge to hunt fringe data that would prove the model can still work. Formulate an intrapersonal protocol that decouples ego-preservation from the financial decision.",
      answer:
        "Three phases. (1) Interoceptive labeling: name the viscera — heart rate, stomach — without treating them as guidance. “This is ego threat and loss aversion, triggered by sunk cost and public error.” (2) Bias disarticulation: the hunt for supportive fringe data is confirmation bias reducing dissonance, not seeking truth. (3) Epistemic reset: “If I held zero capital in this asset today, would I buy?” If the honest answer is no, trigger the stop-loss and write an autopsy of the regulatory blind spot.",
    },
  },
  {
    slug: "naturalistic",
    kind: "intelligence",
    number: "11",
    title: "Naturalistic intelligence",
    eyebrow: "Gardner VIII",
    tagline:
      "The mind that sorts the living world — and, in a city, the mind that spots the anomaly in a complex system.",
    minutes: 7,
    icon: "leaf",
    practiceSlug: "naturalistic",
    operations: [
      "Taxonomic classification",
      "Pattern detection in ecosystems",
      "Morphological discrimination",
      "Anomaly spotting in complex systems",
    ],
    neural: [
      "Ventral occipitotemporal cortex",
      "Fusiform gyrus — expert visual categorization",
      "Parietal regions supporting spatial sort",
    ],
    professions: [
      "Biologist",
      "Ecologist",
      "Geologist",
      "Agronomist",
      "Veterinarian",
      "Botanist",
      "Meteorologist",
    ],
    body: [
      {
        type: "p",
        text: "Added in 1995, naturalistic intelligence is expertise in recognizing, distinguishing, and classifying plants, animals, landforms, weather, and ecological patterns. Gardner later noted the urban translation: the same taxonomic engine can sort anomalies in complex data, because the operation is discrimination under a hierarchy, not a fondness for forests.",
      },
      {
        type: "p",
        text: "Convergent evolution is a perfect probe of this modality. Two organisms can look like siblings and belong to different kingdoms of strategy. The intelligence is in refusing the first resemblance and asking what the sap is doing.",
      },
      {
        type: "h",
        text: "Neural correlates",
      },
      {
        type: "p",
        text: "Ventral occipitotemporal cortex, especially fusiform gyrus, supports expert visual categorization — faces, species, cars, birds, depending on training. Naturalistic skill is in large part a trained visual taxonomy with a conceptual tree behind it.",
      },
      {
        type: "h",
        text: "How it is trained",
      },
      {
        type: "p",
        text: "Coming drills will pair look-alikes, ask for the diagnostic trait, and then demand the evolutionary why. Field work is the real teacher. The atlas can build the habit of looking twice.",
      },
    ],
    example: {
      title: "Taxonomic classification and ecological adaptation",
      prompt:
        "In an unfamiliar arid ecosystem you find two succulents that look nearly identical: thick, leafless, ribbed green stems with sharp spine clusters. Specimen X secretes a clear mucilaginous sap when punctured. Specimen Y exudes a milky, toxic latex. Name their families and explain why they look the same despite evolutionary divergence.",
      answer:
        "X is Cactaceae (true cacti), mostly New World, with non-toxic mucilage and areoles from which spines emerge. Y is Euphorbiaceae (succulent spurges), largely Old World arid zones, with toxic diterpene latex as a chemical defense. The resemblance is convergent evolution. The same pressures — radiation, water scarcity, herbivory — independently produced stem succulence, leaf loss, CAM photosynthesis, and spines for defense and a thermal boundary layer.",
    },
  },
  {
    slug: "existential",
    kind: "intelligence",
    number: "12",
    title: "Existential intelligence",
    eyebrow: "Gardner IX · candidate",
    tagline:
      "The capacity to pose ultimate questions — meaning, death, cosmos, consciousness — and to stay with them without cheap answers.",
    minutes: 7,
    icon: "orbit",
    practiceSlug: "existential",
    operations: [
      "Ontological analysis",
      "Teleological reasoning",
      "Perspective from the cosmic viewpoint",
      "Ironic commitment",
    ],
    neural: [
      "Diffuse prefrontal and associative cortical networks — no single focal “organ” of philosophy",
    ],
    professions: [
      "Philosopher",
      "Theologian",
      "Bioethicist",
      "Theoretical cosmologist",
      "Essayist",
    ],
    body: [
      {
        type: "p",
        text: "Gardner called this “half an intelligence.” It meets developmental and phenomenological tests: children ask why there is something rather than nothing; cultures build institutions around death and meaning; some adults make a life of the questions. What it lacks is a clean neural address. Philosophical thought rides distributed prefrontal and associative networks, not a module you can lesion in isolation.",
      },
      {
        type: "p",
        text: "That is a scientific caution, not a dismissal. The operation is real: holding a first-person seriousness about one’s projects and a third-person view from which those projects look arbitrary — at the same time — without collapsing into either dogma or resignation.",
      },
      {
        type: "h",
        text: "How it is trained",
      },
      {
        type: "p",
        text: "Upcoming modules will be short philosophical problems with a demand for a practical stance, not a slogan. Nagel’s absurdity, below, is the prototype: distinguish the claim from nihilism, then say what a person is supposed to do on Monday.",
      },
    ],
    example: {
      title: "Ontological paradox and teleological stance",
      prompt:
        "Thomas Nagel argues that human life is absurd because we cannot escape a clash between the absolute seriousness with which we live and the permanent possibility of seeing our efforts as arbitrary. How does this differ from nihilism, and what practical stance toward action does it imply?",
      answer:
        "Nagel’s absurdity is not nihilism. Nihilism says life lacks objective value and therefore pursuits are pointless — a path toward resignation. Absurdity, for Nagel, is an internal collision: we can take a detached viewpoint from which striving looks ungrounded, and we still cannot stop striving. The implied stance is existential irony. Knowing that ambitions are cosmically ungrounded frees a person from dogma, and still permits full commitment, held with a light humility about their place in the universe.",
    },
  },
];
