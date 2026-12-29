import type { NavTab } from "../components/Navbar";

export interface MemorySocietyPillar {
  id: string;
  index: string;
  title: string;
  sanskritTitle: string;
  domain: string;
  repositorySource: string;
  coreMechanism: string;
  societalFunction: string;
  modernEquivalent: string;
  protocols: string[];
  relatedTab: NavTab;
}

export interface VidyasthanaItem {
  number: string;
  group: "Veda (Shruti)" | "Vedanga (Limbs)" | "Upanga (Pillars)" | "Upaveda (Applied)";
  sanskrit: string;
  name: string;
  scope: string;
  memoryTechnique: string;
  societalOutcome: string;
}

export interface Kala64Item {
  id: number;
  sanskrit: string;
  name: string;
  domain:
    | "Material & Engineering STEM"
    | "Civic Strategy & Logic"
    | "Health, Botanical & Culinary"
    | "Acoustic & Literary Memory"
    | "Architecture, Craft & Design"
    | "Social Diplomacy & Movement";
  lifeSkillApplication: string;
  classicalReference: string;
}

export interface WorkflowStage {
  stageNumber: string;
  name: string;
  sanskrit: string;
  ashramaPhase: string;
  objective: string;
  cognitiveTools: string[];
  verificationGate: string;
  societalOutput: string;
}

export interface SamavartanaStandard {
  code: string;
  sanskrit: string;
  iast: string;
  translation: string;
  civicPrinciple: string;
  sourceRef: string;
}

export interface PublicRepositoryRecord {
  id: string;
  institution: string;
  archiveName: string;
  url: string;
  location: string;
  collectionFocus: string;
  standardsHosted: string[];
}

export interface MnemonicPreset {
  id: string;
  title: string;
  source: string;
  padas: string[];
  iastPadas: string[];
  translation: string;
}

export const CIVILIZATION_MEMORY_PILLARS: MemorySocietyPillar[] = [
  {
    id: "shruti-smriti-os",
    index: "01",
    title: "Shruti & Smriti Distributed Living Memory",
    sanskritTitle: "श्रुति-स्मृति लोकरक्षा तन्त्रम्",
    domain: "Cognitive Preservation Architecture",
    repositorySource: "IGNCA Vedic Heritage Portal · UNESCO Intangible Heritage",
    coreMechanism:
      "Rather than trusting fragile clay tablets or centralized imperial archives to survive fire, conquest, or climate, Vedic society turned living human minds across diverse lineages (Shakhas) into redundant, pitch-checked nodes running error-correcting recitation protocols (Ashta Vikriti).",
    societalFunction:
      "Guarantees zero-bit drift over three millennia without needing literacy bottlenecks or centralized censorship.",
    modernEquivalent: "Decentralized RAID-parity distributed database & cryptographic checksums",
    protocols: [
      "Svadhyaya daily active-recall cycles anchored to pitch (Udātta, Anudātta, Svarita)",
      "Ashta Vikriti permutation cross-checks (Jaṭā, Mālā, Śikhā, Ghana)",
      "Shakha specialization across geographic regions for multi-site redundancy"
    ],
    relatedTab: "veda_pathana"
  },
  {
    id: "sabha-samiti-vidatha",
    index: "02",
    title: "Sabha, Samiti & Vidatha Deliberative Assemblies",
    sanskritTitle: "सभा समिति विदथ लोकतन्त्रम्",
    domain: "Collective Civic Governance",
    repositorySource: "Rigveda Mandala 10 · Atharvaveda 7.12 · IKS Policy Papers",
    coreMechanism:
      "Governance relied on institutionalized institutional memory across three deliberative bodies: the Vidatha (oldest egalitarian communal assembly distributing wealth and rites), the Samiti (all-citizen folk assembly electing and checking the Rajan), and the Sabha (judicial council of elders and Sabhavatis).",
    societalFunction:
      "Prevents autocracy by anchoring royal legitimacy in continuous citizen assembly consensus and precedent memory.",
    modernEquivalent: "Constitutional bicameral assembly + citizen jury & deliberative council",
    protocols: [
      "Samiti authority to ratify, counsel, or depose leadership",
      "Sabha judicial precedent resolution (Narishṭhā — inviolable collective verdict)",
      "Vidatha open-floor cultural, economic, and defensive coordination"
    ],
    relatedTab: "pracheen_niti_vagmay"
  },
  {
    id: "shreni-guild-memory",
    index: "03",
    title: "Shreni Guilds & Autonomous Apprenticeship",
    sanskritTitle: "श्रेणी-धर्म एवं शिल्प-परम्परा",
    domain: "Vocational Economy & Craft Transmission",
    repositorySource: "Kautilya Arthashastra Book II · Dharma Shastra Guild Codes",
    coreMechanism:
      "Metallurgists, weavers, builders (Sthapatis), mariners, and bankers operated inside self-governing Shreni corporations. Craft secrets, metallurgical ratios, weight-and-measure tolerances, and apprentice contracts were stored as oral Shreni-dharma enforced by guild courts.",
    societalFunction:
      "Preserved complex STEM manufacturing standards (e.g., Wootz steel, botanical dyes, temple acoustics) independently of dynastic regime changes.",
    modernEquivalent: "Open standards consortium + vocational apprenticeship guild + credit union",
    protocols: [
      "Guild-level autonomous adjudication (Shreni-vyavahara) recognized by the state",
      "Hereditary and adopted apprenticeship pipelines preserving Chatushashti Kalas",
      "Trust endowments (Akshaya Nivi) funding public temples, water tanks, and rest houses"
    ],
    relatedTab: "acharya_works"
  },
  {
    id: "chaturashrama-lifecycle",
    index: "04",
    title: "Chaturashrama & Purushartha Societal OS",
    sanskritTitle: "चतुराश्रम पुरुषार्थ जीवनचक्रम्",
    domain: "Intergenerational Human Development",
    repositorySource: "Chandogya Upanishad · Taittiriya Aranyaka · BORI Corpus",
    coreMechanism:
      "Society synchronized every citizen's lifecycle across four stages—Brahmacharya (memory absorption), Grihastha (civic and economic productivity), Vanaprastha (mentorship & institutional advisory), and Sannyasa (ego-free contemplation)—balanced by Dharma, Artha, Kama, and Moksha.",
    societalFunction:
      "Prevents intergenerational wealth hoarding or elder alienation by converting senior citizens (Vanaprastha) into unpaid teachers and impartial judges.",
    modernEquivalent: "Lifelong capability framework & intergenerational knowledge transfer cycle",
    protocols: [
      "Universal memory & ethics immersion before entering economic production",
      "Householder surplus sustaining student Gurukulas and monastic researchers",
      "Scheduled transition into advisory mentorship to pass institutional memory downward"
    ],
    relatedTab: "shodasha_sanskars"
  },
  {
    id: "pancha-mahayajna-rta",
    index: "05",
    title: "Pancha Mahayajna & Rta Eco-Civic Protocol",
    sanskritTitle: "पञ्चमहायज्ञ एवं ऋत-व्यवस्था",
    domain: "Ecological Consciousness & Daily Ethics",
    repositorySource: "Shatapatha Brahmana 11.5.6 · Taittiriya Upanishad Shiksha Valli",
    coreMechanism:
      "Every household executed five daily civic-ecological recalibrations aligning human society with Rta (cosmic rhythm): Brahma Yajna (study/memory maintenance), Deva Yajna (elemental reverence), Pitru Yajna (ancestral continuity), Manushya Yajna (hospitality), and Bhuta Yajna (feeding animals & biodiversity).",
    societalFunction:
      "Converts abstract environmental and social ethics into concrete, daily embodied habits without needing police enforcement.",
    modernEquivalent: "Daily ecological stewardship + lifelong learning + mutual-aid social contract",
    protocols: [
      "Mandatory daily Svadhyaya keeping community literacy and recitation alive",
      "Daily biodiversity nourishment (Bali-vaishvadeva) before family dining",
      "Atithi Devo Bhava decentralized traveler hospitality network"
    ],
    relatedTab: "traditions"
  }
];

