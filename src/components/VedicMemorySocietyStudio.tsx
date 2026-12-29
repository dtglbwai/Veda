import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  Database,
  Download,
  ExternalLink,
  Play,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Volume2,
  VolumeX
} from "lucide-react";
import {
  BHUTASAMKHYA_DIGITS,
  CHATUSHASHTI_64_KALAS,
  CIVILIZATION_MEMORY_PILLARS,
  KATAPAYADI_DEVANAGARI_MAP,
  KATAPAYADI_EXAMPLES,
  Kala64Item,
  MNEMONIC_PRESETS,
  PUBLIC_REPOSITORIES,
  SAMAVARTANA_STANDARDS,
  SOCIETY_WORKFLOW_STAGES,
  VIDYASTHANA_18
} from "../data/vedicMemorySocietyCorpus";
import { useFirebase } from "../context/FirebaseContext";
import { exportToCsv, exportToExcel } from "../utils/spreadsheetExport";
import type { FirebaseSpreadsheetDoc } from "../types/spreadsheet";
import type { NavTab } from "./Navbar";

type StudioSubTab =
  | "consciousness_os"
  | "mnemonic_tech"
  | "avadhana_gym"
  | "vidyas_kalas"
  | "workflow_standards"
  | "repositories_research";

type PathaMode =
  | "samhita"
  | "pada"
  | "krama"
  | "jata"
  | "mala"
  | "shikha"
  | "rekha"
  | "danda"
  | "ghana";

const PATHA_MODES: { id: PathaMode; label: string; formula: string }[] = [
  { id: "samhita", label: "Samhita", formula: "1 · 2 · 3 · 4" },
  { id: "pada", label: "Pada", formula: "1 | 2 | 3 | 4" },
  { id: "krama", label: "Krama", formula: "1-2, 2-3, 3-4" },
  { id: "jata", label: "Jata", formula: "1-2 2-1 1-2, 2-3 3-2 2-3" },
  { id: "mala", label: "Mala", formula: "1-2, 2-1, 1-2, 2-3..." },
  { id: "shikha", label: "Shikha", formula: "1-2 2-1 1-2-3" },
  { id: "rekha", label: "Rekha", formula: "1-2 2-1, 2-3-4 4-3-2" },
  { id: "danda", label: "Danda", formula: "1-2, 2-1, 1-2, 2-3, 3-2-1" },
  { id: "ghana", label: "Ghana (Full)", formula: "1-2 2-1 1-2-3 3-2-1 1-2-3" }
];

function computePathaTokens(words: string[], mode: PathaMode): string[] {
  const clean = words.map((w) => w.trim()).filter(Boolean);
  if (clean.length === 0) return [];
  if (mode === "samhita") return [clean.join(" ")];
  if (mode === "pada") return clean;

  const out: string[] = [];
  if (mode === "krama") {
    for (let i = 0; i < clean.length - 1; i++) {
      out.push(`${clean[i]} ${clean[i + 1]}`);
    }
    if (clean.length > 0) out.push(`${clean[clean.length - 1]} iti ${clean[clean.length - 1]}`);
    return out;
  }

  if (mode === "jata") {
    for (let i = 0; i < clean.length - 1; i++) {
      const a = clean[i];
      const b = clean[i + 1];
      out.push(`${a} ${b}`, `${b} ${a}`, `${a} ${b}`);
    }
    return out;
  }

  if (mode === "mala") {
    for (let i = 0; i < clean.length - 1; i++) {
      out.push(`${clean[i]} ${clean[i + 1]}`);
    }
    for (let i = clean.length - 1; i > 0; i--) {
      out.push(`${clean[i]} ${clean[i - 1]}`);
    }
    for (let i = 0; i < clean.length - 1; i++) {
      out.push(`${clean[i]} ${clean[i + 1]}`);
    }
    return out;
  }

  if (mode === "shikha") {
    for (let i = 0; i < clean.length - 2; i++) {
      const a = clean[i];
      const b = clean[i + 1];
      const c = clean[i + 2];
      out.push(`${a} ${b}`, `${b} ${a}`, `${a} ${b} ${c}`);
    }
    return out;
  }

  if (mode === "rekha") {
    for (let i = 0; i < clean.length - 1; i++) {
      const slice = clean.slice(0, i + 2);
      out.push(slice.join(" "), [...slice].reverse().join(" "), slice.join(" "));
    }
    return out;
  }

  if (mode === "danda") {
    for (let i = 0; i < clean.length - 1; i++) {
      const pair = `${clean[i]} ${clean[i + 1]}`;
      const rev = `${clean[i + 1]} ${clean[i]}`;
      out.push(pair, rev, pair);
      if (i + 2 < clean.length) {
        out.push(`${clean[i]} ${clean[i + 1]} ${clean[i + 2]}`, `${clean[i + 2]} ${clean[i + 1]} ${clean[i]}`);
      }
    }
    return out;
  }

  // Ghana Patha
  for (let i = 0; i < clean.length - 2; i++) {
    const a = clean[i];
    const b = clean[i + 1];
    const c = clean[i + 2];
    out.push(
      `${a} ${b}`,
      `${b} ${a}`,
      `${a} ${b} ${c}`,
      `${c} ${b} ${a}`,
      `${a} ${b} ${c}`
    );
  }
  if (clean.length >= 2) {
    const x = clean[clean.length - 2];
    const y = clean[clean.length - 1];
    out.push(`${x} ${y}`, `${y} ${x}`, `${x} ${y}`);
  }
  return out;
}

function encodeDevanagariKatapayadi(input: string): {
  chars: { char: string; digit: number | null; note: string }[];
  rawSequence: string;
  vamaNumber: string;
} {
  const matrasAndVowels = new Set([
    "अ", "आ", "इ", "ई", "उ", "ऊ", "ऋ", "ॠ", "ए", "ऐ", "ओ", "औ",
    "ा", "ि", "ी", "ु", "ू", "ृ", "े", "ै", "ो", "ौ", "ं", "ः", "्", "़", " ", "।", "॥"
  ]);
  const chars: { char: string; digit: number | null; note: string }[] = [];
  const rawDigits: number[] = [];

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === "्") {
      // Virama drops preceding consonant in strict conjunct decoding if followed by another consonant (only final consonant before vowel counts)
      if (chars.length > 0 && rawDigits.length > 0 && chars[chars.length - 1].digit !== null) {
        chars[chars.length - 1].note = "Dropped (half-consonant in conjunct)";
        chars[chars.length - 1].digit = null;
        rawDigits.pop();
      }
      chars.push({ char: ch, digit: null, note: "Virama" });
      continue;
    }

    if (ch in KATAPAYADI_DEVANAGARI_MAP) {
      const val = KATAPAYADI_DEVANAGARI_MAP[ch];
      rawDigits.push(val);
      chars.push({ char: ch, digit: val, note: `Mapped = ${val}` });
    } else if (matrasAndVowels.has(ch)) {
      chars.push({ char: ch, digit: null, note: "Vowel / Matra (unmapped)" });
    }
  }

  const rawSequence = rawDigits.join("");
  const vamaNumber = [...rawDigits].reverse().join("");
  return { chars, rawSequence, vamaNumber };
}

interface LiveResearchReport {
  title: string;
  sanskritTerm: string;
  executiveSummary: string;
  memoryAndCognitiveMechanism: string;
  societalWorkflow: string[];
  textualProvenance: string[];
  modernScientificAndInstitutionalParallels: string;
}

