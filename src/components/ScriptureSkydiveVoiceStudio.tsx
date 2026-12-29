import React, { useState, useEffect, useRef } from "react";
import { 
  Compass, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  BookOpen, 
  Layers, 
  ArrowDown, 
  Play, 
  Pause, 
  RefreshCw,
  Flame,
  Globe,
  Wind
} from "lucide-react";
import type { NavTab } from "./Navbar";

interface SkydiveLayer {
  altitude: number; // meters from cosmos to earth
  name: string;
  sanskritName: string;
  category: string;
  description: string;
  shloka: string;
  transliteration: string;
  meaning: string;
  targetTab: NavTab;
  audioPrompt: string;
}

const SKYDIVE_LAYERS: SkydiveLayer[] = [
  {
    altitude: 100000,
    name: "Stratum 1: Cosmic Cosmos & Mahamanvantara",
    sanskritName: "महामन्वन्तर एवं ब्रह्माण्ड",
    category: "Cosmology",
    description: "The stratosphere of primordial creation, cosmic cycles of Kalpas, Manvantaras, and the infinite ocean of Hiranyagarbha.",
    shloka: "सहस्रयुगपर्यन्तमहर्यद्ब्र्मणो विदुः। रात्रिं युगसहस्रान्तां तेऽहोरात्रविदो जनाः॥",
    transliteration: "sahasra-yuga-paryantam aharyad brahmano viduh | ratrim yuga-sahasrantam te'horatra-vido janah ||",
    meaning: "Those who know that the day of Brahma lasts a thousand yugas and that the night lasts similarly are the knowers of day and night.",
    targetTab: "manvantara_tree",
    audioPrompt: "Entering Stratum One. The cosmic expanse of Mahamanvantara. Infinite cycles of creation governed by eternal cosmic order."
  },
  {
    altitude: 75000,
    name: "Stratum 2: 14 Lokas & 33 Koti Devatas",
    sanskritName: "चतुर्दश लोकाः त्रयस्त्रिंशत् कोटि देवताः",
    category: "Devatas & Lokas",
    description: "The mesosphere of celestial spheres—from Bhuloka to Satyaloka, inhabited by the 8 Vasus, 11 Rudras, 12 Adityas, and Indra.",
    shloka: "अग्निर्देवता सूर्यो देवता चन्द्रमा देवता। सर्वे देवा ब्रह्मसायुज्यमुपयन्ति॥",
    transliteration: "agnir devata suryo devata chandrama devata | sarve deva brahma-sayujyam upayanti ||",
    meaning: "Agni, Surya, and Chandrama are divine manifestations; all divinities merge ultimately into the supreme Brahman.",
    targetTab: "sanskar_and_devatas",
    audioPrompt: "Descending to Stratum Two. The celestial realms of fourteen Lokas and the thirty-three divine powers sustaining the cosmos."
  },
  {
    altitude: 50000,
    name: "Stratum 3: 4 Vedas & Vedangas",
    sanskritName: "चत्वारो वेदाः षडङ्गानि च",
    category: "Vedic Canon",
    description: "The troposphere of eternal auditory revelation—Rigveda, Samaveda, Yajurveda, Atharvaveda, and the 6 Vedangas (Shiksha, Vyakarana, Nirukta, Chhandas, Jyotisha, Kalpa).",
    shloka: "ऋचो अक्षरे परमे व्योमन् यस्मिन् देवा अधि विश्वे निषेदुः। यस्तं न वेद किमु ऋचा करिष्यति॥",
    transliteration: "richo akshare parame vyoman yasmin deva adhi vishve nisheduh | yastam na veda kimu richa karishyati ||",
    meaning: "The Rigvedic hymns abide in the supreme akshara (indestructible syllable) of ether where all gods reside. One who knows not this, what can mere verses do for him?",
    targetTab: "scriptures",
    audioPrompt: "Descending to Stratum Three. The eternal sound current of the four Vedas and the six Vedangas of phonetic and cosmic science."
  },
  {
    altitude: 25000,
    name: "Stratum 4: 108 Upanishads & Bhagavad Gita",
    sanskritName: "अष्टोत्तरशत उपनिषदो भगवद्गीता च",
    category: "Vedanta",
    description: "The cloud layer of non-dual realization, Upanishadic dialogue between Guru and Shishya, and the battlefield wisdom of Bhagavad Gita.",
    shloka: "सर्वोपनिषदो गावो दोग्धा गोपालनन्दनः। पार्थो वत्सः सुधीर्भोक्ता दुग्धं गीतामृतं महत्॥",
    transliteration: "sarvopanishado gavo dogdha gopala-nandanah | partho vatsah sudhir bhokta dugdham gitamritam mahat ||",
    meaning: "All the Upanishads are cows, the milker is Sri Krishna the cowherd prince, Arjuna is the calf, the wise are the drinkers, and the supreme nectar is the Gita.",
    targetTab: "vedic_ebooks",
    audioPrompt: "Entering Stratum Four. The high altitude of Vedanta, Upanishads, and the immortal nectar of the Bhagavad Gita."
  },
  {
    altitude: 5000,
    name: "Stratum 5: 16 Shodasha Sanskars",
    sanskritName: "षोडश संस्काराः गृह्यसूत्राणि",
    category: "Sacraments",
    description: "The lower atmosphere of human life purification—from Garbhadhana conception rites to Antyeshti final transition, aligned with Grihya Sutras.",
    shloka: "गर्भाधानादि संस्कारैः संस्कृतो द्विजपुङ्गवः। वेदव्रतधरो भूत्वा स्वाध्याये रतमानसः॥",
    transliteration: "garbhadhanadi samskaraih samskrito dvija-pungavah | veda-vrata-dharo bhutva svadhyaye rata-manasah ||",
    meaning: "Refined through the sixteen sacraments starting from Garbhadhana, the noble soul vows to study the Vedas with a steadfast mind.",
    targetTab: "shodasha_sanskars",
    audioPrompt: "Descending to Stratum Five. The sixteen sacred sacraments transforming human existence from birth to transcendence."
  },
  {
    altitude: 0,
    name: "Landing: Palm-Leaf Pothis & Manuscripts",
    sanskritName: "ताडपत्र-पुस्तिकाः पाण्डुलिपयः",
    category: "Manuscript Sanctuary",
    description: "Ground touchdown at the BORI Pune & IGNCA manuscript vaults—holding 400-year birch-bark Mahabharata and Kautilya Arthashastra palm-leaf folios.",
    shloka: "ग्रन्थाः खलु पवित्रस्य ज्ञानस्य निधयः सदा। धार्यन्ते ताडपत्रेषु लोकानुग्रहकारणात्॥",
    transliteration: "granthah khalu pavitrasya jnanasya nidayah sada | dharyante tadam-patreshu lokanugraha-karanat ||",
    meaning: "The scriptures are eternal reservoirs of sacred wisdom preserved on palm leaves for the upliftment and blessing of humanity.",
    targetTab: "scriptures",
    audioPrompt: "Touchdown at ground zero. The manuscript repository of sacred palm-leaf folios and birch-bark codices."
  }
];