export const VIDYASTHANA_18: VidyasthanaItem[] = [
  {
    number: "01",
    group: "Veda (Shruti)",
    sanskrit: "ऋग्वेदः",
    name: "Rigveda Samhita",
    scope: "10 Mandalas · 1,028 Hymns on Cosmic Order (Rta), Acoustics & Rigorous Inquiry",
    memoryTechnique: "Padapatha + Ashta Vikriti pitch locking (Udatta, Anudatta, Svarita)",
    societalOutcome: "Establishes philosophical inquiry, civic unity (Samjnana Sukta), and cosmic awe"
  },
  {
    number: "02",
    group: "Veda (Shruti)",
    sanskrit: "यजुर्वेदः",
    name: "Yajurveda (Shukla & Krishna)",
    scope: "Prose and metric liturgical engineering, spatial geometry (Shulba) & civic yajnas",
    memoryTechnique: "Sequential procedural chunking tied to physical altar movements",
    societalOutcome: "Standardizes synchronized collective teamwork and geometric precision"
  },
  {
    number: "03",
    group: "Veda (Shruti)",
    sanskrit: "सामवेदः",
    name: "Samaveda",
    scope: "Musical recension of Rigvedic hymns; genesis of the seven Swaras & Raga acoustics",
    memoryTechnique: "Sama-gana melodic contour & Hasta-mudra finger-joint pitch tracking",
    societalOutcome: "Emotional harmonization, therapeutic sound, and acoustic mastery"
  },
  {
    number: "04",
    group: "Veda (Shruti)",
    sanskrit: "अथर्ववेदः",
    name: "Atharvaveda",
    scope: "Applied medicine, botany, statecraft, ecology (Bhumi Sukta), domestic architecture",
    memoryTechnique: "Applied situational incantations bound to herbs, dwellings & civic oaths",
    societalOutcome: "Public health, earth conservation, and community conflict resolution"
  },
  {
    number: "05",
    group: "Vedanga (Limbs)",
    sanskrit: "शिक्षा",
    name: "Shiksha (Phonetics & Pedagogy)",
    scope: "Paninian & Taittiriya articulatory phonetics, Varna-sthana, Matra timing & civic conduct",
    memoryTechnique: "Resonance mapping across 8 articulatory seats (Ashta Sthana)",
    societalOutcome: "Flawless multi-regional speech standardization and auditory clarity"
  },
  {
    number: "06",
    group: "Vedanga (Limbs)",
    sanskrit: "कल्पः",
    name: "Kalpa (Shrauta, Grihya, Dharma, Shulba)",
    scope: "Procedural manuals for community rites, domestic sanskars, civic law & altar geometry",
    memoryTechnique: "Ultra-compressed Sutra aphorisms (laghava) minimizing syllables",
    societalOutcome: "Consistent community law, life transitions, and Euclidean-like construction"
  },
  {
    number: "07",
    group: "Vedanga (Limbs)",
    sanskrit: "व्याकरणम्",
    name: "Vyakarana (Generative Grammar)",
    scope: "Ashtadhyayi of Panini · 3,995 algorithmic rules deriving infinite Sanskrit utterances",
    memoryTechnique: "14 Shiva Sutras Pratyahara bitmask compression + Anuvritti inheritance",
    societalOutcome: "Prevents semantic drift across centuries; formal linguistic computing"
  },
  {
    number: "08",
    group: "Vedanga (Limbs)",
    sanskrit: "निरुक्तम्",
    name: "Nirukta (Etymology & Semantics)",
    scope: "Yaska's Nighantu commentary decoding verbal roots behind shifting poetic usages",
    memoryTechnique: "Dhatu-root clustering around primary action-concepts",
    societalOutcome: "Prevents dogmatic literalism by preserving deep semantic intent"
  },
  {
    number: "09",
    group: "Vedanga (Limbs)",
    sanskrit: "छन्दः",
    name: "Chhandas (Prosody & Binary Combinatorics)",
    scope: "Pingala Chhandashastra · Laghu/Guru syllabic rhythm, Prastara & Meru (Pascal's Triangle)",
    memoryTechnique: "Metrical cadence locks; altered syllables break rhythm immediately",
    societalOutcome: "Error-checked poetic transmission and early binary math (Pratyaya)"
  },
  {
    number: "10",
    group: "Vedanga (Limbs)",
    sanskrit: "ज्योतिषम्",
    name: "Jyotisha (Astronomy & Calendrics)",
    scope: "Vedanga Jyotisha, Siddhantic ephemeris, Lunisolar Panchanga & agricultural seasons",
    memoryTechnique: "Katapayadi & Bhutasamkhya numeric verse encodings",
    societalOutcome: "Synchronizes sowing, irrigation, maritime navigation, and civic festivals"
  },
  {
    number: "11",
    group: "Upanga (Pillars)",
    sanskrit: "पुराण-इतिहासः",
    name: "Puranas & Itihasa (Living Historical Memory)",
    scope: "Ramayana, Mahabharata, 18 Mahapuranas narrating ethics through dynastic memory",
    memoryTechnique: "Storytelling, Kathakali/Harikatha, and festival theater",
    societalOutcome: "Democratizes subtle Vedantic ethics for every household regardless of scholarship"
  },
  {
    number: "12",
    group: "Upanga (Pillars)",
    sanskrit: "न्याय-वैशेषिकम्",
    name: "Nyaya (Epistemology & Logic)",
    scope: "16 Padarthas, 4 Pramanas (Perception, Inference, Comparison, Testimony), Fallacy detection",
    memoryTechnique: "Structured 5-step Pancavayava syllogism & Shastrartha debate rules",
    societalOutcome: "Cultivates rigorous critical thinking and evidence-based legal forensics"
  },
  {
    number: "13",
    group: "Upanga (Pillars)",
    sanskrit: "मीमांसा",
    name: "Mimamsa (Hermeneutics & Civic Interpretation)",
    scope: "Jaimini Sutras · Rules for resolving textual ambiguity and statutory conflict",
    memoryTechnique: "Adhikarana 5-part logical case analysis",
    societalOutcome: "Direct progenitor of Indian jurisprudence and statutory interpretation"
  },
  {
    number: "14",
    group: "Upanga (Pillars)",
    sanskrit: "धर्मशास्त्रम्",
    name: "Dharma Shastra (Civic Law & Responsibility)",
    scope: "Contextual duties, contracts, ecology, property stewardship, hospitality & reparations",
    memoryTechnique: "Anushtup metrical legal maxims retrievable in panchayat councils",
    societalOutcome: "Restorative local justice without oppressive centralized surveillance"
  },
  {
    number: "15",
    group: "Upaveda (Applied)",
    sanskrit: "आयुर्वेदः",
    name: "Ayurveda (Life & Longevity Science)",
    scope: "Charaka, Sushruta, Vagbhata · Dinacharya, Ritucharya, preventive dietetics & surgery",
    memoryTechnique: "Sutrasthana rhyming diagnostics & Dravyaguna rasa-virya mnemonics",
    societalOutcome: "Community healthcare resilience centered on home kitchens and botanical literacy"
  },
  {
    number: "16",
    group: "Upaveda (Applied)",
    sanskrit: "धनुर्वेदः",
    name: "Dhanurveda (Civic Defense & Strategic Focus)",
    scope: "Physical conditioning, ballistics, fortification, non-lethal restraint & Dharma-yuddha",
    memoryTechnique: "Kinesthetic mudra-breath drills and strategic Vyuhas",
    societalOutcome: "Disciplined protection of communities without wanton cruelty"
  },
  {
    number: "17",
    group: "Upaveda (Applied)",
    sanskrit: "गान्धर्ववेदः",
    name: "Gandharvaveda (Acoustics, Music & Performing Arts)",
    scope: "Natyashastra · 64 artistic media unifying Rasa psychology, stage engineering & raga",
    memoryTechnique: "Sargam solfege, Bol mnemonic syllables & Navarasa embodiment",
    societalOutcome: "Sustains collective joy, emotional catharsis, and temple-plaza culture"
  },
  {
    number: "18",
    group: "Upaveda (Applied)",
    sanskrit: "अर्थशास्त्र-स्थापत्यवेदः",
    name: "Arthashastra & Sthapatyaveda (Governance & Urbanism)",
    scope: "Statecraft, guild economics, taxation, irrigation canals, acoustic & solar architecture",
    memoryTechnique: "15 Adhikarana policy tables & Mandala geopolitical geometries",
    societalOutcome: "Builds flood-resilient towns, thriving guilds, and transparent fiscal policy"
  }
];

