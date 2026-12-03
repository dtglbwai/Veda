import React, { useState, useMemo, useEffect } from "react";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  Download,
  Flame,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Sun,
  Volume2,
  VolumeX
} from "lucide-react";
import {
  ENRICHED_SHODASHA_SAMSKARAS,
  SAMSKAR_PHILOSOPHY_PILLARS,
  SAMANYA_PRAKARANA_STEPS,
  GRIHYA_SUTRA_CONCORDANCE
} from "../data/sanskarsEnrichedData";
import { SanskarItem, SanskarStage } from "../types/sanskarAndDevataTypes";
import { sacredAudio } from "../utils/sankalpaGenerator";
import { useFirebase } from "../context/FirebaseContext";
import { FirebaseSpreadsheetDoc } from "../types/spreadsheet";

type StudioSubTab =
  | "explorer"
  | "philosophy"
  | "samanya"
  | "concordance"
  | "sankalpa"
  | "journal";

type JournalStatus = "upcoming" | "scheduled" | "completed";

interface SanskarJournalEntry {
  status: JournalStatus;
  personName: string;
  dateOrTithi: string;
  nakshatra: string;
  notes: string;
}

const JOURNAL_STORAGE_KEY = "granth_shodasha_sanskar_journal_v1";
const SAMAGRI_STORAGE_KEY = "granth_shodasha_samagri_checks_v1";

interface ShodashaSanskarStudioProps {
  embedded?: boolean;
}

