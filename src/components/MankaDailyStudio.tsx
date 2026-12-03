import React, { useState, useRef, useMemo, useEffect } from "react";
import {
  BookOpen,
  Calendar,
  Check,
  ChevronRight,
  Flame,
  Heart,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Video,
  Volume2,
  VolumeX
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export interface MankaMantra {
  id: string;
  title: string;
  sanskrit: string;
  transliteration: string;
  deity: string;
  meaning: string;
  recommendedTime: string;
  bellFreqHz: number;
}

export interface MoolScriptureEntry {
  id: string;
  series: "Bhagavad Gita" | "Upanishad" | "Ramayan Manka 108";
  title: string;
  reference: string;
  sanskrit: string;
  transliteration: string;
  hindiEssence: string;
  englishCommentary: string;
  dailyContemplation: string;
}

export interface ParvNiyamEntry {
  id: string;
  title: string;
  hindiTitle: string;
  tithi: string;
  deityFocus: string;
  kathaSummary: string;
  spiritualMeaning: string;
  niyamSteps: string[];
  auspiciousMantra: string;
}

export const MANKA_MANTRAS: MankaMantra[] = [
  {
    id: "ram_naam",
    title: "Ram Naam Manka (राम नाम)",
    sanskrit: "श्री राम जय राम जय जय राम",
    transliteration: "Śrī Rāma Jaya Rāma Jaya Jaya Rāma",
    deity: "Sri Rama",
    meaning: "Victory to the radiant Supreme Consciousness that pervades every heart and calms turbulent thoughts.",
    recommendedTime: "Brahma Muhurta or Evening Sandhya",
    bellFreqHz: 432
  },
  {
    id: "panchakshari",
    title: "Shiva Panchakshari (पञ्चाक्षरी)",
    sanskrit: "ॐ नमः शिवाय",
    transliteration: "Oṃ Namaḥ Śivāya",
    deity: "Mahadeva Shiva",
    meaning: "I bow to the five cosmic elements harmonized within pure auspicious stillness.",
    recommendedTime: "Morning / Pradosh Kala",
    bellFreqHz: 528
  },
  {
    id: "dvadashakshari",
    title: "Vasudeva Dvadashakshari",
    sanskrit: "ॐ नमो भगवते वासुदेवाय",
    transliteration: "Oṃ Namo Bhagavate Vāsudevāya",
    deity: "Sri Narayana / Krishna",
    meaning: "Salutations to the indwelling Lord who resides in all beings and sustains the cosmos.",
    recommendedTime: "Ekadashi & Sunrise Meditation",
    bellFreqHz: 639
  },
  {
    id: "gayatri",
    title: "Gayatri Mahamantra (गायत्री)",
    sanskrit: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्",
    transliteration: "Oṃ Bhūr Bhuvaḥ Svaḥ Tat Savitur Vareṇyaṃ Bhargo Devasya Dhīmahi Dhiyo Yo Naḥ Pracodayāt",
    deity: "Savitr (Solar Illumination)",
    meaning: "We meditate upon the supreme effulgence of the Cosmic Creator; may that radiant light awaken our intellect.",
    recommendedTime: "Sunrise, Noon & Sunset Sandhya",
    bellFreqHz: 741
  },
  {
    id: "hanuman_manka",
    title: "Anjaneya Sankat Mochan",
    sanskrit: "ॐ हं हनुमते नमः",
    transliteration: "Oṃ Haṃ Hanumate Namaḥ",
    deity: "Sri Hanuman",
    meaning: "Invoking fearless strength, unwavering devotion, and clarity of service.",
    recommendedTime: "Tuesdays, Saturdays & Dawn",
    bellFreqHz: 396
  }
];

export const MOOL_SCRIPTURES: MoolScriptureEntry[] = [
  {
    id: "isha_1",
    series: "Upanishad",
    title: "Ishopanishad Invocation of Non-Possession",
    reference: "Isha Upanishad · Mantra 1",
    sanskrit: "ईशावास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्।\nतेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम्॥",
    transliteration: "Īśāvāsyam idaṃ sarvaṃ yat kiñca jagatyāṃ jagat | Tena tyaktena bhuñjīthā mā gṛdhaḥ kasya svid dhanam ||",
    hindiEssence: "इस चराचर जगत में जो कुछ भी है, वह सब ईश्वर से व्याप्त है। अतः त्यागभाव से उसका उपभोग करो और किसी के धन का लोभ मत करो।",
    englishCommentary: "All changing phenomena in this universe are pervaded by the Divine Presence. Enjoy life as a sacred stewardship through detachment rather than possessive greed.",
    dailyContemplation: "Practice gratitude before every meal and release anxious attachment to outcomes you do not own."
  },
  {
    id: "mandukya_1",
    series: "Upanishad",
    title: "Mandukya Upanishad: Pranava & Four States of Consciousness",
    reference: "Mandukya Upanishad · Mantras 1–2",
    sanskrit: "ओमित्येतदक्षरमिदं सर्वं तस्योपव्याख्यानं\nभूतं भवद्भविष्यदिति सर्वमोङ्कार एव।\nयच्चान्यत् त्रिकालातीतं तदप्योङ्कार एव॥",
    transliteration: "Om ity etad akṣaram idaṃ sarvaṃ tasyopavyākhyānaṃ bhūtaṃ bhavad bhaviṣyad iti sarvam oṅkāra eva |",
    hindiEssence: "यह 'ॐ' अक्षर ही संपूर्ण जगत है। भूत, वर्तमान और भविष्य—सब कुछ ओंकार ही है, और जो तीनों कालों से परे है वह भी ओंकार ही है।",
    englishCommentary: "Maps the waking (Jagrat), dreaming (Swapna), deep sleep (Sushupti), and silent fourth state (Turiya) unified inside the three matras (A-U-M) and silence of Om.",
    dailyContemplation: "Observe the silent pause at the end of chanting 'Om' as the witness beyond waking and dreaming."
  },
  {
    id: "katha_awake",
    series: "Upanishad",
    title: "Katha Upanishad: The Clarion Call of Awakening",
    reference: "Katha Upanishad · 1.3.14",
    sanskrit: "उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत।\nक्षुरस्य धारा निशिता दुरत्यया दुर्गं पथस्तत्कवयो वदन्ति॥",
    transliteration: "Uttiṣṭhata jāgrata prāpya varān nibodhata | Kṣurasya dhārā niśitā duratyayā durgaṃ pathas tat kavayo vadanti ||",
    hindiEssence: "उठो, जागो और श्रेष्ठ गुरुओं के पास जाकर आत्मज्ञान को प्राप्त करो। मनीषी कहते हैं कि यह आत्म-मार्ग छुरे की तीक्ष्ण धार पर चलने के समान सूक्ष्म है।",
    englishCommentary: "Nachiketa's dialogue with Yama reminds seekers not to settle for fleeting worldly distractions when subtle self-realization is attainable through alert discipline.",
    dailyContemplation: "Replace one passive scrolling habit today with ten minutes of quiet study or focused Japa."
  },
  {
    id: "gita_2_47",
    series: "Bhagavad Gita",
    title: "Nishkama Karma Yoga: Action Without Anxiety",
    reference: "Bhagavad Gita · 2.47",
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥",
    transliteration: "Karmaṇy evādhikāras te mā phaleṣu kadācana | Mā karma-phala-hetur bhūr mā te saṅgo 'stv akarmaṇi ||",
    hindiEssence: "तुम्हारा अधिकार केवल कर्म करने में है, उसके फलों में कभी नहीं। तुम कर्मफल के कारण मत बनो और न ही अकर्मण्यता में तुम्हारी आसक्ति हो।",
    englishCommentary: "Establishes emotional equilibrium in daily duties: invest complete excellence into effort while surrendering obsessive control over results.",
    dailyContemplation: "Before starting work, dedicate the effort cleanly without checking prematurely for validation."
  },
  {
    id: "gita_12_13",
    series: "Bhagavad Gita",
    title: "Adveshta Sarva-Bhutanam: Signs of a True Devotee",
    reference: "Bhagavad Gita · 12.13–14",
    sanskrit: "अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च।\nनिर्ममो निरहङ्कारः समदुःखसुखः क्षमी॥",
    transliteration: "Adveṣṭā sarva-bhūtānāṃ maitraḥ karuṇa eva ca | Nirmamo nirahaṅkāraḥ sama-duḥkha-sukhaḥ kṣamī ||",
    hindiEssence: "जो समस्त प्राणियों के प्रति द्वेष से रहित, सबका मित्र, करुणामय, ममत्व और अहंकार से मुक्त, सुख-दुःख में सम और क्षमाशील है, वह मुझे अत्यंत प्रिय है।",
    englishCommentary: "Defines authentic Bhakti not merely as outer ritualism, but as non-malice, active friendliness, compassion, humility, and forgiveness.",
    dailyContemplation: "Respond to one frustrating person today with steady patience and absence of resentment."
  },
  {
    id: "ramayan_manka_1",
    series: "Ramayan Manka 108",
    title: "Ramayan Manka 108: Invocation & Birth in Ayodhya",
    reference: "Ramayan Manka · Beads 1–12",
    sanskrit: "रघुकुल-तिलक दशरथ-नन्दन, कौशल्या-हृदय आनन्दन।\nविश्वामित्र-यज्ञ रखवारे, ताड़का-सुबाहु संहारे॥",
    transliteration: "Raghukula-tilaka Daśaratha-nandana, Kauśalyā-hṛdaya ānandana |",
    hindiEssence: "संपूर्ण श्रीरामचरितमानस की दिव्य कथा को १०८ मनकों में पिरोकर प्रतिदिन के स्मरण और ध्यान हेतु संकलित पावन पाठ।",
    englishCommentary: "Condenses the entire Valmiki & Tulsidas Ramayana epic—from Balakanda to Pattabhisheka—into 108 meditative couplets suitable for daily Japa.",
    dailyContemplation: "Recite Ramayan Manka beads in sequence to hold Dharma, Maryada, and inner composure throughout the day."
  }
];

export const PARV_NIYAM_LIST: ParvNiyamEntry[] = [
  {
    id: "dev_uthani_ekadashi",
    title: "Dev Uthani / Prabodhini Ekadashi",
    hindiTitle: "देवउठनी (प्रबोधिनी) एकादशी व्रत एवं नियम",
    tithi: "Kartik Shukla Paksha Ekadashi",
    deityFocus: "Sri Hari Vishnu (Awakening from Chaturmas Yog Nidra)",
    kathaSummary: "Marks the sacred conclusion of the four-month Chaturmas period when Bhagavan Vishnu awakens from cosmic Yog Nidra in Kshira Sagara, signaling the auspicious resumption of weddings, Griha Pravesh, and Vedic Sanskaras.",
    spiritualMeaning: "Symbolizes the awakening of dormant sattvic consciousness after a season of disciplined inward restraint (Tapas) during the monsoon months.",
    niyamSteps: [
      "Wake during Brahma Muhurta, take a cleansing bath, and take a calm Sankalpa for Ekadashi Niyam.",
      "Clean the household shrine and prepare an auspicious Rangoli/Alpona courtyard chowk with sugarcane stalks.",
      "Abstain from grains, rice, and heavy tamasic foods (observed as Nirjala or light Phalahar with Tulsi jal).",
      "Recite Vishnu Sahasranama or perform 'Utho Deva Baitho Deva' evening awakening arati with shankha and ghanta.",
      "Perform Parana (breaking the fast) strictly within the Dwadashi Harivasara auspicious window the following morning."
    ],
    auspiciousMantra: "ॐ नमो भगवते वासुदेवाय · उत्तिष्ठोत्तिष्ठ गोविन्द त्यज निद्रां जगत्पते"
  },
  {
    id: "tulsi_vivah",
    title: "Tulsi Vivah Vidhi & Mysticism",
    hindiTitle: "तुलसी विवाह कथा, विधि और आध्यात्मिक रहस्य",
    tithi: "Kartik Shukla Ekadashi to Purnima",
    deityFocus: "Devi Vrinda (Tulsi Maharani) & Shaligram Ji",
    kathaSummary: "Commemorates the sacred devotion of Devi Vrinda and her boon from Sri Narayana that He would eternally honor her in Tulsi form alongside the Shaligram stone.",
    spiritualMeaning: "Celebrates the sacred marriage of living Prakriti (Botanical Purity / Tulsi) with Purusha (Shaligram), reminding devotees that no Naivedya offering to Sri Hari is complete without a Tulsi leaf.",
    niyamSteps: [
      "Place the Tulsi plant in the courtyard mandap decorated with sugarcane, marigold garlands, and red chunari.",
      "Place a consecrated Shaligram stone cleanly beside Devi Tulsi on a wooden chauki covered with yellow cloth.",
      "Apply haldi, kumkum, and chandan tilak to both, light pure cow ghee deepaks, and perform mangalashtak recitation.",
      "Offer panchamrit, seasonal fruits (amla, singhara, ber, sugarcane), and complete seven gentle circumambulations (Parikrama)."
    ],
    auspiciousMantra: "वृन्दा वृन्दावनी विश्वपूजिता विश्वपावनी। पुष्पसारा नन्दनीच तुलसी कृष्ण जीवनी॥"
  },
  {
    id: "ekadashi_nitya_niyam",
    title: "Sarva Ekadashi Fasting & Parana Niyam",
    hindiTitle: "एकादशी व्रत-पारण एवं दशमी-द्वादशी नियम",
    tithi: "11th Lunar Day of Both Shukla & Krishna Pakshas",
    deityFocus: "Sri Narayana · Mind & Digestive Purification",
    kathaSummary: "Observed across 24 Ekadashis annually (26 in Adhika Masa) to reset bodily Agni and align mental focus toward contemplation and charity.",
    spiritualMeaning: "Scientifically aligns with lunar gravitational shifts affecting bodily fluids while cultivating discipline over palate, speech, and restless craving.",
    niyamSteps: [
      "Dashami Evening (Day before): Consume a light early sattvic meal before sunset; avoid rice and heavy legumes.",
      "Ekadashi Day: Observe calm silence, avoid anger or harsh gossip, and dedicate extra time to Japa and Gita reading.",
      "Do not pluck Tulsi leaves on Ekadashi itself (gather fallen leaves or prepare beforehand on Dashami).",
      "Dwadashi Morning: Feed a needy person or offer Anna-Daan before breaking fast calmly during Parana time."
    ],
    auspiciousMantra: "ॐ श्री विष्णवे च विद्महे वासुदेवाय धीमहि। तन्नो विष्णुः प्रचोदयात्॥"
  },
  {
    id: "kartik_deepdan",
    title: "Kartik Snan & Sandhya Deepdan Niyam",
    hindiTitle: "कार्तिक मास स्नान एवं दीपदान नियम",
    tithi: "Kartik Masa (Sharad Purnima to Kartik Purnima)",
    deityFocus: "Damodara (Krishna), Ganga & Agni",
    kathaSummary: "Ancient Puranic observance highlighting early dawn bathing and lighting sesame/ghee lamps along rivers, Tulsi altars, and temples.",
    spiritualMeaning: "Lighting an outer lamp at twilight reminds the practitioner to kindle inner discernment (Viveka Deepa) as winter darkness lengthens.",
    niyamSteps: [
      "Light a small ghee or sesame-oil lamp daily beside the Tulsi plant at dusk.",
      "Recite Damodarashtakam with gentle mindfulness.",
      "Offer water and clean lamps in gratitude to ancestral and river ecosystems."
    ],
    auspiciousMantra: "शुभं करोति कल्याणं आरोग्यं धनसम्पदा। शत्रुबुद्धिविनाशाय दीपज्योतिर्नमोऽस्तुते॥"
  }
];

export default function MankaDailyStudio() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"manka_japa" | "mool_scriptures" | "parv_niyam" | "daily_index">("manka_japa");

  // Japamala counter state
  const [selectedMantraId, setSelectedMantraId] = useState<string>("ram_naam");
  const [beadCount, setBeadCount] = useState<number>(0);
  const [completedMalas, setCompletedMalas] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Mool filter state
  const [seriesFilter, setSeriesFilter] = useState<string>("All");
  const [selectedScriptureId, setSelectedScriptureId] = useState<string>("isha_1");

  // Parv & Niyam state
  const [selectedParvId, setSelectedParvId] = useState<string>("dev_uthani_ekadashi");
  const [checkedNiyams, setCheckedNiyams] = useState<Record<string, boolean>>({});

  // Daily index search
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [completedBeadsMap, setCompletedBeadsMap] = useState<Record<string, boolean>>({});

  const audioCtxRef = useRef<AudioContext | null>(null);

  const selectedMantra = MANKA_MANTRAS.find((m) => m.id === selectedMantraId) || MANKA_MANTRAS[0];
  const selectedScripture = MOOL_SCRIPTURES.find((s) => s.id === selectedScriptureId) || MOOL_SCRIPTURES[0];
  const selectedParv = PARV_NIYAM_LIST.find((p) => p.id === selectedParvId) || PARV_NIYAM_LIST[0];

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch (_) {}
      }
    };
  }, []);

  const playChime = (freq: number, isComplete: boolean) => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const playTone = (f: number, delay: number, duration: number, peakGain: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + delay);
        gain.gain.setValueAtTime(0.001, now + delay);
        gain.gain.exponentialRampToValueAtTime(peakGain, now + delay + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + delay + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + duration + 0.05);
      };

      if (isComplete) {
        playTone(freq, 0, 1.4, 0.14);
        playTone(freq * 1.25, 0.12, 1.6, 0.1);
        playTone(freq * 1.5, 0.24, 1.8, 0.08);
      } else {
        playTone(freq, 0, 0.45, 0.07);
      }
    } catch (_) {}
  };

  const handleAdvanceBead = () => {
    const next = beadCount + 1;
    if (next >= 108) {
      playChime(selectedMantra.bellFreqHz, true);
      setBeadCount(0);
      setCompletedMalas((prev) => prev + 1);
    } else {
      playChime(selectedMantra.bellFreqHz, false);
      setBeadCount(next);
    }
  };

  const handleResetMala = () => {
    setBeadCount(0);
  };

  const toggleNiyamStep = (parvId: string, stepIdx: number) => {
    const key = `${parvId}_${stepIdx}`;
    setCheckedNiyams((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredMoolScriptures = useMemo(() => {
    return seriesFilter === "All"
      ? MOOL_SCRIPTURES
      : MOOL_SCRIPTURES.filter((s) => s.series === seriesFilter);
  }, [seriesFilter]);

  const dailyFeedItems = useMemo(() => {
    const combined = [
      ...MOOL_SCRIPTURES.map((s) => ({
        id: `mool_${s.id}`,
        pillar: `Mool · ${s.series}`,
        title: s.title,
        subtitle: s.reference,
        summary: s.hindiEssence,
        targetTab: "mool_scriptures" as const,
        targetId: s.id
      })),
      ...PARV_NIYAM_LIST.map((p) => ({
        id: `parv_${p.id}`,
        pillar: `Parv & Niyam · ${p.tithi}`,
        title: p.title,
        subtitle: p.hindiTitle,
        summary: p.kathaSummary,
        targetTab: "parv_niyam" as const,
        targetId: p.id
      }))
    ];
    if (!searchQuery.trim()) return combined;
    const q = searchQuery.toLowerCase();
    return combined.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.pillar.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Pre-compute 108 bead ring coordinates around a circle for crisp visual Japamala
  const malaBeadCoords = useMemo(() => {
    const coords: { index: number; cx: number; cy: number; isQuarter: boolean }[] = [];
    const total = 108;
    const radius = 148;
    const center = 175;
    for (let i = 0; i < total; i++) {
      const angle = ((i / total) * 2 * Math.PI) - Math.PI / 2;
      coords.push({
        index: i + 1,
        cx: center + radius * Math.cos(angle),
        cy: center + radius * Math.sin(angle),
        isQuarter: (i + 1) % 27 === 0
      });
    }
    return coords;
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 space-y-8 text-stone-100">
      {/* Editorial Header */}
      <header className="bg-[#181410] border border-stone-800 rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-amber-400/90 font-sans">
            <span>मनका · एक दिन, एक मनका</span>
            <span aria-hidden="true">·</span>
            <span>@manka_daily</span>
            <span aria-hidden="true">·</span>
            <span>Mool Shlokas, Gita & Upanishads</span>
            <span aria-hidden="true">·</span>
            <span>Parv & Niyam</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-serif tracking-tight text-stone-100 text-balance">
            Manka Daily: एक दिन, एक मनका Sanctuary
          </h1>
          <p className="text-sm text-stone-300 font-sans leading-relaxed">
            Daily 108-bead Japamala meditation, authentic Sanskrit Mool recitations from the Bhagavad Gita, Upanishads & Ramayan Manka 108, and structured Hindu Parv & Vrat Niyam guides.
          </p>
        </div>

        <div className="bg-[#120f0c] border border-stone-800 rounded-xl p-4 shrink-0 text-left lg:text-right">
          <div className="text-xs text-stone-400 font-sans">Today's Mala Progress</div>
          <div className="text-2xl font-mono tabular-nums font-bold text-amber-300 mt-0.5">
            {beadCount} / 108
          </div>
          <div className="text-xs text-stone-400 font-sans mt-0.5">
            Completed Malas: <span className="font-mono tabular-nums text-stone-200">{completedMalas}</span>
          </div>
        </div>
      </header>

      {/* Main Segmented Tab Bar */}
      <nav aria-label="Manka Daily sections" className="p-1.5 bg-[#16120f] border border-stone-800 rounded-xl flex flex-wrap gap-1.5">
        {[
          { id: "manka_japa", label: "Ek Din, Ek Manka (108 Japamala)", icon: Sparkles },
          { id: "mool_scriptures", label: "Mool: Gita, Upanishads & Ramayan", icon: BookOpen },
          { id: "parv_niyam", label: "Parv & Niyam (Ekadashi & Tulsi Vivah)", icon: Flame },
          { id: "daily_index", label: "Daily Bead Archive & Search", icon: Video }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 min-w-[180px] px-4 py-2.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                isActive
                  ? "bg-amber-900/90 text-amber-100 border border-amber-500/60 shadow-sm"
                  : "text-stone-400 hover:text-stone-100 hover:bg-stone-900/60 border border-transparent"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* SECTION 1: INTERACTIVE 108-BEAD JAPAMALA ("एक दिन, एक मनका") */}
      {activeTab === "manka_japa" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: 108-Bead Visual Mala Canvas */}
          <div className="lg:col-span-6 bg-[#14110e] border border-stone-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div>
                <h2 className="text-lg font-serif font-semibold text-stone-100">
                  Digital 108-Bead Rudraksha & Tulsi Japamala
                </h2>
                <p className="text-xs text-stone-400 font-sans">
                  Tap the center Sumeru medallion to count one bead cleanly with acoustic chime feedback.
                </p>
              </div>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                aria-label={soundEnabled ? "Mute chime sound" : "Enable chime sound"}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-700 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-amber-400" /> : <VolumeX className="w-3.5 h-3.5 text-stone-500" />}
                <span>{soundEnabled ? "Sound On" : "Muted"}</span>
              </button>
            </div>

            <div className="flex items-center justify-center py-2">
              <div className="relative flex items-center justify-center">
                <svg viewBox="0 0 350 350" className="w-full max-w-[340px] h-auto" role="img" aria-label="108 Bead Japamala circle">
                  {/* Sumeru Crown Bead at top */}
                  <circle cx="175" cy="14" r="7" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1.5" />
                  <circle cx="175" cy="175" r="148" fill="none" stroke="rgba(168, 162, 158, 0.16)" strokeWidth="1" />

                  {malaBeadCoords.map((b) => {
                    const isCounted = b.index <= beadCount;
                    return (
                      <circle
                        key={b.index}
                        cx={b.cx}
                        cy={b.cy}
                        r={b.isQuarter ? 4 : 2.6}
                        fill={isCounted ? "#f59e0b" : b.isQuarter ? "#78350f" : "#44403c"}
                      />
                    );
                  })}
                </svg>

                {/* Central Interactive Count Trigger */}
                <button
                  onClick={handleAdvanceBead}
                  className="absolute w-44 h-44 rounded-full bg-[#1c1611] hover:bg-[#241c15] active:scale-95 border border-amber-700/60 flex flex-col items-center justify-center text-center p-4 transition-all cursor-pointer shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <span className="text-xs font-sans text-amber-400/90">मनका गणना</span>
                  <span className="text-4xl font-mono tabular-nums font-bold text-stone-100 my-1">
                    {beadCount}
                  </span>
                  <span className="text-[11px] font-mono tabular-nums text-stone-400">
                    of 108 beads
                  </span>
                  <span className="text-[11px] font-sans text-amber-300 mt-2">
                    Tap for Next Bead
                  </span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-800">
              <div className="text-xs font-sans text-stone-400">
                Total Malas Completed: <strong className="font-mono tabular-nums text-amber-300">{completedMalas}</strong>
              </div>
              <button
                onClick={handleResetMala}
                className="px-3.5 py-2 rounded-lg text-xs font-medium bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-700 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Current Mala</span>
              </button>
            </div>
          </div>

          {/* Right: Mantra Selector & Meaning */}
          <div className="lg:col-span-6 bg-[#181410] border border-stone-800 rounded-2xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-serif font-bold text-stone-200 mb-2">
                  Select Sacred Manka Mantra
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {MANKA_MANTRAS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        setSelectedMantraId(m.id);
                        setBeadCount(0);
                      }}
                      className={`p-3 rounded-xl text-left text-xs font-sans transition-colors cursor-pointer border ${
                        selectedMantraId === m.id
                          ? "bg-amber-900/50 border-amber-500/80 text-amber-100"
                          : "bg-[#120f0c] border-stone-800 text-stone-300 hover:border-stone-700"
                      }`}
                    >
                      <div className="font-serif font-bold text-stone-100">{m.title}</div>
                      <div className="text-[11px] text-stone-400 mt-0.5">{m.deity}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5 bg-[#120f0c] border border-stone-800 rounded-xl space-y-3">
                <div className="text-xs text-amber-400 font-sans">
                  {selectedMantra.deity} · {selectedMantra.recommendedTime} · {selectedMantra.bellFreqHz} Hz Bell
                </div>
                <p className="text-2xl font-serif font-bold text-amber-100 leading-relaxed">
                  {selectedMantra.sanskrit}
                </p>
                <p className="text-xs font-sans italic text-stone-400">
                  {selectedMantra.transliteration}
                </p>
                <p className="text-xs text-stone-300 font-sans leading-relaxed pt-2 border-t border-stone-800">
                  {selectedMantra.meaning}
                </p>
              </div>
            </div>

            <div className="text-xs text-stone-400 font-sans leading-relaxed border-t border-stone-800 pt-4">
              Tradition Note: Never cross over the central Sumeru crown bead after completing 108 counts; turn the mala back gently if continuing a second round.
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: MOOL — BHAGAVAD GITA, UPANISHADS & RAMAYAN MANKA 108 */}
      {activeTab === "mool_scriptures" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-serif font-bold text-stone-100">
                Mool Path: Original Scriptural Contemplations
              </h2>
              <p className="text-xs text-stone-400 font-sans">
                Authentic verses from the Upanishads, Bhagavad Gita, and Ramayan Manka 108 with Hindi Bhavartha and daily practice takeaways.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-[#16120f] p-1 rounded-xl border border-stone-800">
              {["All", "Upanishad", "Bhagavad Gita", "Ramayan Manka 108"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSeriesFilter(filter)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    seriesFilter === filter
                      ? "bg-amber-800 text-stone-100"
                      : "text-stone-400 hover:text-stone-100"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 space-y-2.5">
              {filteredMoolScriptures.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedScriptureId(item.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                    selectedScriptureId === item.id
                      ? "bg-amber-950/60 border-amber-500/80 text-amber-100"
                      : "bg-[#181410] border-stone-800 text-stone-300 hover:border-stone-700"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[11px] text-amber-400/90 font-sans">
                      {item.series} · {item.reference}
                    </div>
                    <div className="text-sm font-serif font-semibold text-stone-100 mt-0.5 truncate">
                      {item.title}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-500 shrink-0" />
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-[#fcf8f0] border border-[#d8c29d] rounded-2xl p-6 md:p-8 text-stone-900 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="border-b border-stone-300 pb-4">
                  <div className="text-xs font-sans text-amber-900">
                    {selectedScripture.series} · {selectedScripture.reference}
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-stone-950 mt-1">
                    {selectedScripture.title}
                  </h3>
                </div>

                <div className="p-5 bg-[#f4ebd9] border border-[#dec9a4] rounded-xl space-y-3">
                  <p className="text-xl md:text-2xl font-serif font-bold text-stone-900 leading-relaxed whitespace-pre-line text-center">
                    {selectedScripture.sanskrit}
                  </p>
                  <p className="text-xs font-sans italic text-stone-600 text-center">
                    {selectedScripture.transliteration}
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-xs font-sans font-semibold text-amber-900 mb-1">मूल भावार्थ (Hindi Essence)</div>
                    <p className="text-sm font-serif text-stone-800 leading-relaxed">
                      {selectedScripture.hindiEssence}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-stone-200">
                    <div className="text-xs font-sans font-semibold text-stone-700 mb-1">Philosophical Commentary</div>
                    <p className="text-xs text-stone-700 font-sans leading-relaxed">
                      {selectedScripture.englishCommentary}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white border border-[#e3d5bc] rounded-xl space-y-1">
                <div className="text-xs font-semibold text-amber-900 font-sans">एक दिन, एक मनका · Daily Practice</div>
                <p className="text-xs text-stone-700 font-sans leading-relaxed">
                  {selectedScripture.dailyContemplation}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: PARV & NIYAM (DEV UTHANI EKADASHI, TULSI VIVAH & VRAT VIDHI) */}
      {activeTab === "parv_niyam" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4 space-y-2.5">
            <h2 className="text-sm font-serif font-bold text-stone-200 px-1">
              Sacred Festivals & Vrat Rules (पर्व एवं नियम)
            </h2>
            {PARV_NIYAM_LIST.map((parv) => (
              <button
                key={parv.id}
                onClick={() => setSelectedParvId(parv.id)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  selectedParvId === parv.id
                    ? "bg-amber-950/60 border-amber-500/80 text-amber-100"
                    : "bg-[#181410] border-stone-800 text-stone-300 hover:border-stone-700"
                }`}
              >
                <div className="text-[11px] text-amber-400/90 font-sans">{parv.tithi}</div>
                <div className="text-sm font-serif font-bold text-stone-100 mt-0.5">{parv.title}</div>
                <div className="text-xs text-stone-400 font-serif mt-0.5">{parv.hindiTitle}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-[#181410] border border-stone-800 rounded-2xl p-6 md:p-8 space-y-6">
            <div className="border-b border-stone-800 pb-4 space-y-1">
              <div className="text-xs text-amber-400 font-sans">
                {selectedParv.tithi} · {selectedParv.deityFocus}
              </div>
              <h3 className="text-2xl font-serif font-bold text-stone-100">{selectedParv.title}</h3>
              <div className="text-sm font-serif text-amber-200">{selectedParv.hindiTitle}</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#120f0c] border border-stone-800 rounded-xl space-y-1.5">
                <div className="text-xs font-medium text-amber-300 font-sans">Katha & Significance</div>
                <p className="text-xs text-stone-300 font-sans leading-relaxed">{selectedParv.kathaSummary}</p>
              </div>
              <div className="p-4 bg-[#120f0c] border border-stone-800 rounded-xl space-y-1.5">
                <div className="text-xs font-medium text-emerald-300 font-sans">Inner Spiritual Meaning</div>
                <p className="text-xs text-stone-300 font-sans leading-relaxed">{selectedParv.spiritualMeaning}</p>
              </div>
            </div>

            {/* Interactive Step Checklist */}
            <div className="space-y-3">
              <div className="text-xs font-medium text-stone-200 font-sans">
                Interactive Observance Checklist (Click to track steps):
              </div>
              <div className="space-y-2">
                {selectedParv.niyamSteps.map((step, idx) => {
                  const isChecked = !!checkedNiyams[`${selectedParv.id}_${idx}`];
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleNiyamStep(selectedParv.id, idx)}
                      className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
                        isChecked
                          ? "bg-emerald-950/40 border-emerald-700/70 text-emerald-100"
                          : "bg-[#120f0c] border-stone-800 text-stone-300 hover:border-stone-700"
                      }`}
                    >
                      <span className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 border ${
                        isChecked ? "bg-emerald-600 border-emerald-500 text-white" : "border-stone-600"
                      }`}>
                        {isChecked && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <span className={`text-xs font-sans leading-relaxed ${isChecked ? "line-through opacity-80" : ""}`}>
                        {step}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 bg-[#120f0c] border border-amber-800/50 rounded-xl space-y-1">
              <div className="text-xs text-amber-400 font-sans">Auspicious Parv Sankalpa & Mantra</div>
              <p className="text-sm font-serif text-amber-100">{selectedParv.auspiciousMantra}</p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: DAILY MANKA FEED & SEARCH */}
      {activeTab === "daily_index" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#181410] border border-stone-800 rounded-2xl p-5">
            <div>
              <h2 className="text-lg font-serif font-bold text-stone-100">
                Complete Channel Study Directory (@manka_daily)
              </h2>
              <p className="text-xs text-stone-400 font-sans">
                Browse and mark daily study beads across Mool verses, Bhagavad Gita, Upanishads, Ramayan Manka 108, and Parv guides.
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Ekadashi, Mandukya, Gita..."
                className="w-full bg-[#120f0c] border border-stone-700 rounded-xl pl-9 pr-3 py-2 text-xs text-stone-200 placeholder-stone-500 outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dailyFeedItems.map((item) => {
              const isRead = !!completedBeadsMap[item.id];
              return (
                <article
                  key={item.id}
                  className="bg-[#181410] border border-stone-800 rounded-2xl p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-amber-400/90 font-sans">
                      <span>{item.pillar}</span>
                      <button
                        onClick={() => setCompletedBeadsMap((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                        className="text-xs text-stone-400 hover:text-amber-300 cursor-pointer flex items-center gap-1"
                      >
                        <Check className={`w-3.5 h-3.5 ${isRead ? "text-emerald-400" : "text-stone-600"}`} />
                        <span>{isRead ? "Completed" : "Mark Read"}</span>
                      </button>
                    </div>
                    <h3 className="text-base font-serif font-bold text-stone-100">{item.title}</h3>
                    <div className="text-xs font-serif text-stone-400">{item.subtitle}</div>
                    <p className="text-xs text-stone-300 font-sans leading-relaxed pt-1">{item.summary}</p>
                  </div>

                  <div className="pt-2 border-t border-stone-800 flex justify-end">
                    <button
                      onClick={() => {
                        if (item.targetTab === "mool_scriptures") {
                          setSelectedScriptureId(item.targetId);
                        } else {
                          setSelectedParvId(item.targetId);
                        }
                        setActiveTab(item.targetTab);
                      }}
                      className="text-xs font-medium text-amber-300 hover:text-amber-200 flex items-center gap-1 cursor-pointer"
                    >
                      <span>Open Full Study Sheet</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