export const CHATUSHASHTI_64_KALAS: Kala64Item[] = [
  { id: 1, sanskrit: "गीतम्", name: "Gīta (Vocal Music & Nada Yoga)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Pitch modulation, collective singing, and emotional regulation", classicalReference: "Kamasutra 1.3.16 / Shukraniti" },
  { id: 2, sanskrit: "वाद्यम्", name: "Vādya (Instrumental Acoustics)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Construction and mastery of percussion, string, and wind instruments", classicalReference: "Kamasutra 1.3.16" },
  { id: 3, sanskrit: "नृत्यम्", name: "Nṛtya (Expressive Movement & Mudra)", domain: "Social Diplomacy & Movement", lifeSkillApplication: "Kinaesthetic storytelling, balance, and ritual gesture communication", classicalReference: "Natyashastra / Kamasutra" },
  { id: 4, sanskrit: "आलेख्यम्", name: "Ālekhya (Painting & Pigment Science)", domain: "Architecture, Craft & Design", lifeSkillApplication: "Mineral pigment compounding and visual pedagogy", classicalReference: "Vishnudharmottara Purana" },
  { id: 5, sanskrit: "विशेषकच्छेद्यम्", name: "Viśeṣakacchedya (Botanical Leaf & Tilaka Design)", domain: "Architecture, Craft & Design", lifeSkillApplication: "Precision botanical carving and seasonal cooling forehead pastes", classicalReference: "Kamasutra 1.3.16" },
  { id: 6, sanskrit: "तण्डुलकुसुमबलिविकाराः", name: "Taṇḍula-kusuma-bali (Rangoli & Sacred Floor Geometry)", domain: "Architecture, Craft & Design", lifeSkillApplication: "Symmetrical rice-flour kolam drawings feeding insects & anchoring geometry", classicalReference: "Kamasutra 1.3.16" },
  { id: 7, sanskrit: "पुष्पास्तरणम्", name: "Puṣpāstaraṇa (Floral Arrangement & Fragrance Mapping)", domain: "Health, Botanical & Culinary", lifeSkillApplication: "Therapeutic flower placement for micro-climate & mood regulation", classicalReference: "Kamasutra 1.3.16" },
  { id: 8, sanskrit: "दशनवसनाङ्गरागः", name: "Daśana-vasanāṅgarāga (Natural Dental & Textile Cosmetics)", domain: "Health, Botanical & Culinary", lifeSkillApplication: "Herbal oral hygiene, natural fabric dyes, and skin formulations", classicalReference: "Charaka / Kamasutra" },
  { id: 9, sanskrit: "मणिभूमिकाकर्म", name: "Maṇibhūmikā-karma (Mosaic & Gem Flooring)", domain: "Architecture, Craft & Design", lifeSkillApplication: "Thermal-cooling stone inlay architecture in residential courts", classicalReference: "Mayamata / Kamasutra" },
  { id: 10, sanskrit: "शयनरचनम्", name: "Śayana-racana (Ergonomic Rest & Bedding Design)", domain: "Health, Botanical & Culinary", lifeSkillApplication: "Seasonal mattress materials supporting spine health (Merudanda)", classicalReference: "Kamasutra 1.3.16" },
  { id: 11, sanskrit: "उदकवाद्यम्", name: "Udaka-vādya (Jaltarang Water Acoustics)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Tuning water volumes in porcelain bowls for microtonal Shruti acoustics", classicalReference: "Sangita Ratnakara" },
  { id: 12, sanskrit: "उदकाघातः", name: "Udakāghāta (Hydraulic Engineering & Water Jets)", domain: "Material & Engineering STEM", lifeSkillApplication: "Pressurized water flow mechanics, fountains, and cooling channels", classicalReference: "Samarangana Sutradhara" },
  { id: 13, sanskrit: "चित्राश्च योगाः", name: "Citrāśca Yogāḥ (Applied Botanical & Chemical Formulas)", domain: "Material & Engineering STEM", lifeSkillApplication: "Rapid-effect herbal antidotes, inks, and reagent combinations", classicalReference: "Kamasutra 1.3.16" },
  { id: 14, sanskrit: "माल्यग्रथनविकल्पाः", name: "Mālya-grathana-vikalpa (Structural Garland Weaving)", domain: "Architecture, Craft & Design", lifeSkillApplication: "Knotting strength and geometric floral architectures for community festivals", classicalReference: "Kamasutra 1.3.16" },
  { id: 15, sanskrit: "शेखरकापीडयोजनम्", name: "Śekharakāpīḍa-yojana (Ceremonial Crest Crafting)", domain: "Architecture, Craft & Design", lifeSkillApplication: "Woven natural fiber crowns denoting civic roles and seasonal rites", classicalReference: "Kamasutra 1.3.16" },
  { id: 16, sanskrit: "नेपथ्यप्रयोगाः", name: "Nepathya-prayoga (Regional Dress & Textile Styling)", domain: "Social Diplomacy & Movement", lifeSkillApplication: "Climate-adaptive unstitched draping and regional cultural literacy", classicalReference: "Natyashastra / Kamasutra" },
  { id: 17, sanskrit: "कर्णपत्राभङ्गाः", name: "Karṇapatrābhaṅga (Acupressure Ear & Ivory Crafts)", domain: "Architecture, Craft & Design", lifeSkillApplication: "Fine micro-carving and auricular wellness ornamentation", classicalReference: "Kamasutra 1.3.16" },
  { id: 18, sanskrit: "गन्धयुक्तिः", name: "Gandhayukti (Perfumery & Essential Oil Distillation)", domain: "Health, Botanical & Culinary", lifeSkillApplication: "Steam distillation, fixatives, and aromatic compound blending", classicalReference: "Brihat Samhita Ch. 77" },
  { id: 19, sanskrit: "भूषणयोजनम्", name: "Bhūṣaṇa-yojana (Proportional Metallurgy Ornamentation)", domain: "Architecture, Craft & Design", lifeSkillApplication: "Pairing precious metals and gems to physiological marma points", classicalReference: "Ratna Shastra" },
  { id: 20, sanskrit: "ऐन्द्रजालम्", name: "Aindrajāla (Optical Illusions & Sleight-of-Hand Physics)", domain: "Civic Strategy & Logic", lifeSkillApplication: "Critical discernment against deception & kinetic stage demonstrations", classicalReference: "Arthashastra / Kamasutra" },
  { id: 21, sanskrit: "कौचुमारश्च योगाः", name: "Kaucumāra Yogāḥ (Rejuvenation & Rasayana Tonics)", domain: "Health, Botanical & Culinary", lifeSkillApplication: "Vitality-preserving botanical compounds and geriatric care", classicalReference: "Kamasutra 1.3.16" },
  { id: 22, sanskrit: "हस्तलाघवम्", name: "Hastalāghava (Manual Dexterity & Surgical Precision)", domain: "Material & Engineering STEM", lifeSkillApplication: "Fine-motor control vital for surgery, micro-carving, and spinning", classicalReference: "Sushruta Samhita / Kamasutra" },
  { id: 23, sanskrit: "विचित्रशाकयूषभक्ष्यविकारक्रिया", name: "Śāka-yūṣa-bhakṣya (Culinary Science & Therapeutic Nutrition)", domain: "Health, Botanical & Culinary", lifeSkillApplication: "Balancing 6 Rasas (tastes), fermentation, and medicinal soups", classicalReference: "Pakadarpanam / Kamasutra" },
  { id: 24, sanskrit: "पानकरसरागासवयोजनम्", name: "Pānaka-āsava-yojana (Natural Probiotics & Beverages)", domain: "Health, Botanical & Culinary", lifeSkillApplication: "Controlled herbal fermentation (Asava/Arishta) and electrolyte drinks", classicalReference: "Charaka / Kamasutra" },
  { id: 25, sanskrit: "सूचीवानकर्माणि", name: "Sūcīvāna-karmāṇi (Tailoring, Loom Mechanics & Embroidery)", domain: "Architecture, Craft & Design", lifeSkillApplication: "Garment repair, fine darning, and structural fabric weaving", classicalReference: "Kamasutra 1.3.16" },
  { id: 26, sanskrit: "सूत्रक्रीडा", name: "Sūtra-krīḍā (Knot Mathematics & Geometric Threading)", domain: "Civic Strategy & Logic", lifeSkillApplication: "Spatial reasoning via topological thread puzzles and marionettes", classicalReference: "Kamasutra 1.3.16" },
  { id: 27, sanskrit: "वीणाडमरुकवाद्यानि", name: "Vīṇā-ḍamaruka-vādya (Acoustic String & Membrane Physics)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Harmonic resonance tuning across frets and leather membranes", classicalReference: "Sangita Makaranda" },
  { id: 28, sanskrit: "प्रहेलिका", name: "Prahelikā (Riddles, Word Puzzles & Lateral Logic)", domain: "Civic Strategy & Logic", lifeSkillApplication: "Mental agility, ambiguous double-entendre parsing, and cognitive sparring", classicalReference: "Kavyadarsha / Kamasutra" },
  { id: 29, sanskrit: "प्रतिमाल्या", name: "Pratimālā (Antyakshari & Rapid Verse Recall)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Instant retrieval from thousands of memorized verses on terminal syllable cues", classicalReference: "Kamasutra 1.3.16" },
  { id: 30, sanskrit: "दुर्वाचकयोगाः", name: "Durvācaka-yogāḥ (Tongue-Twister & Articulation Drills)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Strengthening tongue-palate precision for zero-error Shiksha chanting", classicalReference: "Kamasutra 1.3.16" },
  { id: 31, sanskrit: "पुस्तकवाचनम्", name: "Pustaka-vācana (Expressive Manuscript Reading)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Decoding unspaced palm-leaf scripts aloud with proper prosody & mood", classicalReference: "Kamasutra 1.3.16" },
  { id: 32, sanskrit: "नाटकाख्यायिकादर्शनम्", name: "Nāṭakākhyāyikā (Dramaturgy & Case-Study Synthesis)", domain: "Social Diplomacy & Movement", lifeSkillApplication: "Public communication of complex ethical dilemmas via narrative theater", classicalReference: "Natyashastra" },
  { id: 33, sanskrit: "काव्यसमस्यापूरणम्", name: "Kāvya-samasyā-pūraṇa (Extempore Metrical Problem-Solving)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Completing broken poetic fragments instantaneously in strict meter (Avadhana core)", classicalReference: "Bhojaprabandha / Kamasutra" },
  { id: 34, sanskrit: "पट्टिकावेत्रवानविकल्पाः", name: "Paṭṭikā-vetravāna (Cane, Bamboo & Basketry Engineering)", domain: "Architecture, Craft & Design", lifeSkillApplication: "Constructing lightweight grain silos, bridges, and woven furnishings", classicalReference: "Kamasutra 1.3.16" },
  { id: 35, sanskrit: "तक्षकर्माणि", name: "Takṣa-karmāṇi (Lathe Woodwork & Bone/Wood Turning)", domain: "Material & Engineering STEM", lifeSkillApplication: "Precision joinery without nails for ships, carts, and temples", classicalReference: "Brihat Samhita" },
  { id: 36, sanskrit: "तक्षणम्", name: "Takṣaṇa (Carpentry & Timber Framing)", domain: "Material & Engineering STEM", lifeSkillApplication: "Load-bearing wood selection, seasoning, and earthquake-resilient joints", classicalReference: "Manasara / Kamasutra" },
  { id: 37, sanskrit: "वास्तुविद्या", name: "Vāstuvidyā (Architecture, Urban Hydrology & Orientation)", domain: "Material & Engineering STEM", lifeSkillApplication: "Passive solar cooling, cross-ventilation, and rain-harvesting settlements", classicalReference: "Samarangana Sutradhara" },
  { id: 38, sanskrit: "रूप्यरत्नपरीक्षा", name: "Rūpya-ratna-parīkṣā (Assaying Coins, Gold & Gemology)", domain: "Material & Engineering STEM", lifeSkillApplication: "Specific-gravity & touchstone purity testing for fraud-free guild trade", classicalReference: "Arthashastra 2.13" },
  { id: 39, sanskrit: "धातुवादः", name: "Dhātuvāda (Metallurgy, Smelting & Alloy Chemistry)", domain: "Material & Engineering STEM", lifeSkillApplication: "Producing brass, bronze idols (Madhuchishta Vidhana), and rustless steel", classicalReference: "Rasaratnakara / Shukraniti" },
  { id: 40, sanskrit: "मणिरागाकरज्ञानम्", name: "Maṇirāgākara-jñāna (Mineralogy & Ore Prospecting)", domain: "Material & Engineering STEM", lifeSkillApplication: "Identifying subterranean ore veins via soil flora and crystal coloration", classicalReference: "Arthashastra 2.12" },
  { id: 41, sanskrit: "वृक्षायुर्वेदयोगाः", name: "Vṛkṣāyurveda (Botany, Grafting & Crop Ecology)", domain: "Health, Botanical & Culinary", lifeSkillApplication: "Seed treatment (Kunapajala), pest-repellent companion planting & forestry", classicalReference: "Surapala Vrikshayurveda" },
  { id: 42, sanskrit: "मेषकुक्कुटलावकयुद्धविधिः", name: "Prāṇi-vyavahāra (Animal Husbandry & Behavioral Training)", domain: "Health, Botanical & Culinary", lifeSkillApplication: "Ethological reading of livestock vitality, defense instincts, and breeding", classicalReference: "Kamasutra 1.3.16" },
  { id: 43, sanskrit: "शुकसारिकाप्रलापनम्", name: "Śuka-sārikā-pralāpana (Acoustic Memory Conditioning)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Training avian vocal mimicry via repetitive syllable reinforcement", classicalReference: "Kamasutra 1.3.16" },
  { id: 44, sanskrit: "उत्सादनसंवाहने", name: "Utsādana-saṁvāhana (Marma Massage & Hair/Scalp Care)", domain: "Health, Botanical & Culinary", lifeSkillApplication: "Musculoskeletal recovery, lymphatic drainage, and herbal paste therapy", classicalReference: "Sushruta / Kamasutra" },
  { id: 45, sanskrit: "अक्षरमुष्टिकाकथनम्", name: "Akṣaramuṣṭikā-kathana (Sign Language & Encrypted Codes)", domain: "Civic Strategy & Logic", lifeSkillApplication: "Visual finger-signalling and ciphered public-hall messaging", classicalReference: "Kamasutra 1.3.16" },
  { id: 46, sanskrit: "म्लेच्छितविकल्पाः", name: "Mlecchita-vikalpa (Cryptography & Substitution Ciphers)", domain: "Civic Strategy & Logic", lifeSkillApplication: "Securing guild contracts and state diplomatic dispatches (Muladeviya/Gudha)", classicalReference: "Kamasutra 1.3.16 / Arthashastra" },
  { id: 47, sanskrit: "देशभाषाविज्ञानम्", name: "Deśabhāṣā-vijñāna (Multi-Dialect & Regional Linguistics)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Speaking Prakrit, Pali, Tamil, and Sanskrit variants across trade routes", classicalReference: "Kamasutra 1.3.16" },
  { id: 48, sanskrit: "पुष्पशकटिका", name: "Puṣpaśakaṭikā (Kinetic Mechanisms & Toy Automata)", domain: "Material & Engineering STEM", lifeSkillApplication: "Spring, wind, and gear miniature carts teaching mechanical physics to youth", classicalReference: "Samarangana Sutradhara" },
  { id: 49, sanskrit: "निमित्तज्ञानम्", name: "Nimitta-jñāna (Pattern Diagnostics & Meteorology)", domain: "Civic Strategy & Logic", lifeSkillApplication: "Predicting monsoons, earthquakes, and animal distress via environmental cues", classicalReference: "Brihat Samhita" },
  { id: 50, sanskrit: "यन्त्रमातृका", name: "Yantramātṛkā (Mechanical Engineering & Water/Wind Machines)", domain: "Material & Engineering STEM", lifeSkillApplication: "Designing pulleys, water-lifting wheels (Araghatta), and lifting cranes", classicalReference: "Bhoja Yantra Chapters" },
  { id: 51, sanskrit: "धारणमातृका", name: "Dhāraṇamātṛkā (Neuro-Cognitive Memory Architecture)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Structured memory palaces & index hooks supporting Shatavadhana recall", classicalReference: "Kamasutra / Kadambari" },
  { id: 52, sanskrit: "सम्पाठ्यम्", name: "Sampāṭhya (Collaborative Choral Sight-Recitation)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Real-time unison chanting and sight-reading synchronization in assemblies", classicalReference: "Kamasutra 1.3.16" },
  { id: 53, sanskrit: "मानसीकाव्यक्रिया", name: "Mānasī Kāvyakriyā (Mental Composition Without Writing)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Composing metered Sanskrit treatises purely in working memory before dictation", classicalReference: "Kamasutra 1.3.16" },
  { id: 54, sanskrit: "अभिधानकोशः", name: "Abhidhānakośa (Memorized Lexicon & Thesaurus)", domain: "Acoustic & Literary Memory", lifeSkillApplication: "Internalizing Amarakosha synonym networks for precision communication", classicalReference: "Amarakosha Tradition" },
  { id: 55, sanskrit: "छन्दोज्ञानम्", name: "Chandojñāna (Prosody & Mathematical Combinatorics)", domain: "Civic Strategy & Logic", lifeSkillApplication: "Auditing rhythmic validity & computing permutations via Pingala binary tables", classicalReference: "Pingala Chhandashastra" },
  { id: 56, sanskrit: "क्रियाकल्पः", name: "Kriyākalpa (Rhetoric, Poetics & Persuasive Framing)", domain: "Social Diplomacy & Movement", lifeSkillApplication: "Using Alankara and Dhvani thoughtfully in public assembly advocacy", classicalReference: "Kavyalankara" },
  { id: 57, sanskrit: "छलितकयोगाः", name: "Chalitaka-yogāḥ (Counter-Disguise & Security Vetting)", domain: "Civic Strategy & Logic", lifeSkillApplication: "Detecting impersonation and social engineering in diplomatic corridors", classicalReference: "Arthashastra" },
  { id: 58, sanskrit: "वस्त्रगोपनानि", name: "Vastragopana (Adaptive Textile & Weather Proofing)", domain: "Architecture, Craft & Design", lifeSkillApplication: "Tactical concealment, waterproofing, and seamless fabric reinforcement", classicalReference: "Kamasutra 1.3.16" },
  { id: 59, sanskrit: "द्यूतविशेषाः", name: "Dyūta-viśeṣāḥ (Probability, Dice & Risk Modeling)", domain: "Civic Strategy & Logic", lifeSkillApplication: "Understanding statistical odds and strategic trade-offs without reckless ruin", classicalReference: "Rigveda Aksha Sukta" },
  { id: 60, sanskrit: "आकर्षक्रीडा", name: "Ākarṣa-krīḍā (Board Strategy — Chaturanga & Pachisi)", domain: "Civic Strategy & Logic", lifeSkillApplication: "Simulating multi-front diplomacy, supply chains, and contingency planning", classicalReference: "Ashtapada / Kamasutra" },
  { id: 61, sanskrit: "बालक्रीडनकानि", name: "Bāla-krīḍanakāni (Educational Toys & Early Learning Pedagogy)", domain: "Social Diplomacy & Movement", lifeSkillApplication: "Designing tactile cognitive toys that build spatial & moral instincts in children", classicalReference: "Kamasutra 1.3.16" },
  { id: 62, sanskrit: "वैनयिकीनां विद्यानां ज्ञानम्", name: "Vainayikī Vidyā (Civic Etiquette, Diplomacy & Protocol)", domain: "Social Diplomacy & Movement", lifeSkillApplication: "Respectful de-escalation, assembly protocol, and hospitality toward elders & guests", classicalReference: "Shukraniti / Kamasutra" },
  { id: 63, sanskrit: "वैजयिकीनां विद्यानां ज्ञानम्", name: "Vaijayikī Vidyā (Strategic Endurance & Defense Readiness)", domain: "Social Diplomacy & Movement", lifeSkillApplication: "Leadership under crisis, logistics, and ethical conflict victory", classicalReference: "Arthashastra / Shukraniti" },
  { id: 64, sanskrit: "व्यायामिकीनां विद्यानां ज्ञानम्", name: "Vyāyāmikī Vidyā (Kalaripayattu, Mallayuddha & Soma Conditioning)", domain: "Social Diplomacy & Movement", lifeSkillApplication: "Breath-synchronized martial agility, spine mobility, and lifelong physical stamina", classicalReference: "Malla Purana / Kamasutra" }
];