export default function ShodashaSanskarStudio({ embedded = false }: ShodashaSanskarStudioProps) {
  const [subTab, setSubTab] = useState<StudioSubTab>("explorer");
  const [stageFilter, setStageFilter] = useState<"all" | SanskarStage>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(ENRICHED_SHODASHA_SAMSKARAS[0].id);

  // Samanya Prakarana filter
  const [samanyaPhase, setSamanyaPhase] = useState<"all" | "purvanga" | "pradhana_agni" | "uttaranga">("all");

  // Concordance search
  const [concordanceSearch, setConcordanceSearch] = useState("");

  // Audio & clipboard state
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isReciting, setIsReciting] = useState(false);

  // Samagri checklist persisted per sanskar
  const [checkedSamagri, setCheckedSamagri] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(SAMAGRI_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SAMAGRI_STORAGE_KEY, JSON.stringify(checkedSamagri));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedSamagri]);

  // Family Milestone Journal
  const [journal, setJournal] = useState<Record<string, SanskarJournalEntry>>(() => {
    try {
      const raw = localStorage.getItem(JOURNAL_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(journal));
    } catch {
      // Ignore storage quota errors
    }
  }, [journal]);

  const { saveSpreadsheetToFirestore, user, loginWithGoogle } = useFirebase();
  const [cloudSaveMessage, setCloudSaveMessage] = useState<string | null>(null);

  // Sankalpa Builder state
  const [sankalpaSanskarId, setSankalpaSanskarId] = useState<string>("namakarana");
  const [sankalpaForm, setSankalpaForm] = useState({
    samvat: "२०८३ (2083)",
    ayana: "उत्तरायणे",
    ritu: "वसन्त",
    masa: "वैशाख",
    paksha: "शुक्लपक्षे",
    tithi: "पञ्चम्याम्",
    vasara: "गुरुवासरे",
    nakshatra: "पुष्य",
    place: "भारतवर्षे पुण्यदेशे",
    gotra: "काश्यप",
    yajamana: "धर्मपाल शर्मा",
    recipientName: "आयुष्मान् बालकः"
  });

  const filteredSanskars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ENRICHED_SHODASHA_SAMSKARAS.filter((item) => {
      const matchesStage = stageFilter === "all" || item.stage === stageFilter;
      if (!matchesStage) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.sanskritName.toLowerCase().includes(q) ||
        (item.hindiTitle && item.hindiTitle.toLowerCase().includes(q)) ||
        item.scripturalAuthority.toLowerCase().includes(q) ||
        item.overview.toLowerCase().includes(q) ||
        item.mantras.some(
          (m) =>
            m.title.toLowerCase().includes(q) ||
            m.sanskrit.toLowerCase().includes(q) ||
            m.meaning.toLowerCase().includes(q)
        )
      );
    });
  }, [stageFilter, searchQuery]);

  const activeSanskar: SanskarItem = useMemo(() => {
    return (
      ENRICHED_SHODASHA_SAMSKARAS.find((s) => s.id === selectedId) ||
      filteredSanskars[0] ||
      ENRICHED_SHODASHA_SAMSKARAS[0]
    );
  }, [selectedId, filteredSanskars]);

  const activeIndex = ENRICHED_SHODASHA_SAMSKARAS.findIndex((s) => s.id === activeSanskar.id);
  const prevSanskar = activeIndex > 0 ? ENRICHED_SHODASHA_SAMSKARAS[activeIndex - 1] : null;
  const nextSanskar =
    activeIndex >= 0 && activeIndex < ENRICHED_SHODASHA_SAMSKARAS.length - 1
      ? ENRICHED_SHODASHA_SAMSKARAS[activeIndex + 1]
      : null;

  const samagriItems = useMemo(() => {
    if (activeSanskar.samagriDetailed && activeSanskar.samagriDetailed.length > 0) {
      return activeSanskar.samagriDetailed;
    }
    return activeSanskar.essentialSamagri.map((name) => ({
      item: name,
      quantity: "As required",
      symbolism: "Prescribed in Grihya Paddhati"
    }));
  }, [activeSanskar]);

  const checkedCountForActive = samagriItems.filter(
    (_, idx) => checkedSamagri[`${activeSanskar.id}::${idx}`]
  ).length;

  const handleToggleSamagri = (sanskarId: string, idx: number) => {
    const key = `${sanskarId}::${idx}`;
    setCheckedSamagri((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleResetSamagri = (sanskarId: string) => {
    setCheckedSamagri((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${sanskarId}::`)) delete next[k];
      });
      return next;
    });
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleRecite = (text: string) => {
    setIsReciting(true);
    sacredAudio.playTempleBell();
    sacredAudio.speakMantra(text, 0.82);
    setTimeout(() => setIsReciting(false), 6000);
  };

  const handleStopRecite = () => {
    sacredAudio.stopSpeech();
    setIsReciting(false);
  };

  const updateJournalEntry = (id: string, patch: Partial<SanskarJournalEntry>) => {
    setJournal((prev) => {
      const existing: SanskarJournalEntry = prev[id] || {
        status: "upcoming",
        personName: "",
        dateOrTithi: "",
        nakshatra: "",
        notes: ""
      };
      return {
        ...prev,
        [id]: { ...existing, ...patch }
      };
    });
  };

  const completedJournalCount = ENRICHED_SHODASHA_SAMSKARAS.filter(
    (s) => journal[s.id]?.status === "completed"
  ).length;
  const scheduledJournalCount = ENRICHED_SHODASHA_SAMSKARAS.filter(
    (s) => journal[s.id]?.status === "scheduled"
  ).length;

  const handleExportJournalCsv = () => {
    const headers = [
      "Number",
      "Sanskar",
      "Sanskrit",
      "Stage",
      "Status",
      "Family Member",
      "Date / Tithi",
      "Nakshatra",
      "Notes"
    ];
    const rows = ENRICHED_SHODASHA_SAMSKARAS.map((s) => {
      const entry = journal[s.id];
      return [
        s.canonicalNumber,
        `"${s.name.replace(/"/g, '""')}"`,
        `"${s.sanskritName.replace(/"/g, '""')}"`,
        `"${s.stage}"`,
        `"${entry?.status || "upcoming"}"`,
        `"${(entry?.personName || "").replace(/"/g, '""')}"`,
        `"${(entry?.dateOrTithi || "").replace(/"/g, '""')}"`,
        `"${(entry?.nakshatra || "").replace(/"/g, '""')}"`,
        `"${(entry?.notes || "").replace(/"/g, '""')}"`
      ].join(",");
    });
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shodasha_sanskars_family_journal.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveJournalToFirestore = async () => {
    const docData: FirebaseSpreadsheetDoc = {
      id: `shodasha-sanskars-journal-${user?.uid || "local"}`,
      title: "16 Shodasha Sanskars Family Ledger",
      description: "Personal and family lifecycle record of the 16 Vedic Sanskars with Tithi, Nakshatra, and Sankalpa notes.",
      category: "Vedic Scriptures",
      tags: ["Shodasha Sanskars", "16 Sanskars", "Vedic Lifecycle"],
      rowCount: ENRICHED_SHODASHA_SAMSKARAS.length,
      columnCount: 7,
      createdBy: user?.uid || "guest_scholar",
      authorName: user?.displayName || user?.email || "Vedic Householder",
      isPublic: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      syncStatus: "synced",
      sheets: [
        {
          id: "sheet-16-sanskars",
          name: "16 Sanskars",
          description: "Canonical 16 Vedic Sacraments Status Ledger",
          columns: [
            { key: "number", label: "#", type: "number", width: 60 },
            { key: "sanskar", label: "Sanskara", type: "string", width: 220 },
            { key: "sanskrit", label: "संस्कृत", type: "sanskrit", width: 180 },
            { key: "status", label: "Status", type: "string", width: 110 },
            { key: "person", label: "Recipient", type: "string", width: 150 },
            { key: "tithi", label: "Date / Tithi", type: "string", width: 150 },
            { key: "notes", label: "Notes", type: "string", width: 260 }
          ],
          rows: ENRICHED_SHODASHA_SAMSKARAS.map((s) => {
            const entry = journal[s.id];
            return {
              number: s.canonicalNumber,
              sanskar: s.name,
              sanskrit: s.sanskritName,
              status: entry?.status || "upcoming",
              person: entry?.personName || "-",
              tithi: entry?.dateOrTithi ? `${entry.dateOrTithi} (${entry.nakshatra || "-"})` : "-",
              notes: entry?.notes || "-"
            };
          })
        }
      ]
    };

    const ok = await saveSpreadsheetToFirestore(docData);
    setCloudSaveMessage(
      ok
        ? user
          ? "Saved to your Cloud Firestore workspace."
          : "Saved locally (sign in with Google to sync across devices)."
        : "Saved locally in browser workspace."
    );
    setTimeout(() => setCloudSaveMessage(null), 4000);
  };

  const sankalpaTargetSanskar =
    ENRICHED_SHODASHA_SAMSKARAS.find((s) => s.id === sankalpaSanskarId) || ENRICHED_SHODASHA_SAMSKARAS[0];

  const generatedSankalpa = useMemo(() => {
    const targetSanskritName = sankalpaTargetSanskar.sanskritName.replace(/\s*संस्कार.*$/, "");
    const sanskrit = `ॐ विष्णुर्विष्णुर्विष्णुः । ॐ नमः परमात्मने श्रीपुराणपुरुषोत्तमस्य श्रीविष्णोराज्ञया प्रवर्त्तमानस्य अद्य श्रीब्रह्मणो द्वितीये परार्धे श्वेतवाराहकल्पे वैवस्वतमन्वन्तरे अष्टाविंशतितमे कलियुगे कलिप्रथमचरणे, जम्बूद्वीपे ${sankalpaForm.place}, विक्रम संवत्सरे ${sankalpaForm.samvat}, श्रीसूर्ये ${sankalpaForm.ayana}, ${sankalpaForm.ritu} ऋतौ, महामाङ्गल्यप्रदे ${sankalpaForm.masa} मासे, ${sankalpaForm.paksha}, ${sankalpaForm.tithi} तिथौ, ${sankalpaForm.vasara}, ${sankalpaForm.nakshatra} नक्षत्रे, ${sankalpaForm.gotra}-गोत्रोत्पन्नः ${sankalpaForm.yajamana}, मम सपरिवारस्य (${sankalpaForm.recipientName} निमित्तम्) बैजिक-गार्भिक-समस्त-दोष-निवृत्तये, सद्गुण-आयुः-आरोग्य-मेधा-धर्म-अर्थ-काम-मोक्ष-सिद्ध्यर्थं श्रीपरमेश्वरप्रीत्यर्थं च "${targetSanskritName} संस्कारम्" यथाज्ञानं यथाशक्ति वेदोक्तविधिना अहं करिष्ये ॥ ॐ तत्सत् ॥`;

    const transliteration = `om viṣṇurviṣṇurviṣṇuḥ | adya śrībrahmaṇo dvitīye parārdhe śvetavārāhakalpe vaivasvatamanvantare kaliyuge prathamacaraṇe, jambūdvīpe ${sankalpaForm.place}, vikrama saṁvatsare ${sankalpaForm.samvat}, ${sankalpaForm.ayana}, ${sankalpaForm.ritu} ṛtau, ${sankalpaForm.masa} māse, ${sankalpaForm.paksha}, ${sankalpaForm.tithi} tithau, ${sankalpaForm.vasara}, ${sankalpaForm.nakshatra} nakṣatre, ${sankalpaForm.gotra}-gotrotpannaḥ ${sankalpaForm.yajamana} (${sankalpaForm.recipientName} nimittam), "${sankalpaTargetSanskar.name}" vedoktavidhinā ahaṁ kariṣye || om tatsat ||`;

    const english = `Invoking the Supreme Lord Vishnu across cosmic time (Shveta-Varaha Kalpa, Vaivasvata Manvantara, Kaliyuga), in the sacred realm of ${sankalpaForm.place}, during Vikram Samvat ${sankalpaForm.samvat}, ${sankalpaForm.ayana}, ${sankalpaForm.ritu} season, month of ${sankalpaForm.masa}, ${sankalpaForm.paksha}, on ${sankalpaForm.tithi}, ${sankalpaForm.vasara}, under ${sankalpaForm.nakshatra} Nakshatra: I, belonging to the ${sankalpaForm.gotra} Gotra, named ${sankalpaForm.yajamana}, on behalf of ${sankalpaForm.recipientName}, for the eradication of congenital and karmic impurities (Doshapanayana) and the infusion of vitality, wisdom, longevity, and spiritual merit (Gunadhana), solemnly resolve to perform the ${sankalpaTargetSanskar.name} according to the Vedic Grihya-Sutra ordinances. Om Tat Sat.`;

    return { sanskrit, transliteration, english };
  }, [sankalpaTargetSanskar, sankalpaForm]);

  const filteredSamanyaSteps = useMemo(() => {
    if (samanyaPhase === "all") return SAMANYA_PRAKARANA_STEPS;
    return SAMANYA_PRAKARANA_STEPS.filter((step) => step.phase === samanyaPhase);
  }, [samanyaPhase]);

  const filteredConcordance = useMemo(() => {
    const q = concordanceSearch.trim().toLowerCase();
    if (!q) return GRIHYA_SUTRA_CONCORDANCE;
    return GRIHYA_SUTRA_CONCORDANCE.filter(
      (row) =>
        row.name.toLowerCase().includes(q) ||
        row.sanskrit.toLowerCase().includes(q) ||
        row.paraskaraShuklaYajur.toLowerCase().includes(q) ||
        row.ashvalayanaRig.toLowerCase().includes(q) ||
        row.apastambaKrishnaYajur.toLowerCase().includes(q)
    );
  }, [concordanceSearch]);

  return (
    <div className={embedded ? "space-y-6" : "max-w-[1360px] mx-auto px-4 md:px-8 py-6 md:py-10 space-y-8 text-stone-100"}>
      {/* ================= EDITORIAL HEADER ================= */}
      {!embedded && (
        <header className="border-b border-[#2e241b] pb-6 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="text-xs tracking-widest uppercase text-amber-400/90 font-medium">
                Sanatan Dharma Lifecycle Corpus · Paraskara, Ashvalayana, Vyasa &amp; Gautama Sutras
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-amber-100 leading-tight text-balance">
                षोडश संस्काराः — The 16 Vedic Sanskars
              </h1>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-2xl">
                Complete canonical exposition of the sixteen Vedic sacraments from conscious conception (Garbhadhana) to the final offering into Agni (Antyeshti), including original Mantras, Hindi &amp; English Bhavartha, Astrological Muhurtas, Grihya-Sutra branches, and practical ritual checklists.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => sacredAudio.playOmDrone()}
                className="px-3.5 py-2 rounded-lg bg-[#1d1712] hover:bg-[#282019] border border-[#3a2e23] text-amber-200 text-xs font-medium flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
              >
                <Volume2 className="w-4 h-4 text-amber-400" />
                108Hz Om
              </button>
              <button
                type="button"
                onClick={() => sacredAudio.playTempleBell()}
                className="px-3.5 py-2 rounded-lg bg-[#1d1712] hover:bg-[#282019] border border-[#3a2e23] text-amber-200 text-xs font-medium flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                528Hz Ghanta
              </button>
              {isReciting && (
                <button
                  type="button"
                  onClick={handleStopRecite}
                  className="px-3.5 py-2 rounded-lg bg-red-950/60 hover:bg-red-900/70 border border-red-800/60 text-red-200 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  <VolumeX className="w-4 h-4" />
                  Stop Voice
                </button>
              )}
            </div>
          </div>
        </header>
      )}

      {/* ================= SUB-NAVIGATION SEGMENTED BAR ================= */}
      <nav aria-label="16 Sanskars Studio Sections" className="flex flex-wrap items-center gap-1.5 border-b border-[#2e241b] pb-3">
        {[
          { id: "explorer", label: "16 Sanskars Explorer", count: "01–16" },
          { id: "philosophy", label: "Sanskar Mimamsa & Koshas", count: "Philosophy" },
          { id: "samanya", label: "Universal Paddhati (Samanya)", count: "12 Steps" },
          { id: "concordance", label: "Grihya Sutra Concordance", count: "6 Traditions" },
          { id: "sankalpa", label: "Sankalpa Builder", count: "Custom Vow" },
          { id: "journal", label: "Family Milestone Ledger", count: `${completedJournalCount}/16` }
        ].map((tab) => {
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id as StudioSubTab)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
                active
                  ? "bg-amber-600 text-stone-950 font-semibold"
                  : "bg-[#1b1612] hover:bg-[#241d18] text-stone-300 border border-[#2f261e]"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[11px] font-mono tabular-nums ${
                  active ? "text-stone-900" : "text-stone-400"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </nav>

      {/* ===================================================================== */}
      {/* VIEW 1: ALL 16 SANSKARS EXPLORER                                      */}
      {/* ===================================================================== */}
      {subTab === "explorer" && (
        <div className="space-y-6">
          {/* Filter & Search Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#191410] border border-[#2d241c] rounded-xl p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all", label: "All 16 Rites" },
                { id: "prenatal", label: "Prenatal (01–03)" },
                { id: "childhood", label: "Childhood (04–09)" },
                { id: "educational", label: "Educational (10–14)" },
                { id: "grihastha", label: "Grihastha (15)" },
                { id: "transcendent", label: "Antyeshti (16)" }
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setStageFilter(btn.id as "all" | SanskarStage)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    stageFilter === btn.id
                      ? "bg-amber-600 text-stone-950 font-semibold"
                      : "bg-[#231c16] hover:bg-[#2d241c] text-stone-300"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Sanskar, mantra, Grihya Sutra..."
                className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg pl-9 pr-3 py-2 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/70"
              />
            </div>
          </div>

          {/* 16-Rite Numbered Selector Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {filteredSanskars.map((item) => {
              const isSelected = activeSanskar.id === item.id;
              const isCompleted = journal[item.id]?.status === "completed";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`p-3 rounded-lg border text-left transition-colors flex flex-col justify-between min-h-[76px] ${
                    isSelected
                      ? "bg-[#2a2016] border-amber-500 text-amber-100"
                      : "bg-[#191410] hover:bg-[#221b15] border-[#2d241c] text-stone-300"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-stone-400">
                    <span className={isSelected ? "text-amber-400 font-semibold" : "text-stone-400"}>
                      {String(item.canonicalNumber).padStart(2, "0")}
                    </span>
                    {isCompleted && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                  </div>
                  <div className="mt-1.5">
                    <div className="text-xs font-semibold truncate text-stone-100">
                      {item.name.split(" (")[0]}
                    </div>
                    <div className="text-[11px] font-serif text-amber-300/80 truncate">
                      {item.sanskritName.replace(" संस्कार", "")}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {filteredSanskars.length === 0 && (
            <div className="bg-[#191410] border border-[#2d241c] rounded-xl p-8 text-center space-y-2">
              <p className="text-sm text-stone-300">No Sanskar matches "{searchQuery}" under the selected stage.</p>
              <button
                type="button"
                onClick={() => {
                  setStageFilter("all");
                  setSearchQuery("");
                }}
                className="px-4 py-2 rounded-lg bg-amber-600 text-stone-950 text-xs font-semibold"
              >
                Reset Filter
              </button>
            </div>
          )}

          {/* Deep-Dive Manuscript Dossier */}
          {activeSanskar && (
            <article className="bg-[#191410] border border-[#2d241c] rounded-2xl p-6 md:p-8 space-y-8">
              {/* Top Dossier Header */}
              <div className="border-b border-[#2d241c] pb-6 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-amber-400/90 font-medium">
                    <span className="font-mono tabular-nums">
                      Sanskara {String(activeSanskar.canonicalNumber).padStart(2, "0")} of 16
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSanskar.stageLabel}</span>
                    {activeSanskar.ashramaAndPurushartha && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-stone-300">{activeSanskar.ashramaAndPurushartha}</span>
                      </>
                    )}
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-amber-100 text-balance">
                    {activeSanskar.name}
                  </h2>

                  <div className="text-base sm:text-lg font-serif text-amber-300/90">
                    {activeSanskar.hindiTitle || activeSanskar.sanskritName}
                  </div>

                  {activeSanskar.etymology && (
                    <p className="text-xs sm:text-sm text-stone-300 leading-relaxed pt-1">
                      <span className="text-amber-400 font-medium">Vyutpatti (Etymology): </span>
                      {activeSanskar.etymology}
                    </p>
                  )}
                </div>

                {/* Prev / Next Navigation + Authority */}
                <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={!prevSanskar}
                      onClick={() => prevSanskar && setSelectedId(prevSanskar.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#231c16] hover:bg-[#2d241c] disabled:opacity-40 disabled:pointer-events-none text-xs text-stone-200 flex items-center gap-1 whitespace-nowrap"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      {prevSanskar ? `${String(prevSanskar.canonicalNumber).padStart(2, "0")} Prev` : "Start"}
                    </button>
                    <button
                      type="button"
                      disabled={!nextSanskar}
                      onClick={() => nextSanskar && setSelectedId(nextSanskar.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#231c16] hover:bg-[#2d241c] disabled:opacity-40 disabled:pointer-events-none text-xs text-stone-200 flex items-center gap-1 whitespace-nowrap"
                    >
                      {nextSanskar ? `Next ${String(nextSanskar.canonicalNumber).padStart(2, "0")}` : "End"}
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-left lg:text-right text-xs text-stone-400 max-w-xs">
                    <div className="uppercase tracking-wider text-[10px] text-stone-500">Scriptural Authority</div>
                    <div className="text-stone-300">{activeSanskar.scripturalAuthority}</div>
                  </div>
                </div>
              </div>

              {/* Overview, Devatas & Muhurta */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-5">
                  <section className="space-y-2">
                    <h3 className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                      Overview &amp; Purpose
                    </h3>
                    <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-prose">
                      {activeSanskar.overview}
                    </p>
                  </section>

                  {activeSanskar.presidingDevatas && (
                    <section className="space-y-1.5 pt-2 border-t border-[#2d241c]">
                      <div className="text-xs uppercase tracking-widest text-stone-400">
                        Presiding Devatas &amp; Kosha Focus
                      </div>
                      <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                        {activeSanskar.presidingDevatas.join(" · ")}
                        {activeSanskar.koshaTarget ? ` — ${activeSanskar.koshaTarget}` : ""}
                      </p>
                    </section>
                  )}

                  <section className="space-y-2 pt-2 border-t border-[#2d241c]">
                    <h3 className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
                      Bio-Spiritual &amp; Ayurvedic Rationale
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                      {activeSanskar.bioSpiritualSignificance}
                    </p>
                    <p className="text-xs text-amber-300/90 leading-relaxed italic">
                      {activeSanskar.ayurvedicOrScientificInsight}
                    </p>
                  </section>
                </div>

                {/* Muhurta Determination Panel */}
                <div className="lg:col-span-5 bg-[#14100d] border border-[#2d241c] rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#2d241c] pb-3">
                    <h3 className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
                      <Sun className="w-4 h-4" /> Canonical Muhurta Rules
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setSankalpaSanskarId(activeSanskar.id);
                        setSubTab("sankalpa");
                      }}
                      className="text-xs text-amber-300 hover:text-amber-200 underline underline-offset-4 whitespace-nowrap"
                    >
                      Generate Sankalpa
                    </button>
                  </div>

                  <dl className="space-y-3 text-xs">
                    <div className="space-y-0.5">
                      <dt className="text-stone-400 font-medium">Recommended Timing</dt>
                      <dd className="text-stone-200 leading-relaxed">{activeSanskar.idealTime}</dd>
                    </div>
                    {activeSanskar.muhurtaSpec && (
                      <>
                        <div className="space-y-0.5 pt-2 border-t border-[#251d16]">
                          <dt className="text-stone-400 font-medium">Auspicious Nakshatras</dt>
                          <dd className="text-stone-200 leading-relaxed">{activeSanskar.muhurtaSpec.nakshatras}</dd>
                        </div>
                        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#251d16]">
                          <div>
                            <dt className="text-stone-400 font-medium">Tithis</dt>
                            <dd className="text-stone-200 leading-relaxed tabular-nums">{activeSanskar.muhurtaSpec.tithis}</dd>
                          </div>
                          <div>
                            <dt className="text-stone-400 font-medium">Varas (Weekdays)</dt>
                            <dd className="text-stone-200 leading-relaxed">{activeSanskar.muhurtaSpec.varas}</dd>
                          </div>
                        </div>
                        <div className="space-y-0.5 pt-2 border-t border-[#251d16]">
                          <dt className="text-stone-400 font-medium">Lagna &amp; Planetary Alignment</dt>
                          <dd className="text-stone-200 leading-relaxed">{activeSanskar.muhurtaSpec.lagnaNotes}</dd>
                        </div>
                        <div className="space-y-0.5 pt-2 border-t border-[#251d16]">
                          <dt className="text-amber-400/90 font-medium">Prohibited (Varjya)</dt>
                          <dd className="text-stone-300 leading-relaxed">{activeSanskar.muhurtaSpec.prohibited}</dd>
                        </div>
                      </>
                    )}
                  </dl>
                </div>
              </div>

              {/* Canonical Mantras Deck */}
              <section className="space-y-4 pt-4 border-t border-[#2d241c]">
                <h3 className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
                  <Flame className="w-4 h-4" /> Canonical Vedic Mantras &amp; Meanings
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {activeSanskar.mantras.map((mantra) => (
                    <div
                      key={mantra.id}
                      className="bg-[#14100d] border border-[#2f261e] rounded-xl p-5 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#251d16]">
                        <div>
                          <div className="text-sm font-semibold text-amber-200">{mantra.title}</div>
                          <div className="text-xs text-stone-400">{mantra.sourceText}</div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleRecite(mantra.sanskrit)}
                            className="px-3 py-1.5 rounded-md bg-[#241c15] hover:bg-[#30251c] text-amber-200 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap"
                          >
                            <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                            Recite
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopy(mantra.sanskrit, mantra.id)}
                            className="px-3 py-1.5 rounded-md bg-[#241c15] hover:bg-[#30251c] text-stone-200 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap"
                          >
                            {copiedId === mantra.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="font-serif text-base sm:text-lg text-amber-100 whitespace-pre-wrap leading-relaxed">
                        {mantra.sanskrit}
                      </div>

                      <div className="text-xs font-mono text-stone-400 whitespace-pre-wrap leading-relaxed">
                        {mantra.transliteration}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#251d16] text-xs sm:text-sm">
                        <div className="space-y-1">
                          <div className="text-[11px] uppercase tracking-wider text-amber-400/90 font-semibold">
                            English Exposition
                          </div>
                          <p className="text-stone-300 leading-relaxed">{mantra.meaning}</p>
                        </div>
                        {mantra.hindiMeaning && (
                          <div className="space-y-1">
                            <div className="text-[11px] uppercase tracking-wider text-amber-400/90 font-semibold">
                              हिन्दी भावार्थ
                            </div>
                            <p className="text-stone-200 leading-relaxed">{mantra.hindiMeaning}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Step-by-Step Procedure & Interactive Samagri Checklist */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-[#2d241c]">
                {/* Ritual Sequence */}
                <section className="space-y-3">
                  <h3 className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
                    <Compass className="w-4 h-4" /> Step-by-Step Ritual Sequence (क्रिया-क्रमः)
                  </h3>
                  <ol className="space-y-2.5">
                    {activeSanskar.ritualProcedure.map((step, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-3.5 rounded-lg bg-[#14100d] border border-[#282019] text-xs sm:text-sm text-stone-200 leading-relaxed"
                      >
                        <span className="font-mono tabular-nums text-amber-400 font-semibold shrink-0">
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* Interactive Samagri Checklist */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                      Samagri Checklist ({checkedCountForActive}/{samagriItems.length})
                    </h3>
                    {checkedCountForActive > 0 && (
                      <button
                        type="button"
                        onClick={() => handleResetSamagri(activeSanskar.id)}
                        className="text-xs text-stone-400 hover:text-stone-200 flex items-center gap-1"
                      >
                        <RotateCcw className="w-3 h-3" /> Reset
                      </button>
                    )}
                  </div>

                  <div className="space-y-2">
                    {samagriItems.map((samagri, idx) => {
                      const isChecked = !!checkedSamagri[`${activeSanskar.id}::${idx}`];
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleToggleSamagri(activeSanskar.id, idx)}
                          className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-start gap-3 ${
                            isChecked
                              ? "bg-[#1a2219] border-emerald-700/50 text-stone-200"
                              : "bg-[#14100d] hover:bg-[#1f1914] border-[#282019] text-stone-200"
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded border mt-0.5 flex items-center justify-center shrink-0 ${
                              isChecked
                                ? "bg-emerald-500 border-emerald-500 text-stone-950"
                                : "border-stone-500"
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3" />}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className={`text-xs sm:text-sm font-medium ${isChecked ? "line-through text-stone-400" : "text-stone-100"}`}>
                                {samagri.item}
                              </span>
                              <span className="text-[11px] font-mono tabular-nums text-amber-300/90">
                                {samagri.quantity}
                              </span>
                            </div>
                            <div className="text-xs text-stone-400 mt-0.5">{samagri.symbolism}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>

              {/* Grihya Sutra Shakha Variants & Vidhi-Nishedha */}
              {(activeSanskar.grihyaSutraVariants || activeSanskar.vidhiNishedha) && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-[#2d241c]">
                  {activeSanskar.grihyaSutraVariants && (
                    <section className="space-y-3">
                      <h3 className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                        Vedic Shakha &amp; Grihya-Sutra Variants
                      </h3>
                      <div className="space-y-2.5">
                        {activeSanskar.grihyaSutraVariants.map((variant, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 rounded-lg bg-[#14100d] border border-[#282019] space-y-1"
                          >
                            <div className="text-xs font-semibold text-amber-200">
                              {variant.tradition} · <span className="text-stone-400 font-normal">{variant.reference}</span>
                            </div>
                            <p className="text-xs text-stone-300 leading-relaxed">
                              {variant.distinguishingPractice}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {activeSanskar.vidhiNishedha && (
                    <section className="space-y-3">
                      <h3 className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                        Vidhi &amp; Nishedha (Essential Observances &amp; Cautions)
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-4 rounded-lg bg-[#14100d] border border-[#282019] space-y-2">
                          <div className="text-xs font-semibold text-emerald-400">Vidhi (Do)</div>
                          <ul className="space-y-1.5 text-xs text-stone-300 leading-relaxed">
                            {activeSanskar.vidhiNishedha.dos.map((d, i) => (
                              <li key={i}>{d}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="p-4 rounded-lg bg-[#14100d] border border-[#282019] space-y-2">
                          <div className="text-xs font-semibold text-amber-400">Nishedha (Avoid)</div>
                          <ul className="space-y-1.5 text-xs text-stone-300 leading-relaxed">
                            {activeSanskar.vidhiNishedha.donts.map((n, i) => (
                              <li key={i}>{n}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </section>
                  )}
                </div>
              )}
            </article>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW 2: SANSKAR MIMAMSA (PHILOSOPHY & KOSHA ARCHITECTURE)             */}
      {/* ===================================================================== */}
      {subTab === "philosophy" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SAMSKAR_PHILOSOPHY_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="bg-[#191410] border border-[#2d241c] rounded-xl p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs text-amber-400 font-medium">{pillar.sanskritTerm}</div>
                    <h2 className="text-lg sm:text-xl font-serif font-semibold text-amber-100 mt-1">
                      {pillar.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRecite(pillar.shloka)}
                    className="px-3 py-1.5 rounded-md bg-[#241c15] hover:bg-[#30251c] text-amber-200 text-xs flex items-center gap-1.5 shrink-0"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Recite
                  </button>
                </div>

                <div className="p-4 rounded-lg bg-[#120e0b] border border-[#282019] space-y-2">
                  <div className="font-serif text-sm sm:text-base text-amber-100 whitespace-pre-wrap leading-relaxed">
                    {pillar.shloka}
                  </div>
                  <div className="text-xs font-mono text-stone-400 whitespace-pre-wrap">
                    {pillar.transliteration}
                  </div>
                  <div className="text-[11px] text-stone-500 pt-1">{pillar.source}</div>
                </div>

                <p className="text-sm text-stone-300 leading-relaxed">{pillar.explanation}</p>
                <p className="text-xs sm:text-sm text-amber-200/90 leading-relaxed pt-2 border-t border-[#282019]">
                  {pillar.hindiSummary}
                </p>
              </article>
            ))}
          </div>

          {/* Pancha-Kosha Lifecycle Matrix */}
          <section className="bg-[#191410] border border-[#2d241c] rounded-xl p-6 space-y-4">
            <div className="space-y-1">
              <h2 className="text-xl font-serif font-semibold text-amber-100">
                Pancha-Kosha &amp; Ashrama Refinement Architecture
              </h2>
              <p className="text-xs sm:text-sm text-stone-300">
                How the 16 Sanskars sequentially purify and harmonize the five sheaths of human consciousness from conception to transcendence.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#2d241c] text-amber-400 text-xs uppercase tracking-wider">
                    <th className="py-3 pr-4">Consciousness Sheath (कोश)</th>
                    <th className="py-3 pr-4">Primary Sanskars</th>
                    <th className="py-3 pr-4">Ashrama Alignment</th>
                    <th className="py-3">Core Transformation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#251d16] text-stone-300">
                  <tr>
                    <td className="py-3 pr-4 font-medium text-amber-200">Annamaya Kosha (Physical Body)</td>
                    <td className="py-3 pr-4">Garbhadhana (01), Jatakarma (04), Annaprashana (07), Antyeshti (16)</td>
                    <td className="py-3 pr-4">Conception · Infancy · Dissolution</td>
                    <td className="py-3">Pure cellular nourishment, Sattvic weaning, and respectful return to the 5 elements.</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-amber-200">Pranamaya Kosha (Vital Force)</td>
                    <td className="py-3 pr-4">Pumsavana (02), Nishkramana (06), Chudakarana (08), Keshanta (13)</td>
                    <td className="py-3 pr-4">Gestation · Childhood · Youth</td>
                    <td className="py-3">Toning autonomic balance, solar circadian rhythm, cranial energy centers &amp; Brahmacharya.</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-amber-200">Manomaya Kosha (Mind &amp; Emotion)</td>
                    <td className="py-3 pr-4">Simantonnayana (03), Namakarana (05), Vivaha (15)</td>
                    <td className="py-3 pr-4">Gestation · Infancy · Grihastha</td>
                    <td className="py-3">Maternal joy, resonant acoustic identity, and empathetic lifelong marital partnership.</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-amber-200">Vijnanamaya Kosha (Discriminative Intellect)</td>
                    <td className="py-3 pr-4">Karnavedha (09), Vidyarambha (10), Upanayana (11), Vedarambha (12), Samavartana (14)</td>
                    <td className="py-3 pr-4">Brahmacharya · Gurukula</td>
                    <td className="py-3">Awakening phonetic literacy, Gayatri illumination, Vedic memory, and ethical civic graduation.</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-amber-200">Anandamaya Kosha (Causal Bliss)</td>
                    <td className="py-3 pr-4">Upanayana Gayatri (11), Vivaha Yajna (15), Antyeshti + 8 Atma-Gunas</td>
                    <td className="py-3 pr-4">All Stages · Liberation</td>
                    <td className="py-3">Sublimating every mundane milestone into selfless Yajna (Idam Na Mama).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW 3: UNIVERSAL PADDHATI (SAMANYA PRAKARANA)                        */}
      {/* ===================================================================== */}
      {subTab === "samanya" && (
        <div className="space-y-6">
          <div className="bg-[#191410] border border-[#2d241c] rounded-xl p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <h2 className="text-xl sm:text-2xl font-serif font-semibold text-amber-100">
                  सामान्य-प्रकरणम् — The 12 Universal Vedic Paddhati Steps
                </h2>
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                  Every one of the 16 Sanskars shares a foundational liturgical framework—beginning with inner/outer purification and Kalasha consecration (Purvanga), centering around Agni Homa (Pradhana), and concluding with Purnahuti and Shanti-Patha (Uttaranga).
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 shrink-0">
                {[
                  { id: "all", label: "All 12 Steps" },
                  { id: "purvanga", label: "Purvanga (1–6)" },
                  { id: "pradhana_agni", label: "Agni Homa (7–9)" },
                  { id: "uttaranga", label: "Uttaranga (10–12)" }
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSamanyaPhase(f.id as any)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                      samanyaPhase === f.id
                        ? "bg-amber-600 text-stone-950 font-semibold"
                        : "bg-[#231c16] hover:bg-[#2d241c] text-stone-300"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredSamanyaSteps.map((step) => (
              <article
                key={step.stepNumber}
                className="bg-[#191410] border border-[#2d241c] rounded-xl p-5 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3 border-b border-[#251d16] pb-3">
                    <div>
                      <div className="text-xs font-mono tabular-nums text-amber-400">
                        Step {String(step.stepNumber).padStart(2, "0")} ·{" "}
                        {step.phase === "purvanga"
                          ? "Purvanga (Preliminary)"
                          : step.phase === "pradhana_agni"
                          ? "Pradhana Agni (Core Homa)"
                          : "Uttaranga (Completion)"}
                      </div>
                      <h3 className="text-base sm:text-lg font-serif font-semibold text-amber-100 mt-0.5">
                        {step.sanskritName}
                      </h3>
                      <div className="text-xs text-stone-400">{step.englishName}</div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleRecite(step.mantraSanskrit)}
                        className="p-2 rounded-md bg-[#241c15] hover:bg-[#30251c] text-amber-200"
                        title="Recite Mantra"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(step.mantraSanskrit, `samanya-${step.stepNumber}`)}
                        className="p-2 rounded-md bg-[#241c15] hover:bg-[#30251c] text-stone-200"
                        title="Copy Mantra"
                      >
                        {copiedId === `samanya-${step.stepNumber}` ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-[#120e0b] border border-[#282019] space-y-1.5">
                    <div className="font-serif text-sm text-amber-100 whitespace-pre-wrap leading-relaxed">
                      {step.mantraSanskrit}
                    </div>
                    <div className="text-[11px] font-mono text-stone-400 whitespace-pre-wrap">
                      {step.transliteration}
                    </div>
                  </div>

                  <p className="text-xs text-stone-300 leading-relaxed">{step.meaning}</p>
                </div>

                <div className="pt-2 border-t border-[#251d16] text-xs text-amber-200/90 leading-relaxed">
                  <span className="font-semibold text-amber-400">Vidhi: </span>
                  {step.instructions}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW 4: GRIHYA SUTRA CONCORDANCE MATRIX                               */}
      {/* ===================================================================== */}
      {subTab === "concordance" && (
        <div className="bg-[#191410] border border-[#2d241c] rounded-xl p-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-serif font-semibold text-amber-100">
                Comparative Grihya-Sutra &amp; Smriti Concordance (16 Sanskars)
              </h2>
              <p className="text-xs sm:text-sm text-stone-300">
                Cross-reference across Shukla Yajurveda, Rigveda, Krishna Yajurveda, Samaveda, Vyasa Smriti, and Gautama Dharma Sutra. Click any row to open its full manual.
              </p>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={concordanceSearch}
                onChange={(e) => setConcordanceSearch(e.target.value)}
                placeholder="Filter by Sanskar or Sutra..."
                className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg pl-9 pr-3 py-2 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/70"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[960px]">
              <thead>
                <tr className="border-b border-[#2d241c] text-amber-400 uppercase tracking-wider text-[11px]">
                  <th className="py-3 pr-3">#</th>
                  <th className="py-3 pr-3">Sanskara</th>
                  <th className="py-3 pr-3">Vyasa Smriti</th>
                  <th className="py-3 pr-3">Paraskara (Shukla Yajur)</th>
                  <th className="py-3 pr-3">Ashvalayana (Rigveda)</th>
                  <th className="py-3 pr-3">Apastamba (Krishna Yajur)</th>
                  <th className="py-3 pr-3">Gobhila (Samaveda)</th>
                  <th className="py-3">Gautama Sutra</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#251d16] text-stone-300">
                {filteredConcordance.map((row) => {
                  const target = ENRICHED_SHODASHA_SAMSKARAS.find(
                    (s) => s.canonicalNumber === row.sanskarNumber
                  );
                  return (
                    <tr
                      key={row.sanskarNumber}
                      onClick={() => {
                        if (target) {
                          setSelectedId(target.id);
                          setSubTab("explorer");
                        }
                      }}
                      className="hover:bg-[#231c16] cursor-pointer transition-colors"
                    >
                      <td className="py-3 pr-3 font-mono tabular-nums text-amber-400 font-semibold">
                        {String(row.sanskarNumber).padStart(2, "0")}
                      </td>
                      <td className="py-3 pr-3">
                        <div className="font-semibold text-amber-100">{row.name}</div>
                        <div className="font-serif text-amber-300/80">{row.sanskrit}</div>
                      </td>
                      <td className="py-3 pr-3">{row.vyasaSmriti}</td>
                      <td className="py-3 pr-3">{row.paraskaraShuklaYajur}</td>
                      <td className="py-3 pr-3">{row.ashvalayanaRig}</td>
                      <td className="py-3 pr-3">{row.apastambaKrishnaYajur}</td>
                      <td className="py-3 pr-3">{row.gobhilaSama}</td>
                      <td className="py-3">{row.gautamaDharmaSutra}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW 5: DESHA-KALA SANKALPA BUILDER                                   */}
      {/* ===================================================================== */}
      {subTab === "sankalpa" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Form Controls */}
          <div className="lg:col-span-5 bg-[#191410] border border-[#2d241c] rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-serif font-semibold text-amber-100">
              Custom Desha-Kala Sankalpa Parameters
            </h2>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-400 mb-1">Select Target Sanskara</label>
                <select
                  value={sankalpaSanskarId}
                  onChange={(e) => setSankalpaSanskarId(e.target.value)}
                  className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg px-3 py-2 text-stone-100"
                >
                  {ENRICHED_SHODASHA_SAMSKARAS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {String(s.canonicalNumber).padStart(2, "0")}. {s.name} ({s.sanskritName})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-400 mb-1">Gotra (गोत्र)</label>
                  <input
                    type="text"
                    value={sankalpaForm.gotra}
                    onChange={(e) => setSankalpaForm({ ...sankalpaForm, gotra: e.target.value })}
                    className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg px-3 py-2 text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-stone-400 mb-1">Yajamana Name (यजमान)</label>
                  <input
                    type="text"
                    value={sankalpaForm.yajamana}
                    onChange={(e) => setSankalpaForm({ ...sankalpaForm, yajamana: e.target.value })}
                    className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg px-3 py-2 text-stone-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-400 mb-1">Child / Recipient Name</label>
                  <input
                    type="text"
                    value={sankalpaForm.recipientName}
                    onChange={(e) => setSankalpaForm({ ...sankalpaForm, recipientName: e.target.value })}
                    className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg px-3 py-2 text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-stone-400 mb-1">Place (देश-स्थान)</label>
                  <input
                    type="text"
                    value={sankalpaForm.place}
                    onChange={(e) => setSankalpaForm({ ...sankalpaForm, place: e.target.value })}
                    className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg px-3 py-2 text-stone-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-stone-400 mb-1">Vikram Samvat</label>
                  <input
                    type="text"
                    value={sankalpaForm.samvat}
                    onChange={(e) => setSankalpaForm({ ...sankalpaForm, samvat: e.target.value })}
                    className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg px-3 py-2 text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-stone-400 mb-1">Ayana</label>
                  <select
                    value={sankalpaForm.ayana}
                    onChange={(e) => setSankalpaForm({ ...sankalpaForm, ayana: e.target.value })}
                    className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg px-3 py-2 text-stone-100"
                  >
                    <option value="उत्तरायणे">Uttarayana (उत्तरायण)</option>
                    <option value="दक्षिणायने">Dakshinayana (दक्षिणायन)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-400 mb-1">Ritu (ऋतु)</label>
                  <input
                    type="text"
                    value={sankalpaForm.ritu}
                    onChange={(e) => setSankalpaForm({ ...sankalpaForm, ritu: e.target.value })}
                    className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg px-3 py-2 text-stone-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-400 mb-1">Masa (मास)</label>
                  <input
                    type="text"
                    value={sankalpaForm.masa}
                    onChange={(e) => setSankalpaForm({ ...sankalpaForm, masa: e.target.value })}
                    className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg px-3 py-2 text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-stone-400 mb-1">Paksha (पक्ष)</label>
                  <select
                    value={sankalpaForm.paksha}
                    onChange={(e) => setSankalpaForm({ ...sankalpaForm, paksha: e.target.value })}
                    className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg px-3 py-2 text-stone-100"
                  >
                    <option value="शुक्लपक्षे">Shukla Paksha</option>
                    <option value="कृष्णपक्षे">Krishna Paksha</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-stone-400 mb-1">Tithi</label>
                  <input
                    type="text"
                    value={sankalpaForm.tithi}
                    onChange={(e) => setSankalpaForm({ ...sankalpaForm, tithi: e.target.value })}
                    className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg px-3 py-2 text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-stone-400 mb-1">Vara</label>
                  <input
                    type="text"
                    value={sankalpaForm.vasara}
                    onChange={(e) => setSankalpaForm({ ...sankalpaForm, vasara: e.target.value })}
                    className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg px-3 py-2 text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-stone-400 mb-1">Nakshatra</label>
                  <input
                    type="text"
                    value={sankalpaForm.nakshatra}
                    onChange={(e) => setSankalpaForm({ ...sankalpaForm, nakshatra: e.target.value })}
                    className="w-full bg-[#120e0b] border border-[#2f261e] rounded-lg px-3 py-2 text-stone-100"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Generated Output */}
          <div className="lg:col-span-7 bg-[#191410] border border-[#2d241c] rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2d241c] pb-4">
              <div>
                <div className="text-xs text-amber-400 uppercase tracking-wider">Generated Ritual Vow</div>
                <h3 className="text-xl font-serif font-semibold text-amber-100">
                  {sankalpaTargetSanskar.name}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleRecite(generatedSankalpa.sanskrit)}
                  className="px-3 py-1.5 rounded-md bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold flex items-center gap-1.5"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Recite Sankalpa
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(generatedSankalpa.sanskrit, "custom-sankalpa")}
                  className="px-3 py-1.5 rounded-md bg-[#241c15] hover:bg-[#30251c] text-stone-200 text-xs font-medium flex items-center gap-1.5"
                >
                  {copiedId === "custom-sankalpa" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#120e0b] border border-[#282019] space-y-3">
              <div className="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">
                Sanskrit Sankalpa Text (संस्कृत संकल्प-पाठः)
              </div>
              <p className="font-serif text-base sm:text-lg text-amber-100 leading-relaxed whitespace-pre-wrap">
                {generatedSankalpa.sanskrit}
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                IAST Transliteration
              </div>
              <p className="text-xs font-mono text-stone-300 leading-relaxed">
                {generatedSankalpa.transliteration}
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#251d16]">
              <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                English Translation
              </div>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {generatedSankalpa.english}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW 6: FAMILY SANSKAR MILESTONE JOURNAL                              */}
      {/* ===================================================================== */}
      {subTab === "journal" && (
        <div className="space-y-6">
          <div className="bg-[#191410] border border-[#2d241c] rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-serif font-semibold text-amber-100">
                संस्कार-अभिलेखः — Family Sanskar Milestone Ledger
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 tabular-nums">
                Completed: <span className="text-emerald-400 font-semibold">{completedJournalCount}</span> · Scheduled:{" "}
                <span className="text-amber-400 font-semibold">{scheduledJournalCount}</span> · Total Sacraments: 16
              </p>
              {cloudSaveMessage && (
                <p className="text-xs text-emerald-400 pt-1">{cloudSaveMessage}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {!user && (
                <button
                  type="button"
                  onClick={() => loginWithGoogle()}
                  className="px-3.5 py-2 rounded-lg bg-[#241c15] hover:bg-[#30251c] border border-[#3a2e23] text-stone-200 text-xs font-medium whitespace-nowrap"
                >
                  Sign In to Sync
                </button>
              )}
              <button
                type="button"
                onClick={handleSaveJournalToFirestore}
                className="px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
              >
                <Save className="w-3.5 h-3.5" /> Save to Cloud Ledger
              </button>
              <button
                type="button"
                onClick={handleExportJournalCsv}
                className="px-3.5 py-2 rounded-lg bg-[#241c15] hover:bg-[#30251c] border border-[#3a2e23] text-stone-200 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" /> Export CSV
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ENRICHED_SHODASHA_SAMSKARAS.map((sanskar) => {
              const entry = journal[sanskar.id] || {
                status: "upcoming" as JournalStatus,
                personName: "",
                dateOrTithi: "",
                nakshatra: "",
                notes: ""
              };

              return (
                <div
                  key={sanskar.id}
                  className="bg-[#191410] border border-[#2d241c] rounded-xl p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3 border-b border-[#251d16] pb-3">
                    <div>
                      <div className="text-xs font-mono tabular-nums text-amber-400">
                        {String(sanskar.canonicalNumber).padStart(2, "0")} · {sanskar.stage}
                      </div>
                      <h3 className="text-base font-serif font-semibold text-amber-100">
                        {sanskar.name}
                      </h3>
                      <div className="text-xs font-serif text-amber-300/80">{sanskar.sanskritName}</div>
                    </div>

                    <select
                      value={entry.status}
                      onChange={(e) =>
                        updateJournalEntry(sanskar.id, { status: e.target.value as JournalStatus })
                      }
                      aria-label={`Status for ${sanskar.name}`}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-medium border ${
                        entry.status === "completed"
                          ? "bg-emerald-950/60 border-emerald-700/60 text-emerald-300"
                          : entry.status === "scheduled"
                          ? "bg-amber-950/60 border-amber-700/60 text-amber-300"
                          : "bg-[#120e0b] border-[#2f261e] text-stone-300"
                      }`}
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                    <input
                      type="text"
                      value={entry.personName}
                      onChange={(e) => updateJournalEntry(sanskar.id, { personName: e.target.value })}
                      placeholder="Family member name"
                      className="bg-[#120e0b] border border-[#2f261e] rounded-md px-2.5 py-1.5 text-stone-100 placeholder-stone-500"
                    />
                    <input
                      type="text"
                      value={entry.dateOrTithi}
                      onChange={(e) => updateJournalEntry(sanskar.id, { dateOrTithi: e.target.value })}
                      placeholder="Date / Tithi"
                      className="bg-[#120e0b] border border-[#2f261e] rounded-md px-2.5 py-1.5 text-stone-100 placeholder-stone-500"
                    />
                    <input
                      type="text"
                      value={entry.nakshatra}
                      onChange={(e) => updateJournalEntry(sanskar.id, { nakshatra: e.target.value })}
                      placeholder="Nakshatra"
                      className="bg-[#120e0b] border border-[#2f261e] rounded-md px-2.5 py-1.5 text-stone-100 placeholder-stone-500"
                    />
                  </div>

                  <input
                    type="text"
                    value={entry.notes}
                    onChange={(e) => updateJournalEntry(sanskar.id, { notes: e.target.value })}
                    placeholder="Acharya / Temple location / Sankalpa & blessings notes..."
                    className="w-full bg-[#120e0b] border border-[#2f261e] rounded-md px-2.5 py-1.5 text-xs text-stone-100 placeholder-stone-500"
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