export default function ScriptureSkydiveVoiceStudio({ onNavigateToTab }: { onNavigateToTab: (tab: NavTab) => void }) {
  const [currentAltitude, setCurrentAltitude] = useState<number>(100000);
  const [isJumping, setIsJumping] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [spokenTranscript, setSpokenTranscript] = useState<string>("");
  const [statusMessage, setStatusMessage] = useState<string>("Ready for skydive descent. Speak oral instructions or click 'Jump & Descend'.");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [selectedLayerIndex, setSelectedLayerIndex] = useState<number>(0);

  const activeLayer = SKYDIVE_LAYERS.reduce((prev, curr) => {
    return Math.abs(curr.altitude - currentAltitude) < Math.abs(prev.altitude - currentAltitude) ? curr : prev;
  }, SKYDIVE_LAYERS[0]);

  // Handle Speech Recognition for Oral Instructions
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognitionAPI) {
      const recognition = new SpeechRecognitionAPI();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-IN";

      recognition.onresult = (event: any) => {
        let interim = "";
        let final = "";
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript;
          } else {
            interim += event.results[i][0].transcript;
          }
        }
        const text = (final || interim).toLowerCase();
        setSpokenTranscript(text);

        if (final) {
          processVoiceCommand(final);
        }
      };

      recognition.onerror = (e: any) => {
        console.warn("Speech recognition error:", e);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Speech Recognition is not supported in this browser. Please use Chrome or Edge.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        setSpokenTranscript("");
        recognitionRef.current.start();
        setIsListening(true);
        setStatusMessage("Listening to oral instructions... (e.g., 'Dive to Vedas', 'Explain Upanishads', 'Land on Manuscripts')");
      } catch (err) {
        console.error(err);
        setIsListening(false);
      }
    }
  };

  const processVoiceCommand = (cmd: string) => {
    const lower = cmd.toLowerCase();
    if (lower.includes("cosmos") || lower.includes("mahamanvantara") || lower.includes("1")) {
      jumpToAltitude(100000, 0);
    } else if (lower.includes("devata") || lower.includes("loka") || lower.includes("2")) {
      jumpToAltitude(75000, 1);
    } else if (lower.includes("veda") || lower.includes("vedanga") || lower.includes("3")) {
      jumpToAltitude(50000, 2);
    } else if (lower.includes("upanishad") || lower.includes("gita") || lower.includes("4")) {
      jumpToAltitude(25000, 3);
    } else if (lower.includes("sanskar") || lower.includes("sanskars") || lower.includes("5")) {
      jumpToAltitude(5000, 4);
    } else if (lower.includes("land") || lower.includes("manuscript") || lower.includes("pothi") || lower.includes("6") || lower.includes("zero")) {
      jumpToAltitude(0, 5);
    } else if (lower.includes("stop") || lower.includes("pause")) {
      setIsJumping(false);
      setStatusMessage("Descent paused by oral command.");
    } else if (lower.includes("speak") || lower.includes("explain") || lower.includes("audio")) {
      speakAudioExplanation();
    } else {
      setStatusMessage(`Heard command: "${cmd}". Try saying 'Dive to Vedas' or 'Explain Upanishads'.`);
    }
  };

  const jumpToAltitude = (alt: number, index: number) => {
    setIsJumping(false);
    setCurrentAltitude(alt);
    setSelectedLayerIndex(index);
    setStatusMessage(`Jumped to ${SKYDIVE_LAYERS[index].name} (${alt.toLocaleString()}m)`);
    speakText(SKYDIVE_LAYERS[index].audioPrompt);
  };

  // Continuous descent animation
  useEffect(() => {
    let timer: any;
    if (isJumping && currentAltitude > 0) {
      timer = setInterval(() => {
        setCurrentAltitude((prev) => {
          const next = prev - 800;
          if (next <= 0) {
            setIsJumping(false);
            setStatusMessage("Touchdown at manuscript vault! Explore palm-leaf archives below.");
            speakText("Touchdown successful. Welcome to the sacred manuscript repository.");
            return 0;
          }
          return next;
        });
      }, 120);
    }
    return () => clearInterval(timer);
  }, [isJumping, currentAltitude]);

  const speakText = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakAudioExplanation = () => {
    const text = `${activeLayer.name}. ${activeLayer.description}. Shloka: ${activeLayer.meaning}`;
    speakText(text);
  };

  const stopAudio = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const progressPercent = Math.max(0, Math.min(100, ((100000 - currentAltitude) / 100000) * 100));

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#21160e] via-[#2d2016] to-[#16100b] border-2 border-amber-600/60 p-6 sm:p-8 shadow-2xl">
        <div className="absolute right-4 top-4 opacity-15 pointer-events-none">
          <Compass className="w-48 h-48 text-amber-300" />
        </div>
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950 text-amber-300 border border-amber-700 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5 animate-spin text-amber-400" />
            <span>Skydive Scripture Explorer • Voice & Oral Guidance Studio</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#fdf4e3] tracking-tight">
            Skydive into Vedic Scriptures by Oral Instructions
          </h1>
          <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
            Experience an immersive atmospheric freefall through the strata of Sanatan Dharma—from the cosmic expanse of Mahamanvantaras down to palm-leaf manuscript vaults—controlled entirely by your voice or interactive altitude controls.
          </p>
        </div>
      </div>

      {/* Control & Altimeter Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Altimeter & Descent Console (Span 5) */}
        <div className="lg:col-span-5 bg-[#17130f] border-2 border-[#36291d] rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#2d2217] pb-3">
              <span className="text-xs font-mono uppercase text-amber-400 font-bold tracking-wider flex items-center gap-2">
                <Wind className="w-4 h-4 text-amber-500" />
                <span>Atmospheric Altimeter</span>
              </span>
              <span className="text-xs font-mono text-stone-400">
                {currentAltitude === 0 ? "TOUCHDOWN" : `${currentAltitude.toLocaleString()} METERS`}
              </span>
            </div>

            {/* Big Altimeter Display */}
            <div className="text-center py-6 bg-[#120e0a] rounded-2xl border border-amber-600/30 relative overflow-hidden">
              <div className="text-4xl sm:text-5xl font-mono font-black text-amber-200 tracking-wider">
                {currentAltitude.toLocaleString()} <span className="text-xs text-amber-400 font-sans">m</span>
              </div>
              <div className="text-xs text-stone-400 font-serif mt-1">
                Current Stratum: <strong className="text-amber-300">{activeLayer.name}</strong>
              </div>

              {/* Descent Progress Bar */}
              <div className="w-4/5 mx-auto mt-4 bg-stone-900 h-2.5 rounded-full overflow-hidden border border-stone-800">
                <div 
                  className="bg-gradient-to-r from-amber-600 to-yellow-400 h-full transition-all duration-150"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Voice & Oral Instruction Controller */}
            <div className="bg-[#1e1711] border border-amber-600/40 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-serif font-bold text-amber-200 flex items-center gap-1.5">
                  <Mic className={`w-4 h-4 ${isListening ? "text-red-400 animate-pulse" : "text-amber-400"}`} />
                  <span>Oral Instruction Microphone</span>
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                  isListening ? "bg-red-950 text-red-300 border border-red-800" : "bg-stone-900 text-stone-400"
                }`}>
                  {isListening ? "LISTENING..." : "READY"}
                </span>
              </div>

              <button
                type="button"
                onClick={toggleListening}
                className={`w-full py-2.5 rounded-xl text-xs font-serif font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                  isListening
                    ? "bg-red-700 hover:bg-red-600 text-white shadow-red-950/60"
                    : "bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-600 hover:to-amber-800 text-amber-100 border border-amber-500/50"
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                <span>{isListening ? "Stop Voice Listening" : "Start Oral Instruction (Speak Now)"}</span>
              </button>

              {spokenTranscript && (
                <div className="text-xs font-mono text-amber-300 bg-black/40 p-2 rounded-lg border border-stone-800 italic">
                  " {spokenTranscript} "
                </div>
              )}

              <p className="text-[11px] text-stone-400 leading-relaxed">
                Tip: Say <strong className="text-amber-300">"Dive to Vedas"</strong>, <strong className="text-amber-300">"Explain Upanishads"</strong>, <strong className="text-amber-300">"Land on Manuscripts"</strong>, or <strong className="text-amber-300">"Pause"</strong>.
              </p>
            </div>

            {/* Descent Actions */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsJumping(!isJumping)}
                className={`py-3 rounded-xl text-xs font-serif font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                  isJumping 
                    ? "bg-amber-800 hover:bg-amber-700 text-white border border-amber-500" 
                    : "bg-gradient-to-r from-amber-600 to-orange-700 hover:from-amber-500 hover:to-orange-600 text-stone-950 font-black shadow-lg"
                }`}
              >
                {isJumping ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isJumping ? "Pause Freefall" : "Start Freefall Dive"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsJumping(false);
                  setCurrentAltitude(100000);
                  setSelectedLayerIndex(0);
                  setStatusMessage("Reset to stratosphere (100,000m).");
                }}
                className="py-3 rounded-xl text-xs font-serif font-bold bg-[#221a12] hover:bg-[#2e2319] text-stone-300 border border-stone-800 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Zenith</span>
              </button>
            </div>
          </div>

          <div className="p-3 bg-[#120e0a] rounded-xl border border-stone-800 text-[11px] font-mono text-stone-400">
            Status: <span className="text-amber-300 font-semibold">{statusMessage}</span>
          </div>
        </div>

        {/* Right Column: Detailed Stratum Scriptural Chamber & Audio Guide (Span 7) */}
        <div className="lg:col-span-7 bg-[#17130f] border-2 border-[#36291d] rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            
            {/* Stratum Layer Selector Pills */}
            <div className="flex flex-wrap items-center gap-1.5 pb-3 border-b border-[#2d2217]">
              {SKYDIVE_LAYERS.map((layer, idx) => (
                <button
                  key={layer.name}
                  onClick={() => jumpToAltitude(layer.altitude, idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer ${
                    activeLayer.altitude === layer.altitude
                      ? "bg-amber-600 text-stone-950 shadow-md ring-1 ring-amber-400"
                      : "bg-[#201812] text-stone-300 hover:bg-[#2b2118] border border-stone-800"
                  }`}
                >
                  {layer.altitude === 0 ? "Landing" : `${layer.altitude / 1000}k m`}
                </button>
              ))}
            </div>

            {/* Active Layer Details */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                  {activeLayer.category}
                </span>
                <span className="text-xs font-mono text-amber-400 font-semibold">
                  Altitude: {activeLayer.altitude.toLocaleString()} Meters
                </span>
              </div>

              <h2 className="text-2xl font-serif font-extrabold text-amber-100">
                {activeLayer.name}
              </h2>
              <div className="text-sm font-serif text-amber-400/90 italic">
                {activeLayer.sanskritName}
              </div>

              <p className="text-sm text-stone-300 leading-relaxed">
                {activeLayer.description}
              </p>

              {/* Shloka Card */}
              <div className="p-4 rounded-2xl bg-[#120e0a] border border-amber-600/30 space-y-2">
                <div className="text-sm font-serif font-bold text-amber-200 text-center leading-relaxed">
                  {activeLayer.shloka}
                </div>
                <div className="text-xs font-mono text-stone-400 text-center italic">
                  {activeLayer.transliteration}
                </div>
                <div className="text-xs font-sans text-stone-300 text-center pt-2 border-t border-stone-800">
                  "{activeLayer.meaning}"
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Actions: Text-to-Speech & Navigation to Related Tab */}
          <div className="pt-4 border-t border-[#2d2217] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={speakAudioExplanation}
                disabled={isSpeaking}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-600 hover:to-amber-800 text-amber-100 text-xs font-serif font-bold flex items-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                {isSpeaking ? <VolumeX className="w-4 h-4 animate-pulse text-amber-300" /> : <Volume2 className="w-4 h-4" />}
                <span>{isSpeaking ? "Speaking Explanation..." : "Oral Speech Explanation (TTS)"}</span>
              </button>

              {isSpeaking && (
                <button
                  type="button"
                  onClick={stopAudio}
                  className="px-3 py-2.5 rounded-xl bg-red-950 hover:bg-red-900 text-red-200 text-xs font-serif font-bold cursor-pointer"
                >
                  Stop Audio
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigateToTab(activeLayer.targetTab)}
              className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-serif font-extrabold flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <BookOpen className="w-4 h-4" />
              <span>Explore Full {activeLayer.category} Section</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