export const SOCIETY_WORKFLOW_STAGES: WorkflowStage[] = [
  {
    stageNumber: "01",
    name: "Upanayana & Neural Plasticity Immersion",
    sanskrit: "उपनयनं तथा ब्रह्मचर्य-संस्कारः",
    ashramaPhase: "Brahmacharya (Ages 7–16)",
    objective: "Establish baseline phonetic cleanliness, circadian discipline (Brahma Muhurta), and oral rhythm before written abstraction.",
    cognitiveTools: ["Shiksha phonetics", "Samhita & Pada chunking", "Pranayama breath-anchoring"],
    verificationGate: "Unassisted zero-slip chanting of initial Mandala/Kanda with accurate Svara pitch",
    societalOutput: "High working-memory baseline & attentive restraint"
  },
  {
    stageNumber: "02",
    name: "Vikriti Encoding & Svadhyaya Matrix",
    sanskrit: "विकृतिपाठः एवं नित्य-स्वाध्यायः",
    ashramaPhase: "Advanced Brahmacharya (Ages 16–22)",
    objective: "Embed tamper-proof mnemonic verification and encode sciences (astronomy, grammar, medicine) into compact verses.",
    cognitiveTools: ["Ashta Vikriti permutations", "Katapayadi / Bhutasamkhya ciphers", "Paninian Sutras"],
    verificationGate: "Passes random-index Ghana-Patha cross-examination by Sabhā Acharyas",
    societalOutput: "Human walking repository capable of regenerating texts after disaster"
  },
  {
    stageNumber: "03",
    name: "Shastrartha Dialectics & Kala Specialization",
    sanskrit: "शास्त्रार्थः तथा चतुःषष्टि-कला-शिक्षणम्",
    ashramaPhase: "Late Brahmacharya / Apprentice (Ages 20–25)",
    objective: "Stress-test memory under live adversarial debate (Nyaya Pancavayava) while mastering applied vocational Kalas inside Shreni workshops.",
    cognitiveTools: ["Nyaya Tarka", "Ashtavadhana multi-focus", "Shreni metallurgy/Vastu apprenticeship"],
    verificationGate: "Public Shastrartha defense + Guild artisan proof-piece inspection",
    societalOutput: "Intellectually fearless, economically self-reliant citizen"
  },
  {
    stageNumber: "04",
    name: "Samavartana Oath & Grihastha Execution",
    sanskrit: "समावर्तनं गृहस्थाश्रम-प्रवेशः",
    ashramaPhase: "Grihastha Householder (Ages 25–50)",
    objective: "Apply remembered Dharma and technical Kalas in guild commerce, civic assemblies (Sabha/Samiti), and daily Pancha Mahayajna stewardship.",
    cognitiveTools: ["Taittiriya 1.11 Civic Code", "Pancha Mahayajna checklist", "Shreni credit & contracts"],
    verificationGate: "Sustains household, funds community Gurukula, upholds Atithi Devo Bhava",
    societalOutput: "Regenerative neighborhood economy without alienated underclasses"
  },
  {
    stageNumber: "05",
    name: "Vanaprastha Institutional Memory Return",
    sanskrit: "वानप्रस्थ-परामर्शः लोकसंग्रहः",
    ashramaPhase: "Vanaprastha Elder Advisor (Ages 50+)",
    objective: "Step away from private wealth accumulation to serve as unpaid Sabhā judge, village historian, and youth mentor.",
    cognitiveTools: ["Mimamsa conflict mediation", "Itihasa-Purana storytelling", "Merudanda yoga preservation"],
    verificationGate: "Voluntary detachment from material office; trusted arbiter status",
    societalOutput: "Continuity of civilizational consciousness across generations"
  }
];

