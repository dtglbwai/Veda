import type { NavTab } from "../components/Navbar";

export type ScriptureNewsCategory =
  | "UNESCO Register"
  | "Digitization & AI"
  | "Epigraphy & ASI"
  | "Vedic Research"
  | "Sanskrit Institutions";

export interface ScriptureNewsItem {
  id: string;
  category: ScriptureNewsCategory;
  dateLabel: string;
  headline: string;
  summary: string;
  scripturalSignificance: string;
  sourceName: string;
  sourceUrl?: string;
  relatedTab: NavTab;
  relatedTabLabel: string;
}

export const INITIAL_SCRIPTURE_NEWS: ScriptureNewsItem[] = [
  {
    id: "mowcap-2026-mahabharata-arthashastra",
    category: "UNESCO Register",
    dateLabel: "Nov 2026",
    headline:
      "UNESCO MOWCAP inscribes 400-year-old birch-bark Mahabharata (BORI), Kautilya's Arthashastra (Mysuru) & Kalhana's Rajatarangini",
    summary:
      "At the 11th General Meeting of the Memory of the World Committee for Asia and the Pacific (MOWCAP) in Jakarta, three landmark Indian manuscript treasures were added to the Regional Register: BORI Pune's Sharada-script birch-bark Mahabharata, ORI Mysuru's complete 16th-century Grantha palm-leaf Kautilya Arthashastra, and Srinagar's 12th-century chronicle Rajatarangini.",
    scripturalSignificance:
      "Affirming centuries of multi-script transmission across Sharada and Grantha palm-leaf & birch-bark traditions—preserving Dharma-shastra, statecraft, and Itihasa textual lineages.",
    sourceName: "UNESCO MOWCAP / IGNCA",
    relatedTab: "scriptures",
    relatedTabLabel: "Explore Scriptures & Pothis"
  },
  {
    id: "unesco-mow-2025-gita-natyashastra",
    category: "UNESCO Register",
    dateLabel: "Apr 2025",
    headline:
      "Manuscript collection of Srimad Bhagavad Gita & Bharat Muni's Natyashastra inscribed on UNESCO Memory of the World International Register",
    summary:
      "Coordinated by the Indira Gandhi National Centre for the Arts (IGNCA), curated manuscript collections of the Bhagavad Gita (including BORI holdings) and Bharat Muni's foundational Sanskrit treatise Natyashastra entered the global UNESCO Memory of the World Register.",
    scripturalSignificance:
      "Follows the landmark 2007 inscription of 30 Rigveda manuscripts, underscoring global recognition of Sanatan Dharma's philosophical, ethical, and aesthetic treatises.",
    sourceName: "UNESCO / Ministry of Culture India",
    relatedTab: "manka_daily",
    relatedTabLabel: "Study Gita & Mool Path"
  },
  {
    id: "gyan-bharatam-mission-digitization",
    category: "Digitization & AI",
    dateLabel: "2025–2026",
    headline:
      "Gyan Bharatam Mission (₹491.66 Cr) scales national survey of 1.19+ crore Indic manuscripts with AI OCR & 'Talk-to-Manuscript' tools",
    summary:
      "The Ministry of Culture's flagship Gyan Bharatam Mission spans 2025–2031 across five verticals—Survey, Conservation, Technology & Digitization, Linguistics/Translation, and Outreach—onboarding cluster centers nationwide to digitize rare palm-leaf and Bhurjapatra texts in Sanskrit, Pali, Prakrit, and Tamil.",
    scripturalSignificance:
      "Integrates optical character recognition and handwritten text recognition (Pandulipi Darpan) so fragile temple and Mutt Pothi archives become searchable across India and worldwide.",
    sourceName: "PIB / Gyan Bharatam Portal",
    relatedTab: "vedic_ebooks",
    relatedTabLabel: "Open Scripture E-Book Vault"
  },
  {
    id: "asi-bharatshri-epigraphy",
    category: "Epigraphy & ASI",
    dateLabel: "2025–2026",
    headline:
      "ASI expands BharatSHRI Shared Repository with newly documented Sanskrit & Prakrit stone and copperplate inscriptions",
    summary:
      "The Archaeological Survey of India continues transferring thousands of historical estampages and newly surveyed inscriptions (including Nallamala regional discoveries) into the BharatSHRI digital epigraphy archive spanning Brahmi, Siddhamatrika, and Grantha scripts.",
    scripturalSignificance:
      "Provides primary paleographic verification for Vedic yajna grants, Smriti-era lineages, and classical Sanskrit prosody carved in stone and copperplates.",
    sourceName: "Archaeological Survey of India (ASI)",
    relatedTab: "calligraphy",
    relatedTabLabel: "Inspect Brahmi & Grantha Scripts"
  },
  {
    id: "csu-computational-sanskrit",
    category: "Sanskrit Institutions",
    dateLabel: "Ongoing 2026",
    headline:
      "Central Sanskrit University advances Paninian computational tools, 35-volume Sanskrit Dictionary & open Shastra courses",
    summary:
      "Established under Parliament Act No. 5 of 2020, Central Sanskrit University (sanskrit.nic.in) expands digital Shabda-rupani, Dhatupatha analyzers, UG/PG/B.Tech Sanskrit knowledge programs, and its multi-volume Encyclopaedic Dictionary across twelve national campuses.",
    scripturalSignificance:
      "Bridges Ashtadhyayi morphological rigor with modern NLP parsers so students can analyze Sandhi, Samasa, Karaka, and Chhandas in primary Vedic texts.",
    sourceName: "Central Sanskrit University",
    relatedTab: "csu_sanskrit_nic",
    relatedTabLabel: "Open CSU Portal & Tools"
  },
  {
    id: "veda-pathana-shukla-yajurveda",
    category: "Vedic Research",
    dateLabel: "2025–2026",
    headline:
      "Oral preservation of 2,000-mantra Dandakrama Parayana & 11 Veda Pathana Vikritis celebrated across Vedic Pathashalas",
    summary:
      "Contemporary Vedic scholars continue safeguarding all eleven canonical modes of recitation—Samhita, Pada, Krama, Jata, Mala, Shikha, Rekha, Dhwaja, Danda, Ratha, and Ghana Patha—checksum-protecting every accent (Udatta, Anudatta, Svarita) against textual drift.",
    scripturalSignificance:
      "Demonstrates lossless human oral transmission spanning millennia, complemented by NBRC neuro-plasticity findings on hippocampal and cortical growth in Vedic Pandits.",
    sourceName: "Vedic Pathashala & IKS Archive",
    relatedTab: "veda_pathana",
    relatedTabLabel: "Enter Veda Pathana Studio"
  },
  {
    id: "shodasha-sanskars-grihya-sutra",
    category: "Vedic Research",
    dateLabel: "Canonical Study",
    headline:
      "Cross-branch Grihya Sutra concordance aligns Paraskara, Ashvalayana, Apastamba & Gobhila guides for the 16 Vedic Sanskars",
    summary:
      "Scholars map all 16 lifecycle sacraments (Garbhadhana through Antyeshti) alongside Gautama Dharma Sutra's 40-Samskara schema culminating in the 8 Ashta Atma-Gunas (Compassion, Forbearance, Non-envy, Purity, Equanimity, Auspiciousness, Generosity, Contentment).",
    scripturalSignificance:
      "Connects Vedic household mantras directly with Nishkama ethical cultivation and astrological Muhurta norms.",
    sourceName: "Granth Shastra Research Archive",
    relatedTab: "shodasha_sanskars",
    relatedTabLabel: "Open 16 Vedic Sanskars"
  }
];