export default function VedicMemorySocietyStudio({
  onNavigateToTab
}: {
  onNavigateToTab: (tab: NavTab) => void;
}) {
  const [activeSubTab, setActiveSubTab] = useState<StudioSubTab>("consciousness_os");
  const { saveSpreadsheetToFirestore, syncMessage } = useFirebase();

  // Tab 1: Consciousness OS & Simulator State
  const [selectedPillarId, setSelectedPillarId] = useState<string>(CIVILIZATION_MEMORY_PILLARS[0].id);
  const [vikritiAdherence, setVikritiAdherence] = useState<number>(88);
  const [gurukulaDepth, setGurukulaDepth] = useState<number>(85);
  const [shreniAutonomy, setShreniAutonomy] = useState<number>(82);
  const [mahayajnaPractice, setMahayajnaPractice] = useState<number>(86);

  // Tab 2: Mnemonic Tech Workbench State
  const [selectedPresetId, setSelectedPresetId] = useState<string>(MNEMONIC_PRESETS[0].id);
  const [customInputLine, setCustomInputLine] = useState<string>("");
  const [pathaMode, setPathaMode] = useState<PathaMode>("ghana");
  const [corruptWordIndex, setCorruptWordIndex] = useState<number>(-1);
  const [isSpeakingPatha, setIsSpeakingPatha] = useState<boolean>(false);

  const [katapayadiInput, setKatapayadiInput] = useState<string>("भद्राम्बुधि");
  const [bhutaNumberInput, setBhutaNumberInput] = useState<string>("1728");
  const [bhutaRightToLeft, setBhutaRightToLeft] = useState<boolean>(true);

  // Tab 3: Ashtavadhana Cognitive Gym State
  const [gymStarted, setGymStarted] = useState<boolean>(false);
  const [gymStartTime, setGymStartTime] = useState<number>(0);
  const [gymWordInput, setGymWordInput] = useState<string>("");
  const [gymMathInput, setGymMathInput] = useState<string>("");
  const [gymVerseChoice, setGymVerseChoice] = useState<string>("");
  const [gymDistractorCount, setGymDistractorCount] = useState<number>(0);
  const [gymResult, setGymResult] = useState<{
    score: number;
    total: number;
    latencySec: string;
    feedback: string;
  } | null>(null);

  // Tab 4: 18 Vidyasthanas & 64 Kalas Filter State
  const [vidyaGroupFilter, setVidyaGroupFilter] = useState<string>("All");
  const [kalaDomainFilter, setKalaDomainFilter] = useState<string>("All");
  const [kalaSearch, setKalaSearch] = useState<string>("");
  const [selectedKala, setSelectedKala] = useState<Kala64Item>(CHATUSHASHTI_64_KALAS[36]); // Vastuvidya

  // Tab 5: Daily Eco-Civic Checklist State
  const [dailyPracticeChecks, setDailyPracticeChecks] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem("granth_vedic_society_daily_checks");
      return saved ? JSON.parse(saved) : {
        brahma: true,
        deva: false,
        pitru: false,
        manushya: true,
        bhuta: false
      };
    } catch {
      return {};
    }
  });

  // Tab 6: Live Repository Research & Cloud Sync State
  const [researchQuery, setResearchQuery] = useState<string>("Ashta Vikriti neuroscience and Katapayadi memory architecture");
  const [researchFocus, setResearchFocus] = useState<string>("All Vedic Memory & Civic Systems");
  const [isResearchLoading, setIsResearchLoading] = useState<boolean>(false);
  const [researchError, setResearchError] = useState<string | null>(null);
  const [researchResult, setResearchResult] = useState<{
    report: LiveResearchReport;
    sources: { url: string; title: string }[];
    retrievedAt: string;
  } | null>(null);
  const [cloudSaveFeedback, setCloudSaveFeedback] = useState<string | null>(null);

  const selectedPillar = useMemo(
    () => CIVILIZATION_MEMORY_PILLARS.find((p) => p.id === selectedPillarId) || CIVILIZATION_MEMORY_PILLARS[0],
    [selectedPillarId]
  );

  // Societal Simulation Metrics
  const simulationMetrics = useMemo(() => {
    const bitFidelity = Math.min(
      99.98,
      62 + vikritiAdherence * 0.28 + gurukulaDepth * 0.1
    );
    const generationRetention = Math.round(
      gurukulaDepth * 0.42 + vikritiAdherence * 0.33 + shreniAutonomy * 0.25
    );
    const decentralizedResilience = Math.round(
      shreniAutonomy * 0.4 + mahayajnaPractice * 0.35 + vikritiAdherence * 0.25
    );
    const civicHarmony = Math.round(
      mahayajnaPractice * 0.45 + shreniAutonomy * 0.3 + gurukulaDepth * 0.25
    );
    const overallStatus =
      bitFidelity >= 92 && civicHarmony >= 78
        ? "Resilient Equilibrium"
        : bitFidelity >= 80
        ? "Moderate Drift Risk"
        : "Memory Fragmentation Alert";

    return {
      bitFidelity: bitFidelity.toFixed(2),
      generationRetention,
      decentralizedResilience,
      civicHarmony,
      overallStatus
    };
  }, [vikritiAdherence, gurukulaDepth, shreniAutonomy, mahayajnaPractice]);

  // Active Mnemonic Preset & Computed Vikriti Tokens
  const activePreset = useMemo(
    () => MNEMONIC_PRESETS.find((m) => m.id === selectedPresetId) || MNEMONIC_PRESETS[0],
    [selectedPresetId]
  );

  const activeWords = useMemo(() => {
    if (customInputLine.trim()) {
      return customInputLine.trim().split(/\s+/).slice(0, 8);
    }
    return activePreset.padas;
  }, [customInputLine, activePreset]);

  const mutatedWords = useMemo(() => {
    return activeWords.map((w, idx) =>
      idx === corruptWordIndex ? `[DRIFT:${w.slice(0, 2)}?]` : w
    );
  }, [activeWords, corruptWordIndex]);

  const generatedPathaTokens = useMemo(
    () => computePathaTokens(mutatedWords, pathaMode),
    [mutatedWords, pathaMode]
  );

  const driftDetectionStats = useMemo(() => {
    if (corruptWordIndex < 0 || corruptWordIndex >= activeWords.length) {
      return { corruptedBlocks: 0, totalBlocks: generatedPathaTokens.length, redundancyFactor: "1.0x" };
    }
    const marker = "[DRIFT:";
    const corruptedBlocks = generatedPathaTokens.filter((t) => t.includes(marker)).length;
    const totalBlocks = generatedPathaTokens.length;
    return {
      corruptedBlocks,
      totalBlocks,
      redundancyFactor: `${corruptedBlocks} verification checkpoints triggered`
    };
  }, [corruptWordIndex, activeWords.length, generatedPathaTokens]);

  const katapayadiAnalysis = useMemo(
    () => encodeDevanagariKatapayadi(katapayadiInput),
    [katapayadiInput]
  );

  const bhutasamkhyaTokens = useMemo(() => {
    const cleanDigits = bhutaNumberInput.replace(/[^0-9]/g, "");
    if (!cleanDigits) return [];
    const digitsArr = cleanDigits.split("");
    const ordered = bhutaRightToLeft ? [...digitsArr].reverse() : digitsArr;
    return ordered.map((d) => ({
      digit: d,
      ...(BHUTASAMKHYA_DIGITS[d] || BHUTASAMKHYA_DIGITS["0"])
    }));
  }, [bhutaNumberInput, bhutaRightToLeft]);

  const filteredVidyasthanas = useMemo(() => {
    if (vidyaGroupFilter === "All") return VIDYASTHANA_18;
    return VIDYASTHANA_18.filter((v) => v.group === vidyaGroupFilter);
  }, [vidyaGroupFilter]);

  const filteredKalas = useMemo(() => {
    const q = kalaSearch.trim().toLowerCase();
    return CHATUSHASHTI_64_KALAS.filter((k) => {
      if (kalaDomainFilter !== "All" && k.domain !== kalaDomainFilter) return false;
      if (!q) return true;
      return (
        k.name.toLowerCase().includes(q) ||
        k.sanskrit.toLowerCase().includes(q) ||
        k.lifeSkillApplication.toLowerCase().includes(q) ||
        k.classicalReference.toLowerCase().includes(q)
      );
    });
  }, [kalaDomainFilter, kalaSearch]);

  const handleSpeakPatha = () => {
    if (!("speechSynthesis" in window)) return;
    if (isSpeakingPatha) {
      window.speechSynthesis.cancel();
      setIsSpeakingPatha(false);
      return;
    }
    window.speechSynthesis.cancel();
    const spokenSample = generatedPathaTokens.slice(0, 6).join(". ").replace(/\[DRIFT:[^\]]+\]/g, "error");
    const utter = new SpeechSynthesisUtterance(spokenSample);
    utter.lang = "hi-IN";
    utter.rate = 0.88;
    utter.onstart = () => setIsSpeakingPatha(true);
    utter.onend = () => setIsSpeakingPatha(false);
    utter.onerror = () => setIsSpeakingPatha(false);
    window.speechSynthesis.speak(utter);
  };

  const toggleDailyPractice = (key: string) => {
    setDailyPracticeChecks((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem("granth_vedic_society_daily_checks", JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  // Ashtavadhana Round Handlers
  const startAvadhanaRound = () => {
    setGymStarted(true);
    setGymStartTime(Date.now());
    setGymWordInput("");
    setGymMathInput("");
    setGymVerseChoice("");
    setGymDistractorCount(0);
    setGymResult(null);
  };

  const submitAvadhanaRound = () => {
    const elapsedSec = ((Date.now() - gymStartTime) / 1000).toFixed(1);
    let score = 0;

    // Task 1: Reverse pada memory ("धीमहि देवस्य भर्गः")
    const normalizedReverse = gymWordInput.trim().toLowerCase().replace(/\s+/g, " ");
    if (normalizedReverse === "dhimahi devasya bhargah" || normalizedReverse === "धीमहि देवस्य भर्गः") {
      score += 1;
    }
    // Task 2: Katapayadi check र (2) + म (5) reversed -> 52 + 12 = 64 Kalas
    if (gymMathInput.trim() === "64") {
      score += 1;
    }
    // Task 3: Taittiriya completion
    if (gymVerseChoice === "pramadah") {
      score += 1;
    }
    // Task 4: Distractor filter discipline (must tap bell filter 2 times)
    if (gymDistractorCount >= 2) {
      score += 1;
    }

    setGymResult({
      score,
      total: 4,
      latencySec: elapsedSec,
      feedback:
        score === 4
          ? "Chatur-Avadhana Mastery: All four parallel cognitive channels verified accurately."
          : "Practice daily Svadhyaya reverse-sequence recall and Katapayadi mental reversal to sharpen multi-thread focus."
    });
    setGymStarted(false);
  };

  const buildSpreadsheetDataset = (): FirebaseSpreadsheetDoc => ({
    id: "vedic-memory-society-64-kalas",
    title: "Vedic Civilizational Memory, 18 Vidyasthanas & 64 Kalas Standard",
    description:
      "Public repository matrix of Chaturdasha/18 Vidyasthanas, all 64 Kalas (Chatushashti Kalas), Ashta Vikriti protocols, and Samavartana civic standards.",
    category: "IKS Academic Standards",
    tags: ["64-Kalas", "Vidyasthana", "Vedic-Memory", "Ashta-Vikriti", "Shreni"],
    rowCount: CHATUSHASHTI_64_KALAS.length + VIDYASTHANA_18.length,
    columnCount: 5,
    createdBy: "granth_iks_corpus",
    isPublic: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    sheets: [
      {
        id: "kalas_64",
        name: "64 Kalas (Life Skills)",
        description: "Complete Chatushashti Kalas taxonomy attested across Kamasutra, Shukraniti, and IKS repositories",
        columns: [
          { key: "id", label: "Kala #", type: "number" },
          { key: "sanskrit", label: "Sanskrit Term", type: "sanskrit" },
          { key: "name", label: "Life Skill Title", type: "string" },
          { key: "domain", label: "Societal Domain", type: "string" },
          { key: "lifeSkillApplication", label: "Practical Function", type: "string" },
          { key: "classicalReference", label: "Repository Provenance", type: "string" }
        ],
        rows: CHATUSHASHTI_64_KALAS.map((k) => ({
          id: k.id,
          sanskrit: k.sanskrit,
          name: k.name,
          domain: k.domain,
          lifeSkillApplication: k.lifeSkillApplication,
          classicalReference: k.classicalReference
        }))
      },
      {
        id: "vidyasthanas_18",
        name: "18 Vidyasthanas",
        description: "4 Vedas, 6 Vedangas, 4 Upangas, and 4 Upavedas",
        columns: [
          { key: "number", label: "Index", type: "string" },
          { key: "group", label: "Tier", type: "string" },
          { key: "sanskrit", label: "Sanskrit", type: "sanskrit" },
          { key: "name", label: "Discipline", type: "string" },
          { key: "memoryTechnique", label: "Mnemonic System", type: "string" },
          { key: "societalOutcome", label: "Societal Role", type: "string" }
        ],
        rows: VIDYASTHANA_18.map((v) => ({
          number: v.number,
          group: v.group,
          sanskrit: v.sanskrit,
          name: v.name,
          memoryTechnique: v.memoryTechnique,
          societalOutcome: v.societalOutcome
        }))
      }
    ]
  });

  const handleSaveToFirestore = async () => {
    setCloudSaveFeedback("Syncing complete corpus to Cloud Firestore...");
    const dataset = buildSpreadsheetDataset();
    const ok = await saveSpreadsheetToFirestore(dataset);
    setCloudSaveFeedback(
      ok
        ? "Saved all 64 Kalas & 18 Vidyasthanas to Cloud Firestore successfully."
        : "Saved locally; sign in or verify Firestore rules to complete cloud sync."
    );
  };

  const handleRunLiveResearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!researchQuery.trim()) return;
    setIsResearchLoading(true);
    setResearchError(null);
    try {
      const res = await fetch("/api/vedic-memory-research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: researchQuery.trim(), focusArea: researchFocus })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Unable to fetch repository research.");
      }
      setResearchResult(data);
    } catch (err: any) {
      setResearchError(err?.message || "Live repository research request failed.");
    } finally {
      setIsResearchLoading(false);
    }
  };

  const subTabs: { id: StudioSubTab; label: string }[] = [
    { id: "consciousness_os", label: "Society Memory OS" },
    { id: "mnemonic_tech", label: "Mnemonic Tools" },
    { id: "avadhana_gym", label: "Ashtavadhana Trainer" },
    { id: "vidyas_kalas", label: "18 Vidyas & 64 Kalas" },
    { id: "workflow_standards", label: "Workflow & Civic Code" },
    { id: "repositories_research", label: "Public Repositories" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 text-stone-100">
      {/* Editorial Hero Header (60-30-10 compliant, zero pills, text-wrap balance) */}
      <section className="rounded-2xl bg-[#18130f] border border-[#30251c] p-6 sm:p-8 space-y-4">
        <div className="text-xs font-mono tracking-wide text-amber-400">
          Indian Knowledge Systems · Shruti-Smriti Architecture · Public Repository Standards
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#f7eedc] leading-tight text-balance">
              Ancient Vedic Life Skills &amp; Civilizational Memory Operating System
            </h1>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-prose">
              A complete technical and civic blueprint synthesized from IGNCA&apos;s Vedic Heritage Portal, BORI Pune, and Ministry of Education IKS repositories—documenting how ancient Vedic society preserved law, science, medicine, and governance inside living human consciousness and practical skill guilds.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 shrink-0 border border-[#2d2219] bg-[#130f0c] rounded-xl p-4">
            <div>
              <div className="text-2xl font-mono font-bold tabular-nums text-amber-300">18</div>
              <div className="text-xs text-stone-400">Vidyasthanas</div>
            </div>
            <div className="border-l border-[#2d2219] pl-4">
              <div className="text-2xl font-mono font-bold tabular-nums text-amber-300">64</div>
              <div className="text-xs text-stone-400">Practical Kalas</div>
            </div>
            <div className="border-l border-[#2d2219] pl-4">
              <div className="text-2xl font-mono font-bold tabular-nums text-amber-300">11</div>
              <div className="text-xs text-stone-400">Patha Checksums</div>
            </div>
          </div>
        </div>

        {/* Single-line Sub-Navigation Bar */}
        <div
          role="tablist"
          aria-label="Vedic Memory Society Modules"
          className="pt-2 border-t border-[#2b2118] flex flex-wrap gap-1.5"
        >
          {subTabs.map((tab) => {
            const active = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveSubTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? "bg-amber-600 text-stone-950 font-semibold"
                    : "bg-[#221b15] text-stone-300 hover:bg-[#2b221a] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* TAB 1: CIVILIZATIONAL CONSCIOUSNESS & SOCIETAL EQUILIBRIUM OS      */}
      {/* =================================================================== */}
      {activeSubTab === "consciousness_os" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Navigation List of 5 Pillars */}
          <div className="lg:col-span-5 bg-[#18130f] border border-[#2e241b] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#2b2118] bg-[#130f0c]">
              <h2 className="text-base font-serif font-semibold text-amber-100">
                Five Living Pillars of Vedic Society Memory
              </h2>
              <p className="text-xs text-stone-400 mt-1">
                Select any civilizational subsystem to inspect its architecture.
              </p>
            </div>
            <div className="divide-y divide-[#261d16]">
              {CIVILIZATION_MEMORY_PILLARS.map((pillar) => {
                const selected = pillar.id === selectedPillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setSelectedPillarId(pillar.id)}
                    className={`w-full text-left p-5 transition-colors cursor-pointer space-y-1 ${
                      selected
                        ? "bg-[#241c15] text-amber-100"
                        : "hover:bg-[#1e1712] text-stone-300"
                    }`}
                  >
                    <div className="text-xs font-mono tabular-nums text-amber-400">
                      {pillar.index}. {pillar.domain}
                    </div>
                    <div className="text-base font-serif font-semibold text-stone-100">
                      {pillar.title}
                    </div>
                    <div className="text-xs font-serif text-stone-400">
                      {pillar.sanskritTitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Detailed Inspector + Interactive Resilience Simulator */}
          <div className="lg:col-span-7 space-y-6">
            <article className="bg-[#18130f] border border-[#2e241b] rounded-2xl p-6 space-y-5">
              <div className="text-xs text-stone-400 flex flex-wrap items-center gap-2 border-b border-[#292018] pb-3">
                <span className="text-amber-400 font-medium">{selectedPillar.domain}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedPillar.repositorySource}</span>
              </div>

              <div>
                <h3 className="text-2xl font-serif font-bold text-[#f7eedc]">
                  {selectedPillar.index}. {selectedPillar.title}
                </h3>
                <div className="text-sm font-serif text-amber-300/90 mt-1">
                  {selectedPillar.sanskritTitle}
                </div>
              </div>

              <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-prose">
                {selectedPillar.coreMechanism}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#130f0c] border border-[#281f17] space-y-1.5">
                  <div className="text-xs font-semibold text-amber-300">Societal Function</div>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                    {selectedPillar.societalFunction}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#130f0c] border border-[#281f17] space-y-1.5">
                  <div className="text-xs font-semibold text-amber-300">Systems Architecture Parallel</div>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                    {selectedPillar.modernEquivalent}
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <div className="text-xs font-semibold text-stone-400">
                  Core Operational Protocols
                </div>
                <ul className="space-y-2 text-sm text-stone-200">
                  {selectedPillar.protocols.map((proto, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs tabular-nums text-amber-400 pt-0.5">
                        0{i + 1}.
                      </span>
                      <span>{proto}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#292018] flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigateToTab(selectedPillar.relatedTab)}
                  className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Open Related Module</span>
                </button>
              </div>
            </article>

            {/* Interactive Societal Continuity Simulator */}
            <section className="bg-[#18130f] border border-[#2e241b] rounded-2xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#292018] pb-3">
                <div>
                  <h3 className="text-lg font-serif font-semibold text-amber-100">
                    Societal Memory &amp; Civic Equilibrium Simulator
                  </h3>
                  <p className="text-xs text-stone-400">
                    Adjust adherence across the four civic transmission channels to inspect systemic resilience.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Status: {simulationMetrics.overallStatus}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <div className="flex justify-between text-xs text-stone-300">
                    <span>Ashta Vikriti Chanting Rigor</span>
                    <span className="font-mono tabular-nums text-amber-300">{vikritiAdherence}%</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={vikritiAdherence}
                    onChange={(e) => setVikritiAdherence(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </label>

                <label className="block space-y-1.5">
                  <div className="flex justify-between text-xs text-stone-300">
                    <span>Gurukula Immersion &amp; Svadhyaya</span>
                    <span className="font-mono tabular-nums text-amber-300">{gurukulaDepth}%</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={gurukulaDepth}
                    onChange={(e) => setGurukulaDepth(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </label>

                <label className="block space-y-1.5">
                  <div className="flex justify-between text-xs text-stone-300">
                    <span>Shreni Guild Autonomy &amp; Kala Crafts</span>
                    <span className="font-mono tabular-nums text-amber-300">{shreniAutonomy}%</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={shreniAutonomy}
                    onChange={(e) => setShreniAutonomy(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </label>

                <label className="block space-y-1.5">
                  <div className="flex justify-between text-xs text-stone-300">
                    <span>Pancha Mahayajna Civic Stewardship</span>
                    <span className="font-mono tabular-nums text-amber-300">{mahayajnaPractice}%</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={mahayajnaPractice}
                    onChange={(e) => setMahayajnaPractice(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-[#292018]">
                <div className="p-3 rounded-xl bg-[#130f0c] border border-[#281f17]">
                  <div className="text-xl font-mono font-bold tabular-nums text-amber-300">
                    {simulationMetrics.bitFidelity}%
                  </div>
                  <div className="text-xs text-stone-400">Oral Fidelity</div>
                </div>
                <div className="p-3 rounded-xl bg-[#130f0c] border border-[#281f17]">
                  <div className="text-xl font-mono font-bold tabular-nums text-amber-300">
                    {simulationMetrics.generationRetention}%
                  </div>
                  <div className="text-xs text-stone-400">Lineage Retention</div>
                </div>
                <div className="p-3 rounded-xl bg-[#130f0c] border border-[#281f17]">
                  <div className="text-xl font-mono font-bold tabular-nums text-amber-300">
                    {simulationMetrics.decentralizedResilience}%
                  </div>
                  <div className="text-xs text-stone-400">Crash Resilience</div>
                </div>
                <div className="p-3 rounded-xl bg-[#130f0c] border border-[#281f17]">
                  <div className="text-xl font-mono font-bold tabular-nums text-amber-300">
                    {simulationMetrics.civicHarmony}%
                  </div>
                  <div className="text-xs text-stone-400">Civic Rta Index</div>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: MNEMONIC TECHNOLOGY (ASHTA VIKRITI, KATAPAYADI, BHUTASAMKHYA) */}
      {/* =================================================================== */}
      {activeSubTab === "mnemonic_tech" && (
        <div className="space-y-6">
          {/* Tool 1: Ashta Vikriti Permutation & Parity Checksum Workbench */}
          <section className="bg-[#18130f] border border-[#2e241b] rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#292018] pb-4">
              <div>
                <h2 className="text-xl font-serif font-bold text-amber-100">
                  01. Ashta-Vikriti Permutation &amp; Oral Parity Engine
                </h2>
                <p className="text-xs sm:text-sm text-stone-400 mt-1 max-w-2xl">
                  Generate mathematical Vedic recitation sequences across Samhita, Krama, Jata, and Ghana Patha, and inject a simulated syllable drift to observe self-correcting redundancy.
                </p>
              </div>
              <button
                type="button"
                onClick={handleSpeakPatha}
                className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                {isSpeakingPatha ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span>{isSpeakingPatha ? "Stop Audio" : "Listen Aloud"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-stone-300">
                    Canonical Sanskrit Preset
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {MNEMONIC_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setSelectedPresetId(preset.id);
                          setCustomInputLine("");
                          setCorruptWordIndex(-1);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
                          selectedPresetId === preset.id && !customInputLine
                            ? "bg-amber-600 text-stone-950 font-semibold"
                            : "bg-[#221b15] text-stone-300 hover:bg-[#2b221a]"
                        }`}
                      >
                        {preset.title.split("(")[0].trim()}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-stone-300">
                    Or Enter Custom Padas (Space-Separated Words)
                  </label>
                  <input
                    type="text"
                    value={customInputLine}
                    onChange={(e) => {
                      setCustomInputLine(e.target.value);
                      setCorruptWordIndex(-1);
                    }}
                    placeholder="e.g. om satyam vadatu dharmam chara"
                    className="w-full px-3 py-2 rounded-lg bg-[#120e0b] border border-[#32271d] text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-medium text-stone-300">
                    Recitation Mode (Prakriti &amp; Vikriti Pathas)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {PATHA_MODES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPathaMode(m.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
                          pathaMode === m.id
                            ? "bg-amber-600 text-stone-950 font-semibold"
                            : "bg-[#221b15] text-stone-300 hover:bg-[#2b221a]"
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <div className="text-xs font-mono text-stone-400">
                    Pattern: {PATHA_MODES.find((m) => m.id === pathaMode)?.formula}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#130f0c] border border-[#2a2018] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-stone-300">Test Error-Detection Parity</span>
                    {corruptWordIndex >= 0 && (
                      <button
                        type="button"
                        onClick={() => setCorruptWordIndex(-1)}
                        className="text-amber-400 hover:text-amber-300 underline cursor-pointer"
                      >
                        Clear Fault
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeWords.map((w, idx) => (
                      <button
                        key={`${w}-${idx}`}
                        type="button"
                        onClick={() => setCorruptWordIndex(corruptWordIndex === idx ? -1 : idx)}
                        className={`px-2.5 py-1 rounded text-xs cursor-pointer ${
                          corruptWordIndex === idx
                            ? "bg-red-700 text-white font-semibold"
                            : "bg-[#201913] text-stone-300 hover:bg-[#2b221a]"
                        }`}
                      >
                        {idx + 1}. {w}
                      </button>
                    ))}
                  </div>
                  <div className="text-xs text-stone-400 pt-1">
                    {corruptWordIndex >= 0
                      ? `Fault injected at word #${corruptWordIndex + 1}: ${driftDetectionStats.redundancyFactor} across ${driftDetectionStats.totalBlocks} blocks.`
                      : "Click any word above to simulate a pronunciation slip and watch parity windows highlight."}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#120e0b] border border-[#2a2018] rounded-xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#251c15] pb-3 text-xs text-stone-400">
                  <span>Generated Sequence · {generatedPathaTokens.length} Segments</span>
                  {!customInputLine && <span>{activePreset.source}</span>}
                </div>

                <div className="flex flex-wrap gap-2 max-h-64 overflow-y-auto pr-1">
                  {generatedPathaTokens.map((segment, i) => {
                    const hasDrift = segment.includes("[DRIFT:");
                    return (
                      <span
                        key={i}
                        className={`px-3 py-1.5 rounded-lg text-sm font-serif border ${
                          hasDrift
                            ? "bg-red-950/60 border-red-700 text-red-200 font-semibold"
                            : "bg-[#1a1510] border-[#2e2319] text-amber-100"
                        }`}
                      >
                        <span className="text-[11px] font-mono tabular-nums text-stone-500 mr-1.5">
                          {i + 1}.
                        </span>
                        {segment}
                      </span>
                    );
                  })}
                </div>

                {!customInputLine && (
                  <p className="text-xs text-stone-400 pt-2 border-t border-[#251c15] leading-relaxed">
                    Meaning: &ldquo;{activePreset.translation}&rdquo;
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Tool 2 & Tool 3 Side-by-Side: Katapayadi & Bhutasamkhya */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Tool 2: Katapayadi Cipher Encoder */}
            <section className="bg-[#18130f] border border-[#2e241b] rounded-2xl p-6 space-y-4">
              <div className="border-b border-[#292018] pb-3">
                <h2 className="text-lg font-serif font-bold text-amber-100">
                  02. Katapayadi (कटापयादि) Cipher Decoder
                </h2>
                <p className="text-xs text-stone-400 mt-1">
                  Decodes Sanskrit consonants into numeric constants reading right-to-left (Ankanam Vamato Gatih).
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-medium text-stone-300">
                  Enter Devanagari Word or Verse Fragment
                </label>
                <input
                  type="text"
                  value={katapayadiInput}
                  onChange={(e) => setKatapayadiInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#120e0b] border border-[#32271d] text-base font-serif text-amber-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: "भद्राम्बुधि (9324)", val: "भद्राम्बुधि" },
                  { label: "राम (52)", val: "राम" },
                  { label: "अनन्त (06)", val: "अनन्त" },
                  { label: "गोपीभाग्यमधुव्रात", val: "गोपीभाग्यमधुव्रात" }
                ].map((ex) => (
                  <button
                    key={ex.label}
                    type="button"
                    onClick={() => setKatapayadiInput(ex.val)}
                    className="px-2.5 py-1 rounded bg-[#221b15] hover:bg-[#2c231b] text-xs text-stone-300 cursor-pointer"
                  >
                    {ex.label}
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#120e0b] border border-[#2a2018] grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-stone-400">Left-to-Right Digits</div>
                  <div className="text-lg font-mono font-bold tabular-nums text-stone-200 mt-0.5">
                    {katapayadiAnalysis.rawSequence || "—"}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-amber-400">Right-to-Left Constant</div>
                  <div className="text-2xl font-mono font-bold tabular-nums text-amber-300 mt-0.5">
                    {katapayadiAnalysis.vamaNumber || "—"}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {katapayadiAnalysis.chars.map((c, idx) => (
                  <div
                    key={idx}
                    className="px-2.5 py-1.5 rounded bg-[#14100c] border border-[#281f17] text-center min-w-[44px]"
                  >
                    <div className="text-sm font-serif text-amber-100">{c.char}</div>
                    <div className="text-[11px] font-mono tabular-nums text-amber-400">
                      {c.digit !== null ? c.digit : "·"}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-xs text-stone-400 border-t border-[#292018] pt-3 space-y-1">
                {KATAPAYADI_EXAMPLES.slice(0, 2).map((ex) => (
                  <div key={ex.name}>
                    <strong className="text-stone-200">{ex.name}:</strong> {ex.explanation}
                  </div>
                ))}
              </div>
            </section>

            {/* Tool 3: Bhutasamkhya Symbolic Verse Encoder */}
            <section className="bg-[#18130f] border border-[#2e241b] rounded-2xl p-6 space-y-4">
              <div className="border-b border-[#292018] pb-3">
                <h2 className="text-lg font-serif font-bold text-amber-100">
                  03. Bhutasamkhya (भूतसंख्या) Element Number Encoder
                </h2>
                <p className="text-xs text-stone-400 mt-1">
                  Translates bare numerals into concrete cosmic-element words (Moon=1, Eyes=2, Fires=3, Vedas=4) for effortless poetic recall.
                </p>
              </div>

              <div className="flex flex-wrap items-end gap-3">
                <div className="flex-1 min-w-[180px] space-y-1.5">
                  <label className="block text-xs font-medium text-stone-300">
                    Number to Encode
                  </label>
                  <input
                    type="text"
                    value={bhutaNumberInput}
                    onChange={(e) => setBhutaNumberInput(e.target.value)}
                    placeholder="e.g. 1728 or 314159"
                    className="w-full px-3 py-2 rounded-lg bg-[#120e0b] border border-[#32271d] text-base font-mono tabular-nums text-amber-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setBhutaRightToLeft((v) => !v)}
                  className="px-3 py-2 rounded-lg bg-[#221b15] hover:bg-[#2c231b] border border-[#32271d] text-xs font-medium text-stone-200 whitespace-nowrap cursor-pointer"
                >
                  Order: {bhutaRightToLeft ? "Traditional (Right-to-Left)" : "Modern (Left-to-Right)"}
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#120e0b] border border-[#2a2018] space-y-3">
                <div className="text-xs text-stone-400">Composed Mnemonic Samasa Phrase</div>
                <div className="text-lg font-serif font-semibold text-amber-200">
                  {bhutasamkhyaTokens.length > 0
                    ? bhutasamkhyaTokens.map((t) => t.word.split(" / ")[0]).join(" · ")
                    : "Enter digits above"}
                </div>
              </div>

              <div className="divide-y divide-[#241c15] max-h-56 overflow-y-auto border border-[#281f17] rounded-xl bg-[#130f0c]">
                {bhutasamkhyaTokens.map((item, idx) => (
                  <div key={idx} className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold tabular-nums text-base text-amber-400 w-5">
                        {item.digit}
                      </span>
                      <div>
                        <div className="font-serif text-sm text-stone-100">{item.word}</div>
                        <div className="text-stone-400">{item.meaning}</div>
                      </div>
                    </div>
                    <div className="text-stone-400 text-right hidden sm:block">
                      Synonyms: {item.alt.join(", ")}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: ASHTAVADHANA MULTI-THREAD COGNITIVE TRAINER                  */}
      {/* =================================================================== */}
      {activeSubTab === "avadhana_gym" && (
        <section className="bg-[#18130f] border border-[#2e241b] rounded-2xl p-6 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#292018] pb-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-serif font-bold text-[#f7eedc]">
                Ashtavadhana Parallel Working-Memory Trainer
              </h2>
              <p className="text-sm text-stone-300 mt-1 leading-relaxed">
                Practice the classical Avadhana technique of sustaining four simultaneous attention streams: backward verse recall, Katapayadi arithmetic, Samasya civic completion, and distractor filtering.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {!gymStarted ? (
                <button
                  type="button"
                  onClick={startAvadhanaRound}
                  className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>{gymResult ? "Start New Round" : "Start Training"}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={submitAvadhanaRound}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-stone-950 text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Verify All 4 Streams</span>
                </button>
              )}
            </div>
          </div>

          {!gymStarted && !gymResult && (
            <div className="p-6 rounded-xl bg-[#130f0c] border border-[#281f17] space-y-3">
              <div className="text-sm font-semibold text-amber-200">
                Ready for 4-Stream Executive Focus Assessment
              </div>
              <p className="text-sm text-stone-300 leading-relaxed max-w-prose">
                Click &ldquo;Start Training&rdquo; to begin tracking response latency and execute four parallel mental recall tasks drawn from classical Gurukula evaluations.
              </p>
            </div>
          )}

          {gymStarted && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Stream 1 */}
              <div className="p-5 rounded-xl bg-[#130f0c] border border-[#2b2118] space-y-3">
                <div className="text-xs font-mono text-amber-400">Stream 01 · Vyutkrama (Reverse Recall)</div>
                <p className="text-sm text-stone-200">
                  Original forward Pada trio: <strong className="text-amber-200 font-serif">bhargah · devasya · dhimahi</strong>
                </p>
                <input
                  type="text"
                  value={gymWordInput}
                  onChange={(e) => setGymWordInput(e.target.value)}
                  placeholder="Type exact reverse order (IAST or Devanagari)..."
                  className="w-full px-3 py-2 rounded-lg bg-[#1a1510] border border-[#32271d] text-sm text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Stream 2 */}
              <div className="p-5 rounded-xl bg-[#130f0c] border border-[#2b2118] space-y-3">
                <div className="text-xs font-mono text-amber-400">Stream 02 · Katapayadi Mental Ganita</div>
                <p className="text-sm text-stone-200">
                  Given <strong className="text-amber-200">र (ra)=2</strong> and <strong className="text-amber-200">म (ma)=5</strong> reading right-to-left (राम = 52), add 12 to obtain total classical Kalas:
                </p>
                <input
                  type="number"
                  value={gymMathInput}
                  onChange={(e) => setGymMathInput(e.target.value)}
                  placeholder="Enter total Kalas count..."
                  className="w-full px-3 py-2 rounded-lg bg-[#1a1510] border border-[#32271d] text-sm font-mono tabular-nums text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Stream 3 */}
              <div className="p-5 rounded-xl bg-[#130f0c] border border-[#2b2118] space-y-3">
                <div className="text-xs font-mono text-amber-400">Stream 03 · Samasya Purana (Civic Completion)</div>
                <p className="text-sm text-stone-200">
                  Complete Taittiriya Upanishad 1.11: &ldquo;Satyam vada, dharmam chara, svadhyayan ma ___&rdquo;
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "pramadah", label: "pramadah (never neglect)" },
                    { id: "vyayama", label: "vyayama (exercise)" },
                    { id: "vismriti", label: "vismriti (forget)" }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGymVerseChoice(opt.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${
                        gymVerseChoice === opt.id
                          ? "bg-amber-600 text-stone-950 font-semibold"
                          : "bg-[#221b15] text-stone-300 hover:bg-[#2c231b]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stream 4 */}
              <div className="p-5 rounded-xl bg-[#130f0c] border border-[#2b2118] space-y-3">
                <div className="text-xs font-mono text-amber-400">Stream 04 · Aprastuta Prasanga (Distractor Discipline)</div>
                <p className="text-sm text-stone-200">
                  Acknowledge background assembly interruptions twice without losing thread state.
                </p>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setGymDistractorCount((c) => c + 1)}
                    className="px-4 py-2 rounded-lg bg-[#241c15] hover:bg-[#2e241b] border border-[#382b20] text-xs font-medium text-amber-200 cursor-pointer"
                  >
                    Acknowledge Assembly Cue ({gymDistractorCount} / 2)
                  </button>
                  <span className="text-xs font-mono tabular-nums text-stone-400">
                    {gymDistractorCount >= 2 ? "Threshold Met" : "Pending"}
                  </span>
                </div>
              </div>
            </div>
          )}

          {gymResult && (
            <div className="p-5 rounded-xl bg-[#130f0c] border border-[#2b2118] flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-base font-serif font-semibold text-amber-200">
                  Result: {gymResult.score} / {gymResult.total} Verified · Time: {gymResult.latencySec}s
                </div>
                <p className="text-sm text-stone-300">{gymResult.feedback}</p>
              </div>
              <button
                type="button"
                onClick={startAvadhanaRound}
                className="px-3.5 py-2 rounded-lg bg-[#241c15] hover:bg-[#2e241b] text-xs text-stone-200 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry Round</span>
              </button>
            </div>
          )}
        </section>
      )}

      {/* =================================================================== */}
      {/* TAB 4: 18 VIDYASTHANAS & COMPLETE 64 KALAS TAXONOMY                 */}
      {/* =================================================================== */}
      {activeSubTab === "vidyas_kalas" && (
        <div className="space-y-8">
          {/* Section A: 18 Vidyasthanas */}
          <section className="bg-[#18130f] border border-[#2e241b] rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#292018] pb-4">
              <div>
                <h2 className="text-xl font-serif font-bold text-amber-100">
                  Chaturdasha / Ashtadasha Vidyasthana (18 Branches of Knowledge)
                </h2>
                <p className="text-xs text-stone-400 mt-1">
                  Classical institutional knowledge taxonomy uniting Vedas, linguistic tools, logic, law, and applied sciences.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["All", "Veda (Shruti)", "Vedanga (Limbs)", "Upanga (Pillars)", "Upaveda (Applied)"].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setVidyaGroupFilter(g)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
                      vidyaGroupFilter === g
                        ? "bg-amber-600 text-stone-950 font-semibold"
                        : "bg-[#221b15] text-stone-300 hover:bg-[#2b221a]"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#2c2219] text-stone-400">
                    <th className="py-2.5 pr-3 font-medium">No.</th>
                    <th className="py-2.5 pr-3 font-medium">Tier</th>
                    <th className="py-2.5 pr-3 font-medium">Discipline</th>
                    <th className="py-2.5 pr-3 font-medium">Mnemonic Architecture</th>
                    <th className="py-2.5 font-medium">Societal Outcome</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#241c15]">
                  {filteredVidyasthanas.map((item) => (
                    <tr key={item.number} className="hover:bg-[#1e1712]">
                      <td className="py-3 pr-3 font-mono tabular-nums text-amber-400 align-top">
                        {item.number}
                      </td>
                      <td className="py-3 pr-3 text-stone-400 align-top whitespace-nowrap">
                        {item.group}
                      </td>
                      <td className="py-3 pr-3 align-top">
                        <div className="font-serif font-semibold text-stone-100">{item.name}</div>
                        <div className="text-xs font-serif text-amber-300/80">{item.sanskrit}</div>
                        <div className="text-xs text-stone-400 mt-0.5">{item.scope}</div>
                      </td>
                      <td className="py-3 pr-3 text-stone-300 align-top">{item.memoryTechnique}</td>
                      <td className="py-3 text-stone-300 align-top">{item.societalOutcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section B: Complete 64 Kalas (Chatushashti Kalas) */}
          <section className="bg-[#18130f] border border-[#2e241b] rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#292018] pb-4">
              <div>
                <h2 className="text-xl font-serif font-bold text-amber-100">
                  Complete Chatushashti (64) Kalas · Practical Vedic Life Skills
                </h2>
                <p className="text-xs text-stone-400 mt-1">
                  All 64 attested vocational STEM, civic, diplomatic, medical, acoustic, and artistic skills transmitted through Shreni apprenticeships and Gurukulas.
                </p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={kalaSearch}
                  onChange={(e) => setKalaSearch(e.target.value)}
                  placeholder="Search 64 Kalas (metallurgy, vastu, memory...)"
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#120e0b] border border-[#32271d] text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                "All",
                "Material & Engineering STEM",
                "Civic Strategy & Logic",
                "Health, Botanical & Culinary",
                "Acoustic & Literary Memory",
                "Architecture, Craft & Design",
                "Social Diplomacy & Movement"
              ].map((domain) => (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setKalaDomainFilter(domain)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
                    kalaDomainFilter === domain
                      ? "bg-amber-600 text-stone-950 font-semibold"
                      : "bg-[#221b15] text-stone-300 hover:bg-[#2b221a]"
                  }`}
                >
                  {domain}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 max-h-[480px] overflow-y-auto divide-y divide-[#241c15] border border-[#281f17] rounded-xl bg-[#130f0c]">
                {filteredKalas.map((kala) => {
                  const active = selectedKala.id === kala.id;
                  return (
                    <button
                      key={kala.id}
                      type="button"
                      onClick={() => setSelectedKala(kala)}
                      className={`w-full text-left px-4 py-3 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                        active ? "bg-[#251c14] text-amber-100" : "hover:bg-[#1c1611] text-stone-300"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-xs tabular-nums text-amber-400 pt-0.5 w-6">
                          {String(kala.id).padStart(2, "0")}
                        </span>
                        <div>
                          <div className="text-sm font-serif font-semibold text-stone-100">
                            {kala.name}
                          </div>
                          <div className="text-xs text-stone-400 mt-0.5">
                            {kala.sanskrit} · {kala.domain}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
                {filteredKalas.length === 0 && (
                  <div className="p-6 text-center text-xs text-stone-400">
                    No life skills matched your search filter.
                  </div>
                )}
              </div>

              {/* Detail Spotlight Panel */}
              <div className="lg:col-span-5 bg-[#130f0c] border border-[#281f17] rounded-xl p-5 space-y-4 h-fit">
                <div className="text-xs font-mono tabular-nums text-amber-400">
                  Kala {String(selectedKala.id).padStart(2, "0")} of 64 · {selectedKala.domain}
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-[#f7eedc]">
                    {selectedKala.name}
                  </h3>
                  <div className="text-base font-serif text-amber-300 mt-1">
                    {selectedKala.sanskrit}
                  </div>
                </div>
                <div className="space-y-1.5 border-t border-[#261d15] pt-3">
                  <div className="text-xs font-semibold text-stone-400">
                    Applied Societal Life Skill
                  </div>
                  <p className="text-sm text-stone-200 leading-relaxed">
                    {selectedKala.lifeSkillApplication}
                  </p>
                </div>
                <div className="space-y-1 border-t border-[#261d15] pt-3">
                  <div className="text-xs font-semibold text-stone-400">
                    Classical Repository Reference
                  </div>
                  <p className="text-xs text-amber-300">{selectedKala.classicalReference}</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 5: WORKFLOW STAGES, SAMAVARTANA STANDARDS & DAILY PRACTICE      */}
      {/* =================================================================== */}
      {activeSubTab === "workflow_standards" && (
        <div className="space-y-6">
          {/* 5-Stage Lifecycle Pipeline */}
          <section className="bg-[#18130f] border border-[#2e241b] rounded-2xl p-6 space-y-5">
            <div className="border-b border-[#292018] pb-3">
              <h2 className="text-xl font-serif font-bold text-amber-100">
                5-Stage Educational &amp; Civilizational Memory Workflow
              </h2>
              <p className="text-xs text-stone-400 mt-1">
                End-to-end human capacity pipeline converting childhood neural plasticity into intergenerational societal stewardship.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {SOCIETY_WORKFLOW_STAGES.map((stage) => (
                <div
                  key={stage.stageNumber}
                  className="p-4 rounded-xl bg-[#130f0c] border border-[#281f17] flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="text-xs font-mono tabular-nums text-amber-400">
                      Stage {stage.stageNumber} · {stage.ashramaPhase}
                    </div>
                    <h3 className="text-sm font-serif font-bold text-stone-100 leading-snug">
                      {stage.name}
                    </h3>
                    <div className="text-xs font-serif text-amber-300/80">{stage.sanskrit}</div>
                    <p className="text-xs text-stone-300 leading-relaxed">{stage.objective}</p>
                  </div>

                  <div className="pt-2 border-t border-[#241c15] space-y-1.5 text-xs">
                    <div className="text-stone-400">
                      <strong className="text-stone-200">Gate:</strong> {stage.verificationGate}
                    </div>
                    <div className="text-amber-300">
                      <strong>Output:</strong> {stage.societalOutput}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Taittiriya Shiksha Valli Civic Standards */}
            <section className="lg:col-span-7 bg-[#18130f] border border-[#2e241b] rounded-2xl p-6 space-y-4">
              <div className="border-b border-[#292018] pb-3">
                <h2 className="text-lg font-serif font-bold text-amber-100">
                  Taittiriya Upanishad (Shiksha Valli 1.11) Samavartana Civic Standards
                </h2>
                <p className="text-xs text-stone-400 mt-1">
                  The canonical graduation charter binding individual memory competence to ethical citizenship.
                </p>
              </div>

              <div className="divide-y divide-[#251d15]">
                {SAMAVARTANA_STANDARDS.map((std) => (
                  <div key={std.code} className="py-4 first:pt-1 last:pb-1 space-y-2">
                    <div className="text-xs text-stone-400">
                      <span className="font-mono text-amber-400">{std.code}</span> · {std.sourceRef}
                    </div>
                    <div className="text-base font-serif font-semibold text-amber-100">
                      {std.sanskrit}
                    </div>
                    <div className="text-xs font-mono text-stone-400">{std.iast}</div>
                    <p className="text-sm text-stone-200">{std.translation}</p>
                    <div className="text-xs text-amber-300">Civic Standard: {std.civicPrinciple}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Daily Pancha Mahayajna & Svadhyaya Protocol Tracker */}
            <section className="lg:col-span-5 bg-[#18130f] border border-[#2e241b] rounded-2xl p-6 space-y-4 h-fit">
              <div className="border-b border-[#292018] pb-3">
                <h2 className="text-lg font-serif font-bold text-amber-100">
                  Daily Pancha Mahayajna Practice Log
                </h2>
                <p className="text-xs text-stone-400 mt-1">
                  Daily citizen obligations sustaining collective memory, hospitality, and ecology.
                </p>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    key: "brahma",
                    title: "01. Brahma Yajna (Svadhyaya)",
                    desc: "Daily oral recitation and active study keeping scriptural memory alive."
                  },
                  {
                    key: "deva",
                    title: "02. Deva Yajna",
                    desc: "Reverence toward elemental forces (fire, air, water, solar cycle)."
                  },
                  {
                    key: "pitru",
                    title: "03. Pitru Yajna",
                    desc: "Gratitude and remembrance for parents, elders, and scholarly lineages."
                  },
                  {
                    key: "manushya",
                    title: "04. Manushya Yajna (Atithi Devo Bhava)",
                    desc: "Providing unconditional meal, shelter, or counsel to guests and travelers."
                  },
                  {
                    key: "bhuta",
                    title: "05. Bhuta Yajna",
                    desc: "Nourishing birds, cattle, soil flora, and non-human ecosystems before dining."
                  }
                ].map((item) => {
                  const checked = !!dailyPracticeChecks[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => toggleDailyPractice(item.key)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex items-start gap-3 ${
                        checked
                          ? "bg-[#221b14] border-amber-600/60 text-amber-100"
                          : "bg-[#130f0c] border-[#281f17] text-stone-300 hover:bg-[#1c1611]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                          checked
                            ? "bg-amber-600 border-amber-500 text-stone-950"
                            : "border-stone-600"
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" />}
                      </span>
                      <div>
                        <div className="text-sm font-serif font-semibold">{item.title}</div>
                        <div className="text-xs text-stone-400 mt-0.5">{item.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 6: PUBLIC REPOSITORIES, LIVE RESEARCH & FIRESTORE SYNC          */}
      {/* =================================================================== */}
      {activeSubTab === "repositories_research" && (
        <div className="space-y-6">
          {/* Live Grounded Repository Research Engine */}
          <section className="bg-[#18130f] border border-[#2e241b] rounded-2xl p-6 space-y-4">
            <div className="border-b border-[#292018] pb-3">
              <h2 className="text-xl font-serif font-bold text-amber-100">
                Live Online Public Repository Deep Research
              </h2>
              <p className="text-xs text-stone-400 mt-1">
                Query Google-grounded public archives (Vedic Heritage Portal, IGNCA, BORI, IKS Division, neuroscience journals) on any Vedic memory or civic skill topic.
              </p>
            </div>

            <form onSubmit={handleRunLiveResearch} className="flex flex-col md:flex-row gap-3">
              <input
                type="text"
                value={researchQuery}
                onChange={(e) => setResearchQuery(e.target.value)}
                placeholder="Enter topic (e.g. 'Shreni guild economy', 'Ghana Patha MRI neuroscience', 'Katapayadi')..."
                className="flex-1 px-3.5 py-2 rounded-lg bg-[#120e0b] border border-[#32271d] text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
              />
              <select
                value={researchFocus}
                onChange={(e) => setResearchFocus(e.target.value)}
                className="px-3 py-2 rounded-lg bg-[#120e0b] border border-[#32271d] text-xs text-stone-200 focus:outline-none focus:border-amber-500"
              >
                <option value="All Vedic Memory & Civic Systems">All Vedic Memory &amp; Civic Systems</option>
                <option value="Oral Transmission & Ashta Vikriti">Oral Transmission &amp; Ashta Vikriti</option>
                <option value="64 Kalas & Shreni Guilds">64 Kalas &amp; Shreni Guilds</option>
                <option value="Sabha, Samiti & Taittiriya Civic Ethics">Sabha, Samiti &amp; Civic Ethics</option>
              </select>
              <button
                type="submit"
                disabled={isResearchLoading}
                className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isResearchLoading ? "animate-spin" : ""}`} />
                <span>{isResearchLoading ? "Searching..." : "Search Public Repositories"}</span>
              </button>
            </form>

            {researchError && (
              <div className="p-3.5 rounded-xl bg-[#241411] border border-red-900/60 text-xs text-red-200">
                {researchError}
              </div>
            )}

            {researchResult && (
              <div className="p-5 rounded-xl bg-[#130f0c] border border-[#2a2018] space-y-4">
                <div>
                  <div className="text-xs font-mono text-amber-400">
                    {researchResult.report.sanskritTerm} · Grounded Research Brief
                  </div>
                  <h3 className="text-xl font-serif font-bold text-amber-100 mt-0.5">
                    {researchResult.report.title}
                  </h3>
                </div>

                <p className="text-sm text-stone-200 leading-relaxed max-w-prose">
                  {researchResult.report.executiveSummary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#18130f] border border-[#281f17] space-y-1.5">
                    <div className="text-xs font-semibold text-amber-300">
                      Cognitive &amp; Memory Mechanism
                    </div>
                    <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                      {researchResult.report.memoryAndCognitiveMechanism}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#18130f] border border-[#281f17] space-y-1.5">
                    <div className="text-xs font-semibold text-amber-300">
                      Modern Scientific &amp; Institutional Validation
                    </div>
                    <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                      {researchResult.report.modernScientificAndInstitutionalParallels}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-stone-400">Societal Workflow</div>
                    <ul className="space-y-1 text-xs text-stone-300">
                      {researchResult.report.societalWorkflow.map((w, i) => (
                        <li key={i}>• {w}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-stone-400">Textual Provenance</div>
                    <ul className="space-y-1 text-xs text-stone-300">
                      {researchResult.report.textualProvenance.map((p, i) => (
                        <li key={i}>• {p}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {researchResult.sources.length > 0 && (
                  <div className="pt-3 border-t border-[#261d15] space-y-1.5">
                    <div className="text-xs font-semibold text-stone-400">
                      Verified Web Sources
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs">
                      {researchResult.sources.map((src, i) => (
                        <a
                          key={i}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 underline underline-offset-2"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span className="truncate max-w-xs">{src.title}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Cloud Firestore & Export Controls */}
          <section className="bg-[#18130f] border border-[#2e241b] rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-serif font-semibold text-amber-100">
                Export &amp; Sync Complete Dataset (64 Kalas &amp; 18 Vidyasthanas)
              </h3>
              <p className="text-xs text-stone-400">
                {cloudSaveFeedback || syncMessage}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => exportToCsv(buildSpreadsheetDataset().sheets[0], "vedic_64_kalas.csv")}
                className="px-3.5 py-2 rounded-lg bg-[#221b15] hover:bg-[#2c231b] border border-[#32271d] text-xs font-medium text-stone-200 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download CSV</span>
              </button>
              <button
                type="button"
                onClick={() => exportToExcel(buildSpreadsheetDataset(), "vedic_memory_society_corpus")}
                className="px-3.5 py-2 rounded-lg bg-[#221b15] hover:bg-[#2c231b] border border-[#32271d] text-xs font-medium text-stone-200 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Excel</span>
              </button>
              <button
                type="button"
                onClick={handleSaveToFirestore}
                className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Database className="w-3.5 h-3.5" />
                <span>Save to Cloud Firestore</span>
              </button>
            </div>
          </section>

          {/* Directory of Verified Public Repositories */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PUBLIC_REPOSITORIES.map((repo) => (
              <div
                key={repo.id}
                className="bg-[#18130f] border border-[#2e241b] rounded-2xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="text-xs text-amber-400">{repo.institution}</div>
                  <h3 className="text-lg font-serif font-semibold text-[#f7eedc]">
                    {repo.archiveName}
                  </h3>
                  <div className="text-xs text-stone-400">{repo.location}</div>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                    {repo.collectionFocus}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#261d15] space-y-2">
                  <div className="text-xs text-stone-400">
                    {repo.standardsHosted.join(" · ")}
                  </div>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200 underline underline-offset-2"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Public Repository</span>
                  </a>
                </div>
              </div>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}