export const SAMAVARTANA_STANDARDS: SamavartanaStandard[] = [
  {
    code: "TUSV-1.11.1",
    sanskrit: "सत्यं वद । धर्मं चर । स्वाध्यायान्मा प्रमदः ।",
    iast: "satyaṁ vada | dharmaṁ cara | svādhyāyān mā pramadaḥ |",
    translation: "Speak the truth. Practice righteous civic duty. Never neglect daily self-study and recitation.",
    civicPrinciple: "Truthfulness, lawful conduct, and lifelong maintenance of societal memory",
    sourceRef: "Taittiriya Upanishad · Shiksha Valli · Anuvaka 11"
  },
  {
    code: "TUSV-1.11.2",
    sanskrit: "मातृदेवो भव । पितृदेवो भव । आचार्यदेवो भव । अतिथिदेवो भव ।",
    iast: "mātṛdevo bhava | pitṛdevo bhava | ācāryadevo bhava | atithidevo bhava |",
    translation: "Revere your mother, father, teacher, and the unannounced guest as living divinity.",
    civicPrinciple: "Intergenerational care and decentralized traveler hospitality network",
    sourceRef: "Taittiriya Upanishad · Shiksha Valli · Anuvaka 11"
  },
  {
    code: "TUSV-1.11.3",
    sanskrit: "यान्यनवद्यानि कर्माणि तानि सेवितव्यानि । नो इतराणि ।",
    iast: "yāny anavadyāni karmāṇi tāni sevitavyāni | no itarāṇi |",
    translation: "Only those actions that are blameless before conscience and community are to be adopted — not others.",
    civicPrinciple: "Ethical discernment over blind conformity (even when imitating elders)",
    sourceRef: "Taittiriya Upanishad · Shiksha Valli · Anuvaka 11"
  },
  {
    code: "TUSV-1.11.4",
    sanskrit: "श्रद्धया देयम् । अश्रद्धयाऽदेयम् । श्रिया देयम् । ह्रिया देयम् । भिया देयम् । संविदा देयम् ।",
    iast: "śraddhayā deyam | aśraddhayā'deyam | śriyā deyam | hriyā deyam | bhiyā deyam | saṁvidā deyam |",
    translation: "Give with faith and goodwill; give in abundance, with humility, awe, and mutual understanding.",
    civicPrinciple: "Dignity-preserving social philanthropy and mutual aid norms",
    sourceRef: "Taittiriya Upanishad · Shiksha Valli · Anuvaka 11"
  }
];

export const PUBLIC_REPOSITORIES: PublicRepositoryRecord[] = [
  {
    id: "vedic-heritage-portal",
    institution: "IGNCA · Ministry of Culture, Govt. of India",
    archiveName: "Vedic Heritage Portal",
    url: "https://vedicheritage.gov.in",
    location: "New Delhi, India",
    collectionFocus: "Over 500+ hours of authentic Samhita, Pada, Krama, Jata & Ghana Patha recordings across living Vedic Shakhas, plus Yajna vessel schematics.",
    standardsHosted: ["Ashta Vikriti Audio Corpus", "UNESCO Oral Heritage Records", "Four Veda Recensions"]
  },
  {
    id: "iks-division",
    institution: "Ministry of Education · AICTE India",
    archiveName: "Indian Knowledge Systems (IKS) Division",
    url: "https://iksindia.org",
    location: "New Delhi, India",
    collectionFocus: "Peer-reviewed NEP-aligned textbooks, 64 Kalas & 14 Vidyasthana curricula, IKS Internships, and Cognitive Memory research grants.",
    standardsHosted: ["Chaturdasha Vidyasthana Standards", "University IKS Syllabi", "Vedic Tech Monographs"]
  },
  {
    id: "bori-pune",
    institution: "Bhandarkar Oriental Research Institute",
    archiveName: "BORI Digital Manuscripts & BharatVidya",
    url: "https://www.bori.ac.in",
    location: "Pune, Maharashtra",
    collectionFocus: "Critical Edition of the Mahabharata, 30,000+ birch-bark and palm-leaf manuscripts (UNESCO MOWCAP 2026), and 14-Vidya lecture series.",
    standardsHosted: ["Critical Apparatus Protocols", "Sharada & Grantha Scripts", "Dharmashastra Archives"]
  },
  {
    id: "ignca-kalakosha",
    institution: "Indira Gandhi National Centre for the Arts",
    archiveName: "Kalātattvakośa & NMM Digitization",
    url: "https://ignca.gov.in",
    location: "New Delhi, India",
    collectionFocus: "Multi-volume lexicon of fundamental Indic terms (Rta, Kala, Prana, Smriti, Akshara) & National Mission for Manuscripts / Gyan Bharatam.",
    standardsHosted: ["Kalatattvakosa Lexicon", "Abhilekh Patala", "Manuscript Descriptive Catalogues"]
  },
  {
    id: "csu-portal",
    institution: "Central Sanskrit University (Act No. 5 of 2020)",
    archiveName: "Sanskrit Computational & Sahitya Portal",
    url: "https://www.sanskrit.nic.in",
    location: "12 Campuses across India",
    collectionFocus: "Digital Paninian Ashtadhyayi tools, Shabdakosha, Shabda-Dhatu analysers, and traditional Shastrartha pedagogy preservation.",
    standardsHosted: ["Ashtadhyayi Sandhi Tools", "Traditional Pathashala Standards", "E-Books"]
  },
  {
    id: "gretil-archive",
    institution: "University of Göttingen & International Consortium",
    archiveName: "GRETIL (Göttingen Register of Electronic Texts in Indian Languages)",
    url: "https://gretil.sub.uni-goettingen.de",
    location: "Göttingen, Germany",
    collectionFocus: "Machine-readable IAST/Devanagari critical editions of Vedas, Brahmanas, Upanishads, Puranas, Kamasutra, Arthashastra & Pingala.",
    standardsHosted: ["IAST Open Corpus", "TEI-XML Manuscript Encodings", "Searchable Concordances"]
  }
];

export const MNEMONIC_PRESETS: MnemonicPreset[] = [
  {
    id: "gayatri",
    title: "Gayatri Mantra (Rigveda 3.62.10)",
    source: "Rigveda Mandala 3 · Vishvamitra Rishi",
    padas: ["तत्", "सवितुः", "वरेण्यम्", "भर्गः", "देवस्य", "धीमहि"],
    iastPadas: ["tat", "savituḥ", "vareṇyam", "bhargaḥ", "devasya", "dhīmahi"],
    translation: "We meditate upon the supreme radiant effulgence of Savitur (the Divine Illuminator)."
  },
  {
    id: "satyam",
    title: "Shiksha Valli Civic Maxim (Taittiriya 1.11)",
    source: "Taittiriya Upanishad · Convocation Code",
    padas: ["सत्यम्", "वद", "धर्मम्", "चर", "स्वाध्यायात्", "मा", "प्रमदः"],
    iastPadas: ["satyam", "vada", "dharmam", "cara", "svādhyāyāt", "mā", "pramadaḥ"],
    translation: "Speak truth, uphold civic duty, and never drift from daily self-study."
  },
  {
    id: "sangacchadhvam",
    title: "Samjnana Civic Assembly Hymn (Rigveda 10.191.2)",
    source: "Rigveda Mandala 10 · Collective Unity",
    padas: ["सङ्गच्छध्वम्", "संवदध्वम्", "सम्", "वः", "मनांसि", "जानताम्"],
    iastPadas: ["saṅgacchadhvam", "saṁvadadhvam", "sam", "vaḥ", "manāṁsi", "jānatām"],
    translation: "Walk together, speak in harmony, and let your collective consciousness unite in understanding."
  }
];

export const BHUTASAMKHYA_DIGITS: Record<string, { word: string; meaning: string; alt: string[] }> = {
  "0": { word: "शून्य / आकाश", meaning: "Void / Infinite Space (Akasha)", alt: ["ख", "गगन", "अम्बर", "विष्णुपाद"] },
  "1": { word: "चन्द्र / भूमि", meaning: "Moon / Earth (Singular Cosmic Anchor)", alt: ["सोम", "धरा", "आदि", "इन्दु"] },
  "2": { word: "नेत्र / अश्विनौ", meaning: "Twin Eyes / Ashwini Kumaras / Wings", alt: ["बाहु", "युग", "पक्ष", "कर्ण"] },
  "3": { word: "अग्नि / गुण", meaning: "Three Sacred Fires / Tri-Guna / Three Worlds", alt: ["लोक", "काल", "राम", "त्रि"] },
  "4": { word: "वेद / समुद्र", meaning: "Four Vedas / Four Oceans / Four Purusharthas", alt: ["युग", "वर्ण", "आश्रम", "दिशा"] },
  "5": { word: "भूत / इन्द्रिय", meaning: "Pancha Mahabhuta / Five Senses / Pandavas", alt: ["बाण", "प्राण", "तत्त्व", "शर"] },
  "6": { word: "रस / ऋतु", meaning: "Six Flavors / Six Seasons / Six Vedangas", alt: ["तर्क", "दर्शन", "रिपु", "षण्मुख"] },
  "7": { word: "ऋषि / स्वर", meaning: "Saptarishi (7 Sages) / 7 Musical Swaras", alt: ["अश्व", "समुद्र", "धातु", "लोक"] },
  "8": { word: "वसु / दिग्गज", meaning: "Ashta Vasus / 8 Cardinal Elephants / Sidhis", alt: ["मंगल", "नाग", "सिद्धि", "प्रकृति"] },
  "9": { word: "ग्रह / नन्द", meaning: "Navagraha / Nine Rasas / Nine Treasures", alt: ["रन्ध्र", "अङ्क", "निधि", "दुर्गा"] }
};

export const KATAPAYADI_DEVANAGARI_MAP: Record<string, number> = {
  // Ka-varga (1-9, 0)
  "क": 1, "ख": 2, "ग": 3, "घ": 4, "ङ": 5, "च": 6, "छ": 7, "ज": 8, "झ": 9, "ञ": 0,
  // Ta-varga (1-9, 0)
  "ट": 1, "ठ": 2, "ड": 3, "ढ": 4, "ण": 5, "त": 6, "थ": 7, "द": 8, "ध": 9, "न": 0,
  // Pa-varga (1-5)
  "प": 1, "फ": 2, "ब": 3, "भ": 4, "म": 5,
  // Ya-varga (1-8)
  "य": 1, "र": 2, "ल": 3, "व": 4, "श": 5, "ष": 6, "स": 7, "ह": 8
};

export const KATAPAYADI_EXAMPLES = [
  {
    name: "Gopī Bhāgya Madhuvrāta (Circumference π / 10 in Madhava Tradition)",
    sanskrit: "गोपीभाग्यमधुव्रात",
    breakdown: "ग(3) प(1) भ(4) य(1) म(5) ध(9) व(2? wait व=4, त=6, द=8, ध=9) -> गोपीभाग्यमधुव्रातश्रृंगिशोदधिसन्धिग",
    explanation: "Right-to-left ('Ankanam Vamato Gatih') gives 3.141592653589793... encoding Pi to 31 digits inside a devotional Krishna verse!"
  },
  {
    name: "Rāma (राम)",
    sanskrit: "राम",
    breakdown: "र = 2, म = 5 -> read right-to-left = 52",
    explanation: "Simple 2-syllable root encoding numeric coordinates inside liturgical names."
  },
  {
    name: "Bhadra-ambudhi (भद्राम्बुधि)",
    sanskrit: "भद्राम्बुधि",
    breakdown: "भ = 4, र = 2, ब = 3, ध = 9 -> read right-to-left = 9324",
    explanation: "Used by Madhava of Sangamagrama to memorize astronomical planetary revolution tables without paper."
  }
];
