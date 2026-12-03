import {
  SanskarItem,
  SanskarPhilosophyPillar,
  SamanyaPrakaranaStep,
  GrihyaSutraConcordanceRow,
  SanskarMantra,
  SanskarMuhurtaSpec,
  SanskarSutraVariant,
  SanskarSamagriItem
} from "../types/sanskarAndDevataTypes";
import { SHODASHA_SAMSKARAS_CORPUS } from "./sanskarsCorpus";

export const SAMSKAR_PHILOSOPHY_PILLARS: SanskarPhilosophyPillar[] = [
  {
    id: "vyutpatti",
    sanskritTerm: "संस्कार-व्युत्पत्तिः (सम् + कृ + घञ्)",
    title: "Etymology & Classical Definition of Sanskara",
    shloka: `संस्कारो नाम स भवति यस्मिञ्जाते पदार्थो भवति योग्यः कस्यचिदर्थस्य ।`,
    transliteration: "saṁskāro nāma sa bhavati yasmiñjāte padārtho bhavati yogyaḥ kasyacidarthasya |",
    source: "Shabara Bhashya on Jaimini Purva Mimamsa Sutra 3.1.3",
    explanation:
      "Derived from the prefix 'sam' (complete/harmonious), root 'kri' (action/refinement), and suffix 'ghan', Sanskara literally means purifying, polishing, and rendering a person or substance fit for a higher spiritual or cosmic purpose—just as raw gold is refined in fire before it can become a sacred vessel.",
    hindiSummary:
      "‘सम्’ उपसर्ग पूर्वक ‘कृ’ धातु से ‘घञ्’ प्रत्यय लगकर ‘संस्कार’ शब्द बनता है। इसका अर्थ है—दोषों का परिमार्जन (शुद्धि) और सद्गुणों का आधान, जिससे जीव ब्रह्म-साक्षात्कार एवं धर्म-पालन के योग्य बनता है।"
  },
  {
    id: "doshapanayana_gunadhana",
    sanskritTerm: "दोषपनयनम् एवं गुणाधानम् (बीज-गर्भ-दोष-मार्जनम्)",
    title: "Eradication of Congenital Impurities & Infusion of Virtues",
    shloka: `गार्भैर्होमैर्जातकर्मचौडमौञ्जीनिबन्धनैः ।
बैजिकं गार्भिकं चैनो द्विजानामपमृज्यते ॥`,
    transliteration:
      "gārbhairhomairjātakarmacauḍamauñjīnibandhanaiḥ |\nbaijikaṁ gārbhikaṁ caino dvijānāmapamṛjyate ||",
    source: "Manu Smriti 2.27 & Yajnavalkya Smriti 1.13",
    explanation:
      "Every human embodiment inherits subtle genetic (Baijika) and uterine/environmental (Garbhika) impressions. Vedic Sanskaras operate twofold: Doshapanayana clears inherited karmic and physiological imbalances, while Gunadhana seeds Sattva, clarity, longevity, and dharma-orientation at critical neuro-developmental windows.",
    hindiSummary:
      "मनुस्मृति के अनुसार गर्भाधान आदि होम, जातकर्म, चूड़ाकर्म और मौञ्जीबन्धन (उपनयन) द्वारा माता-पिता के बीज और गर्भजनित सूक्ष्म दोष दूर होते हैं तथा बालक में मेधा, आयु और तेज की प्रतिष्ठा होती है।"
  },
  {
    id: "vyasa_codification",
    sanskritTerm: "षोडश-संस्कार-गणना (व्यास-स्मृति १.१३–१५)",
    title: "Canonical Enumeration of the 16 Shodasha Sanskaras",
    shloka: `गर्भाधानं पुंसवनं सीमन्तो जातकर्म च ।
नामक्रिया निष्क्रमणमन्नाशनं वपनक्रिया ॥
कर्णवेधो व्रतादेशो वेदारम्भक्रियाविधिः ।
केशान्तः स्नानमुद्वाहो विवाहाग्निपरिग्रहः ॥`,
    transliteration:
      "garbhādhānaṁ puṁsavanaṁ sīmanto jātakarma ca |\nnāmakriyā niṣkramaṇamannāśanaṁ vapanakriyā ||\nkarṇavedho vratādeśo vedārambhakriyāvidhiḥ |\nkeśāntaḥ snānamudvāho vivāhāgniparigrahaḥ ||",
    source: "Vyasa Smriti 1.13–15 (Traditional 16 Sequence)",
    explanation:
      "While Gautama Dharma Sutra counts 40 sacraments (16 personal + 21 Yajnas + 8 Atma-gunas) and Angirasa lists 25, classical Sanatan Dharma tradition synthesized by Vyasa Smriti, Maharshi Dayananda's Sanskar Vidhi, and Rajbali Pandey establishes the 16 canonical stages spanning pre-conception through final dissolution (Antyeshti).",
    hindiSummary:
      "यद्यपि गौतम धर्मसूत्र में ४० संस्कार वर्णित हैं, तथापि व्यास स्मृति और लोक-परम्परा में गर्भाधान से लेकर अन्त्येष्टि तक मानव जीवन को देवत्व की ओर मोड़ने वाले १६ प्रमुख संस्कार ही ‘षोडश संस्कार’ के रूप में सर्वमान्य हैं।"
  },
  {
    id: "atma_guna_crown",
    sanskritTerm: "अष्टात्मगुणाः (आन्तरिक-संस्कार-सिद्धिः)",
    title: "Outer Rites Must Culminate in the 8 Virtues of the Soul",
    shloka: `यस्यैते चत्वारिंशत् संस्काराः न चाष्टावात्मगुणाः, न स ब्रह्मणः सायुज्यं गच्छति ।
यस्य तु खलु चत्वारिंशत् संस्काराणामेकदेशोऽप्यष्टावात्मगुणाः, स ब्रह्मणः सायुज्यं गच्छति ॥`,
    transliteration:
      "yasyaite catvāriṁśat saṁskārāḥ na cāṣṭāvātmaguṇāḥ, na sa brahmaṇaḥ sāyujyaṁ gacchati |\nyasya tu khalu catvāriṁśat saṁskārāṇāmekadeśo'pyaṣṭāvātmaguṇāḥ, sa brahmaṇaḥ sāyujyaṁ gacchati ||",
    source: "Gautama Dharma Sutra 1.8.24–25",
    explanation:
      "The Rishis explicitly guard against empty ritualism. Without the 8 inner virtues—Daya (compassion), Kshanti (forbearance), Anasuya (non-envy), Shaucha (purity), Anayasa (ease/equanimity), Mangala (benevolence), Akarpanya (generosity), and Aspriha (freedom from greed)—even all 40 outer rituals cannot yield liberation.",
    hindiSummary:
      "महर्षि गौतम स्पष्ट चेतावनी देते हैं कि यदि व्यक्ति में दया, क्षान्ति, अनसूया, शौच, अनायास, मङ्गल, अकार्पण्य और अस्पृहा ये ८ आत्मगुण न हों, तो बाह्य ४० संस्कार भी ब्रह्म-सायुज्य नहीं दिला सकते।"
  }
];

export const SAMANYA_PRAKARANA_STEPS: SamanyaPrakaranaStep[] = [
  {
    stepNumber: 1,
    phase: "purvanga",
    sanskritName: "पवित्रीकरणम् (अन्तर्बाह्य-शुद्धिः)",
    englishName: "Sanctification with Sacred Water",
    mantraSanskrit: `ॐ अपवित्रः पवित्रो वा सर्वावस्थां गतोऽपि वा ।
यः स्मरेत् पुण्डरीकाक्षं स बाह्याभ्यन्तरः शुचिः ॥`,
    transliteration:
      "om apavitraḥ pavitro vā sarvāvasthāṁ gato'pi vā |\nyaḥ smaret puṇḍarīkākṣaṁ sa bāhyābhyantaraḥ śuciḥ ||",
    meaning:
      "Whether pure or impure, in whatever condition one may be, whoever remembers the Lotus-Eyed Lord Vishnu becomes purified both inwardly and outwardly.",
    instructions:
      "Hold water in the left palm and sprinkle upon the head and seated posture using the ring finger or Kusha blade while sitting facing East or North."
  },
  {
    stepNumber: 2,
    phase: "purvanga",
    sanskritName: "आचमनम् (त्रिवार-जलपानम्)",
    englishName: "Triple Sipping of Consecrated Water",
    mantraSanskrit: `ॐ अमृतोपस्तरणमसि स्वाहा ।
ॐ अमृतापिधानमसि स्वाहा ।
ॐ सत्यं यशः श्रीर्मयि श्रीः श्रयतां स्वाहा ॥`,
    transliteration:
      "om amṛtopastaraṇamasi svāhā |\nom amṛtāpidhānamasi svāhā |\nom satyaṁ yaśaḥ śrīrmayi śrīḥ śrayatāṁ svāhā ||",
    meaning:
      "Thou art the auspicious substratum of immortality; thou art the veil of nectar; may Truth, Noble Fame, and Spiritual Radiance abide in me.",
    instructions:
      "Take three small sips of clean water from the base of the right thumb (Brahma-tirtha) with each mantra, then wash hands."
  },
  {
    stepNumber: 3,
    phase: "purvanga",
    sanskritName: "शिखा-बन्धनम् एवं प्राणायामः",
    englishName: "Crowning Intention & Breath Harmonization",
    mantraSanskrit: `ॐ भूर्भुवः स्वः महः जनः तपः सत्यम् ।
ॐ तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि । धियो यो नः प्रचोदयात् ।
ॐ आपो ज्योति रसोऽमृतं ब्रह्म भूर्भुवः स्वरोम् ॥`,
    transliteration:
      "om bhūrbhuvaḥ svaḥ mahaḥ janaḥ tapaḥ satyam |\nom tatsaviturvareṇyaṁ bhargo devasya dhīmahi | dhiyo yo naḥ pracodayāt |\nom āpo jyoti raso'mṛtaṁ brahma bhūrbhuvaḥ svarom ||",
    meaning:
      "Invoking the seven cosmic planes alongside the Savitur Gayatri and the nectarine luminous Reality of Brahman.",
    instructions:
      "Perform three slow cycles of Puraka (inhalation), Kumbhaka (retention with Gayatri mantra), and Rechaka (exhalation) to calm Prana and Manas."
  },
  {
    stepNumber: 4,
    phase: "purvanga",
    sanskritName: "स्वस्तिवाचनम् (मङ्गल-घोषः)",
    englishName: "Universal Auspicious Invocation",
    mantraSanskrit: `ॐ गणानां त्वा गणपतिं हवामहे प्रियाणां त्वा प्रियपतिं हवामहे ।
निधीनां त्वा निधिपतिं हवामहे वसो मम ॥
आ नो भद्राः क्रतवो यन्तु विश्वतः ॥`,
    transliteration:
      "om gaṇānāṁ tvā gaṇapatiṁ havāmahe priyāṇāṁ tvā priyapatiṁ havāmahe |\nnidhīnāṁ tvā nidhipatiṁ havāmahe vaso mama || ā no bhadrāḥ kratavo yantu viśvataḥ ||",
    meaning:
      "We invoke Thee, Lord of cosmic hosts, Beloved of the virtuous, Guardian of all treasures. May noble, auspicious thoughts come to us from every direction of the universe.",
    instructions:
      "Hold Akshata (unbroken rice) and flowers in folded hands before Ganeshji and the Kalasha; offer them gently at the end of the invocation."
  },
  {
    stepNumber: 5,
    phase: "purvanga",
    sanskritName: "देश-काल-सङ्कल्पः",
    englishName: "Space-Time Cosmic Vow",
    mantraSanskrit: `ॐ विष्णुर्विष्णुर्विष्णुः... अद्य अमुक-संवत्सरे अमुक-मासे अमुक-तिथौ अमुक-गोत्रोत्पन्नः अमुक-शर्मा/वर्मा मम सपरिवारस्य कायिक-वाचिक-मानसिक-दोष-निवृत्तये अमुक-संस्कार-कर्म अहं करिष्ये ॥`,
    transliteration:
      "om viṣṇurviṣṇurviṣṇuḥ... adya amuka-saṁvatsare amuka-māse amuka-tithau amuka-gotrotpannaḥ amuka-śarmā... amuka-saṁskāra-karma ahaṁ kariṣye ||",
    meaning:
      "Anchoring the individual rite within cosmic Kalpa, Manvantara, Yuga, solar Ayana, Ritu, Masa, Paksha, Tithi, Nakshatra, and ancestral Gotra.",
    instructions:
      "Hold water, rice, Kusha blade, and coin in right palm while reciting the customized Sankalpa (available in the Sankalpa Builder tab), then release onto a copper plate."
  },
  {
    stepNumber: 6,
    phase: "purvanga",
    sanskritName: "कलश-स्थापनम् एवं पञ्चदेवता-पूजनम्",
    englishName: "Sacred Pitcher & Five-Deity Consecration",
    mantraSanskrit: `ॐ कलशस्य मुखे विष्णुः कण्ठे रुद्रः समाश्रितः ।
मूले त्वस्य स्थितो ब्रह्मा मध्ये मातृगणाः स्मृताः ॥`,
    transliteration:
      "om kalaśasya mukhe viṣṇuḥ kaṇṭhe rudraḥ samāśritaḥ |\nmūle tvasya sthito brahmā madhye mātṛgaṇāḥ smṛtāḥ ||",
    meaning:
      "At the mouth of the sacred Kalasha abides Vishnu, at its neck Rudra, at its base Brahma, and in its center all the divine Mother energies and sacred rivers.",
    instructions:
      "Place a copper/earthen Kalasha over an Ashtadala lotus drawn in rice; add Gangajal, Sarvaushadhi, Supari, coin, mango leaves, and coconut with red thread (Mauli)."
  },
  {
    stepNumber: 7,
    phase: "pradhana_agni",
    sanskritName: "अग्नि-स्थापनम् एवं समिधाधानम्",
    englishName: "Kindling & Invoking the Vedic Fire",
    mantraSanskrit: `ॐ भूर्भुवः स्वर्द्यौरिव भूम्ना पृथिवीव वरिम्णा ।
तस्यास्ते पृथिवी देवयजनि पृष्ठेऽग्निमन्नादमन्नाद्यायादधे ॥`,
    transliteration:
      "om bhūrbhuvaḥ svardyauriva bhūmnā pṛthivīva varimṇā |\ntasyāste pṛthivī devayajani pṛṣṭhe'gnimannādamannādyāyādadhe ||",
    meaning:
      "Like Heaven in vastness and Earth in expanse—upon this sacred altar of Mother Earth, I establish thee, O Agni, purifier and receiver of offerings.",
    instructions:
      "Prepare the Homa Kunda with sand bed, arrange mango/palasha/peepal wood, light camphor/wick while reciting Agni-sthana mantras, and offer three ghee-dipped Samidhas."
  },
  {
    stepNumber: 8,
    phase: "pradhana_agni",
    sanskritName: "आघार-आज्यभाग-आहुतिः",
    englishName: "Opening Ghee Oblations to Prajapati & Agni-Soma",
    mantraSanskrit: `ॐ प्रजापतये स्वाहा । इदं प्रजापतये इदं न मम ॥
ॐ अग्नये स्वाहा । इदं अग्नये इदं न मम ॥
ॐ सोमाय स्वाहा । इदं सोमाय इदं न मम ॥`,
    transliteration:
      "om prajāpataye svāhā | idaṁ prajāpataye idaṁ na mama ||\nom agnaye svāhā | idaṁ agnaye idaṁ na mama ||\nom somāya svāhā | idaṁ somāya idaṁ na mama ||",
    meaning:
      "This oblation is offered to Prajapati / Agni / Soma—it is Thine, not mine ('Idam na mama'—dissolving ego ownership).",
    instructions:
      "Pour continuous streams of pure A2 cow ghee toward the northeast and southeast corners of the sacred fire with wooden Sruva."
  },
  {
    stepNumber: 9,
    phase: "pradhana_agni",
    sanskritName: "प्रधान-संस्कार-कर्म एवं विशेष-आहुतिः",
    englishName: "Core Specific Sanskar Rite & Gayatri Homa",
    mantraSanskrit: `ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि । धियो यो नः प्रचोदयात् स्वाहा ॥
इदं सवित्रे गायत्र्यै इदं न मम ॥`,
    transliteration:
      "om bhūrbhuvaḥ svaḥ tatsaviturvareṇyaṁ bhargo devasya dhīmahi | dhiyo yo naḥ pracodayāt svāhā || idaṁ savitre gāyatryai idaṁ na mama ||",
    meaning:
      "Offering 5, 11, or 24 Gayatri Ahutis alongside the specific Mantras of the Sanskar being performed.",
    instructions:
      "Execute the central distinct kriya of the specific Sanskara (e.g. Medha-janana, Namakarana, Annaprashana, Chudakarana, Upanayana, or Saptapadi) right here."
  },
  {
    stepNumber: 10,
    phase: "uttaranga",
    sanskritName: "स्विष्टकृत्-आहुतिः (प्रमाद-क्षमापणम्)",
    englishName: "Atonement Oblation for Unintentional Omissions",
    mantraSanskrit: `ॐ यदस्य कर्मणोऽत्यरीरिचं यद्वा न्यूनमिहाकरम् ।
अग्निष्टत् स्विष्टकृद्विद्वान् सर्वं स्विष्टं सुहुतं करोतु मे स्वाहा ॥`,
    transliteration:
      "om yadasya karmaṇo'tyarīricaṁ yadvā nyūnamihākaram |\nagniṣṭat sviṣṭakṛdvidvān sarvaṁ sviṣṭaṁ suhutaṁ karotu me svāhā ||",
    meaning:
      "Whatever in this ritual I may have performed in excess or omitted through human limitation, may the all-knowing Agni Svishtakrit render it completely pure and auspicious.",
    instructions:
      "Offer the final ghee/charu spoon into the north-east quadrant of the flame."
  },
  {
    stepNumber: 11,
    phase: "uttaranga",
    sanskritName: "पूर्णाहुतिः एवं वसोधारा",
    englishName: "The Full Offering of Surrender",
    mantraSanskrit: `ॐ पूर्णमदः पूर्णमिदं पूर्णात्पूर्णमुदच्यते ।
पूर्णस्य पूर्णमादाय पूर्णमेवावशिष्यते ॥ स्वाहा ॥`,
    transliteration:
      "om pūrṇamadaḥ pūrṇamidaṁ pūrṇātpūrṇamudacyate |\npūrṇasya pūrṇamādāya pūrṇamevāvaśiṣyate || svāhā ||",
    meaning:
      "That Supreme Reality is Infinite Whole; this manifested cosmos is Infinite Whole. Even when the Whole emerges from the Whole, the Infinite Whole alone remains.",
    instructions:
      "All primary performers stand together holding a whole coconut wrapped in red cloth with betel nut and ghee, offering it solemnly into the central flame."
  },
  {
    stepNumber: 12,
    phase: "uttaranga",
    sanskritName: "भस्म-धारणम्, आरती एवं शान्ति-पाठः",
    englishName: "Sacred Ash Blessing, Aarati & Universal Peace",
    mantraSanskrit: `ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः ।
वनस्पतयः शान्तिर्विश्वेदेवाः शान्तिर्ब्रह्म शान्तिः सर्वं शान्तिः शान्तिरेव शान्तिः सा मा शान्तिरेधि ॥
ॐ शान्तिः शान्तिः शान्तिः ॥`,
    transliteration:
      "om dyauḥ śāntirantarikṣaṁ śāntiḥ pṛthivī śāntirāpaḥ śāntiroṣadhayaḥ śāntiḥ |\nvanaspatayaḥ śāntirviśvedevāḥ śāntirbrahma śāntiḥ sarvaṁ śāntiḥ śāntireva śāntiḥ sā mā śāntiredhi ||",
    meaning:
      "May peace radiate in Heaven, the mid-space, Earth, Waters, Medicinal Herbs, Forests, Divine Forces, Vedic Knowledge, and in every atom of existence.",
    instructions:
      "Apply cooled sacred Homa-Bhasma to forehead, throat, and heart; distribute Prasad/Charu; seek blessings of elders (Ashirvachana) and offer Dakshina."
  }
];

export const GRIHYA_SUTRA_CONCORDANCE: GrihyaSutraConcordanceRow[] = [
  {
    sanskarNumber: 1,
    name: "Garbhadhana",
    sanskrit: "गर्भाधान",
    vyasaSmriti: "1.13 (Listed #1)",
    paraskaraShuklaYajur: "1.11 (Chaturthi-karma & Ritu-gamana)",
    ashvalayanaRig: "1.13.1 (Merged with Ritu-sangama)",
    apastambaKrishnaYajur: "8.11–13 (Garbha-lambhana)",
    gobhilaSama: "2.5 (Ritu-sangamana)",
    gautamaDharmaSutra: "Implicit in Grihastha Dharma"
  },
  {
    sanskarNumber: 2,
    name: "Pumsavana",
    sanskrit: "पुंसवन",
    vyasaSmriti: "1.13 (Listed #2)",
    paraskaraShuklaYajur: "1.14 (3rd month Pushya Nakshatra)",
    ashvalayanaRig: "1.13.2–7 (3rd month; barley & curd)",
    apastambaKrishnaYajur: "14.9–10 (Tishya Nakshatra)",
    gobhilaSama: "2.6 (3rd month Nyagrodha sap)",
    gautamaDharmaSutra: "1.8.14 (#2 of 40)"
  },
  {
    sanskarNumber: 3,
    name: "Simantonnayana",
    sanskrit: "सीमन्तोन्नयन",
    vyasaSmriti: "1.13 (Listed #3)",
    paraskaraShuklaYajur: "1.15 (6th or 8th month)",
    ashvalayanaRig: "1.14 (4th month waxing moon)",
    apastambaKrishnaYajur: "14.1–8 (First pregnancy 4th month)",
    gobhilaSama: "2.7 (4th, 6th, or 8th month)",
    gautamaDharmaSutra: "1.8.14 (#3 of 40)"
  },
  {
    sanskarNumber: 4,
    name: "Jatakarma",
    sanskrit: "जातकर्म",
    vyasaSmriti: "1.13 (Listed #4)",
    paraskaraShuklaYajur: "1.16 (Before cord cutting; Medha-janana)",
    ashvalayanaRig: "1.15.1–3 (Gold-rubbed ghee & honey)",
    apastambaKrishnaYajur: "15.1–7 (Ayushya & Medha rites)",
    gobhilaSama: "2.7.17–23 (Vrihi/Yava rubbing)",
    gautamaDharmaSutra: "1.8.14 (#4 of 40)"
  },
  {
    sanskarNumber: 5,
    name: "Namakarana",
    sanskrit: "नामकरण",
    vyasaSmriti: "1.13 (Listed #5)",
    paraskaraShuklaYajur: "1.17 (10th or 12th day; even syllables)",
    ashvalayanaRig: "1.15.4–8 (2 or 4 syllables; Nakshatra name)",
    apastambaKrishnaYajur: "15.8–11 (10th day post-birth)",
    gobhilaSama: "2.8.8–18 (10th/12th day)",
    gautamaDharmaSutra: "1.8.14 (#5 of 40)"
  },
  {
    sanskarNumber: 6,
    name: "Nishkramana",
    sanskrit: "निष्क्रमण",
    vyasaSmriti: "1.13 (Listed #6)",
    paraskaraShuklaYajur: "1.17.5–6 (4th month Sun darshana)",
    ashvalayanaRig: "Omitted as separate rite (covered in birth)",
    apastambaKrishnaYajur: "16.1–2 (Adityam darshayati)",
    gobhilaSama: "2.8.1–7 (Moon-darshana in 3rd fortnight)",
    gautamaDharmaSutra: "Merged in early childhood rites"
  },
  {
    sanskarNumber: 7,
    name: "Annaprashana",
    sanskrit: "अन्नप्राशन",
    vyasaSmriti: "1.13 (Listed #7)",
    paraskaraShuklaYajur: "1.19 (6th month; dadhi, madhu, ghrita)",
    ashvalayanaRig: "1.16 (6th month; tailored foods)",
    apastambaKrishnaYajur: "16.1–2 (6th month solid rice)",
    gobhilaSama: "Included under Smriti tradition",
    gautamaDharmaSutra: "1.8.14 (#6 of 40)"
  },
  {
    sanskarNumber: 8,
    name: "Chudakarana",
    sanskrit: "चूड़ाकरण (मुण्डन)",
    vyasaSmriti: "1.14 (Listed #8)",
    paraskaraShuklaYajur: "2.1 (1st or 3rd year; Shikha kept)",
    ashvalayanaRig: "1.17 (3rd year; Kshura mantras)",
    apastambaKrishnaYajur: "16.3–11 (3rd year Shikha placement)",
    gobhilaSama: "2.9 (3rd year tonsure)",
    gautamaDharmaSutra: "1.8.14 (#7 of 40)"
  },
  {
    sanskarNumber: 9,
    name: "Karnavedha",
    sanskrit: "कर्णवेध",
    vyasaSmriti: "1.14 (Listed #9)",
    paraskaraShuklaYajur: "Paraskara Parishishta (Sushruta 16.1)",
    ashvalayanaRig: "Added in Ashvalayana Parishishta",
    apastambaKrishnaYajur: "Sushruta & Katyayana Sutra",
    gobhilaSama: "Khadira / Smriti Chandrika",
    gautamaDharmaSutra: "Sushruta Sharira 16 & Smriti"
  },
  {
    sanskarNumber: 10,
    name: "Vidyarambha",
    sanskrit: "विद्यारम्भ (अक्षरारम्भ)",
    vyasaSmriti: "1.14 (Implicit prior to Vratadesha)",
    paraskaraShuklaYajur: "5th year Uttara-ayana (Katyayana)",
    ashvalayanaRig: "Vishvamitra & Brihaspati Smriti",
    apastambaKrishnaYajur: "5th year (Markandeya Purana)",
    gobhilaSama: "Paddhati manuals (Aksharabhyasa)",
    gautamaDharmaSutra: "Pre-Upanayana preparation"
  },
  {
    sanskarNumber: 11,
    name: "Upanayana",
    sanskrit: "उपनयन (यज्ञोपवीत)",
    vyasaSmriti: "1.14 (Vratadesha #10/#11)",
    paraskaraShuklaYajur: "2.2–5 (8th–16th yr; Gayatri Upadesha)",
    ashvalayanaRig: "1.19–22 (Ajina, Danda, Mekhala)",
    apastambaKrishnaYajur: "10–11 (Spring/Summer/Autumn by Varna)",
    gobhilaSama: "2.10 (Detailed Yajnopavita rite)",
    gautamaDharmaSutra: "1.8.14 (#8 of 40 — Gateway to Veda)"
  },
  {
    sanskarNumber: 12,
    name: "Vedarambha",
    sanskrit: "वेदारम्भ",
    vyasaSmriti: "1.14 (Vedarambha-kriya-vidhi)",
    paraskaraShuklaYajur: "2.5 (Shravana Purnima Upakarma)",
    ashvalayanaRig: "1.22.15–29 (Chaturveda opening)",
    apastambaKrishnaYajur: "11 (Mahanamni & Mahavrata)",
    gobhilaSama: "3.1–3 (Upakarma & Vrata)",
    gautamaDharmaSutra: "1.8.14 (Chatur-Veda Vrata #9–12)"
  },
  {
    sanskarNumber: 13,
    name: "Keshanta",
    sanskrit: "केशान्त (गोदान)",
    vyasaSmriti: "1.15 (Listed #13)",
    paraskaraShuklaYajur: "2.1.18–24 (16th year Godana)",
    ashvalayanaRig: "1.18 (16th year first beard shave)",
    apastambaKrishnaYajur: "16.12–14 (16th year; Go-dakshina)",
    gobhilaSama: "3.1.1–9 (16th year Godana-vrata)",
    gautamaDharmaSutra: "1.8.14 (#13 of 40)"
  },
  {
    sanskarNumber: 14,
    name: "Samavartana",
    sanskrit: "समावर्तन (स्नान)",
    vyasaSmriti: "1.15 (Snana #14)",
    paraskaraShuklaYajur: "2.6–8 (Snataka vows & homecoming)",
    ashvalayanaRig: "3.8–9 (8 Kalasha bath & ornaments)",
    apastambaKrishnaYajur: "12–13 (Snataka dharma)",
    gobhilaSama: "3.4 (Completion of Brahmacharya)",
    gautamaDharmaSutra: "1.8.14 (#14 of 40)"
  },
  {
    sanskarNumber: 15,
    name: "Vivaha",
    sanskrit: "विवाह",
    vyasaSmriti: "1.15 (Udvaha #15)",
    paraskaraShuklaYajur: "1.4–9 (Panigrahana, Laja, Saptapadi)",
    ashvalayanaRig: "1.5–8 (Kanyadana, Ashmarohana, Dhruva)",
    apastambaKrishnaYajur: "1.1–3 (8 forms & Agni-parinayana)",
    gobhilaSama: "2.1–4 (Detailed Saptapadi)",
    gautamaDharmaSutra: "1.8.14 (#15 — Sahadharma-charini)"
  },
  {
    sanskarNumber: 16,
    name: "Antyeshti",
    sanskrit: "अन्त्येष्टि",
    vyasaSmriti: "1.15 (Pitrimedha / Final Sacrifice)",
    paraskaraShuklaYajur: "3.10 (Ashaucha & Udaka-dana)",
    ashvalayanaRig: "4.1–6 (Smashaana, Kravyada Agni, Asthi)",
    apastambaKrishnaYajur: "Pitrimedha Sutras (Baudhayana)",
    gobhilaSama: "Pitrimedha & Shraddha Kalpa",
    gautamaDharmaSutra: "1.8.14 (#16 — Culmination of Life-Yajna)"
  }
];

interface SanskarEnrichmentPatch {
  hindiTitle: string;
  etymology: string;
  presidingDevatas: string[];
  ashramaAndPurushartha: string;
  koshaTarget: string;
  muhurtaSpec: SanskarMuhurtaSpec;
  grihyaSutraVariants: SanskarSutraVariant[];
  vidhiNishedha: { dos: string[]; donts: string[] };
  samagriDetailed: SanskarSamagriItem[];
  extraMantras: SanskarMantra[];
  primaryMantraHindi: string;
}

const ENRICHMENT_BY_ID: Record<string, SanskarEnrichmentPatch> = {
  garbhadhana: {
    hindiTitle: "गर्भाधान संस्कार (सुसन्तति एवं चैतन्य-आवाहन)",
    etymology: "गर्भः आधीयते अस्मिन् कर्मणि — That sacred act wherein a noble embryonic life-seed is consciously installed.",
    presidingDevatas: ["Lord Vishnu", "Prajapati", "Tvashta", "Dhatri", "Sinivali", "Saraswati", "Ashvini Kumaras"],
    ashramaAndPurushartha: "Grihastha Ashrama · Dharma & Praja-Rina (Repaying Debt to Ancestors)",
    koshaTarget: "Annamaya & Pranamaya Seed Matrix",
    muhurtaSpec: {
      nakshatras: "Rohini, Mrigashira, Anuradha, Hasta, Uttara Phalguni, Uttara Ashadha, Uttara Bhadrapada, Shravana, Dhanishtha, Shatabhisha, Swati",
      tithis: "Shukla/Krishna 2, 3, 5, 7, 10, 12, 13 (Avoid 4, 6, 8, 9, 14, Amavasya, Purnima)",
      varas: "Monday, Wednesday, Thursday, Friday (Sattvic planetary rulers)",
      lagnaNotes: "Even signs or auspicious benefics in Kendra/Trikona; 8th house completely vacant",
      prohibited: "First 4 nights of cycle, Parva days (Ekadashi, eclipses), daytime union, or agitated mental states"
    },
    grihyaSutraVariants: [
      { tradition: "Shukla Yajurveda (Paraskara)", reference: "Paraskara Grihyasutra 1.11", distinguishingPractice: "Performs Chaturthikarma Homa with Sthali-paka before invoking Vishnu-Yoni Kalpana." },
      { tradition: "Rigveda (Ashvalayana)", reference: "Ashvalayana 1.13", distinguishingPractice: "Emphasizes recitation of Rigveda 10.184 while husband places right hand over wife's heart." },
      { tradition: "Brihadaranyaka Upanishad", reference: "6.4.19–22", distinguishingPractice: "Prescribes specific dietary regimens (milk-rice cooked with ghee or sesame) depending on virtues sought." }
    ],
    vidhiNishedha: {
      dos: [
        "Both spouses observe Sattvic diet, calm breathwork, and loving mutual harmony prior to the night.",
        "Chant the Garbha-raksha mantras and pray specifically for a righteous, compassionate soul."
      ],
      donts: [
        "Never perform during anger, intoxication, grief, illness, or physical exhaustion.",
        "Avoid the first four menstrual nights and solar/lunar eclipse periods."
      ]
    },
    samagriDetailed: [
      { item: "Indigenous A2 Cow Ghee", quantity: "250 g", symbolism: "Fuel of divine Agni and Ojas nourishment" },
      { item: "Akshata (Haldi-dyed unbroken rice)", quantity: "100 g", symbolism: "Unbroken, prosperous family lineage" },
      { item: "Panchamrita (Milk, Curd, Ghee, Honey, Jaggery)", quantity: "1 cup", symbolism: "Harmonization of the five elements" },
      { item: "Kusha Grass & Copper Kalasha", quantity: "1 set", symbolism: "Grounding of subtle bio-magnetic currents" }
    ],
    primaryMantraHindi:
      "हे सर्वव्यापक विष्णु इस पवित्र गर्भ को सुसंस्कृत करें, त्वष्टा शिशु के सुन्दर अंगों का निर्माण करें, प्रजापति दिव्य जीवन-रस सिञ्चित करें, तथा अश्विनीकुमार व सरस्वती उत्तम मेधा युक्त गर्भ को धारण कराएँ।",
    extraMantras: [
      {
        id: "garbhadhana_heart_mantra",
        title: "Prajapati Garbha-Sthapana Mantra (बृहदारण्यक ६.४.२१)",
        sanskrit: `ॐ आ ते गर्भो योनिमेतु पुमान् बाण इवेषुधिम् ।
आ वीरो जायतां पुत्रस्ते दशमास्यः ॥`,
        transliteration: "om ā te garbho yonimetu pumān bāṇa iveṣudhim | ā vīro jāyatāṁ putraste daśamāsyaḥ ||",
        meaning: "May a noble, vibrant life-force enter smoothly like an arrow finding its quiver, and in the tenth lunar month may a courageous, radiant child be born.",
        hindiMeaning: "जैसे तरकश में दिव्य बाण स्थिर होता है, वैसे ही तेजस्वी प्राण गर्भ में स्थित हो और दसवें मास में वीर, मेधावी एवं धर्मात्मा सन्तान उत्पन्न हो।",
        sourceText: "Brihadaranyaka Upanishad 6.4.21"
      }
    ]
  },
  pumsavana: {
    hindiTitle: "पुंसवन संस्कार (गर्भ-रक्षा एवं ओज-वर्धन)",
    etymology: "पुमान् बलिष्ठः सात्त्विकः प्रसूयते अनेन — That rite which strengthens vitality, resilience, and protective energy in the developing fetus.",
    presidingDevatas: ["Prajapati", "Agni", "Vayu", "Surya", "Brihaspati", "Indra", "Soma"],
    ashramaAndPurushartha: "Prenatal Protection · Protecting Prana & Ojas",
    koshaTarget: "Pranamaya Kosha (Vital Breath Architecture)",
    muhurtaSpec: {
      nakshatras: "Pushya (most supreme), Punarvasu, Mrigashira, Hasta, Moola, Shravana",
      tithis: "Shukla Paksha 2, 3, 5, 7, 10, 11, 13",
      varas: "Sunday, Tuesday, Thursday",
      lagnaNotes: "3rd month of gestation when moon conjoins Pushya Nakshatra",
      prohibited: "Avoid Bhadra, Rikta Tithis (4, 9, 14), and Amavasya"
    },
    grihyaSutraVariants: [
      { tradition: "Shukla Yajurveda", reference: "Paraskara 1.14", distinguishingPractice: "Drops of wild Banyan (Nyagrodha) shoot juice gently administered into the mother's right nostril." },
      { tradition: "Rigveda", reference: "Ashvalayana 1.13.5", distinguishingPractice: "Places 21 barley grains dipped in curd into the expectant mother's right palm before consumption." }
    ],
    vidhiNishedha: {
      dos: [
        "Use fresh, naturally clean tender shoot of Vata (Banyan) tree pounded cleanly with milk/water.",
        "Ensure the mother remains cheerful, well-rested, and free from shock or heavy lifting."
      ],
      donts: [
        "Do not administer harsh, pungent, or excessive nasal drops.",
        "Never delay past the onset of fetal quickening if performing at canonical time."
      ]
    },
    samagriDetailed: [
      { item: "Fresh Banyan Shoot (Nyagrodha Ankura)", quantity: "2–3 shoots", symbolism: "Immortal vitality & longevity of the Banyan tree" },
      { item: "Fresh Cow Curd & Barley Grains", quantity: "1 small bowl", symbolism: "Nourishment of Shukra & Ojas Dhatus" },
      { item: "Kusha Ring (Pavitri) & Gangajal", quantity: "1 set", symbolism: "Sanctification of nasal passage (Nasya)" }
    ],
    primaryMantraHindi:
      "अग्नि, वायु, सूर्य, बृहस्पति और समस्त दिव्य शक्तियाँ इस गर्भस्थ शिशु को अदम्य प्राण-बल, सुदृढ़ देह एवं सात्त्विक तेज प्रदान करें।",
    extraMantras: [
      {
        id: "pumsavana_supratishtha",
        title: "Garbha Raksha Soma Mantra (ऋग्वेद १०.१६२.१)",
        sanskrit: `ॐ ब्रह्मणाग्निः संविदानो रक्षोहा बाधतामितः ।
अमीवा यस्ते गर्भं दुर्णामा योनिमाशये ॥`,
        transliteration: "om brahmaṇāgniḥ saṁvidāno rakṣohā bādhatāmitaḥ | amīvā yaste garbhaṁ durṇāmā yonimāśaye ||",
        meaning: "May Agni, united with Vedic prayer, expel every disease, distress, and adverse shadow that might afflict the growing embryo.",
        hindiMeaning: "वेद-मन्त्रों से समन्वित दिव्य अग्निदेव गर्भ में आने वाले समस्त रोगों, व्याधियों और नकारात्मक प्रभावों को यहाँ से दूर भगाएँ।",
        sourceText: "Rigveda 10.162.1"
      }
    ]
  },
  simantonnayana: {
    hindiTitle: "सीमन्तोन्नयन संस्कार (गर्भिणी-प्रसन्नता एवं गर्भ-संस्कार)",
    etymology: "सीमन्तस्य उन्नयनं यस्मिन् कर्मणि — Ritual uplifting of the mother's hair-parting, elevating maternal consciousness and joyful serenity.",
    presidingDevatas: ["Raka (Goddess of Full Moon Fulfillment)", "Dhatri", "Prajapati", "Soma", "Saraswati"],
    ashramaAndPurushartha: "Prenatal Education · Awakened Fetal Consciousness (Manomaya)",
    koshaTarget: "Manomaya Kosha (Mental & Emotional Field)",
    muhurtaSpec: {
      nakshatras: "Rohini, Mrigashira, Punarvasu, Pushya, Hasta, Uttara Phalguni, Shravana",
      tithis: "Shukla Paksha 2, 3, 5, 7, 10, 11, 13",
      varas: "Monday, Wednesday, Thursday, Friday",
      lagnaNotes: "First pregnancy in 4th, 6th, or 8th month; performed during waxing Moon (Shukla Paksha)",
      prohibited: "Avoid Krishna Paksha and inauspicious yogas"
    },
    grihyaSutraVariants: [
      { tradition: "Shukla Yajurveda", reference: "Paraskara 1.15", distinguishingPractice: "Uses 3-spotted porcupine quill, Darbha blades, and Udumbara branch bearing unripe fruits." },
      { tradition: "Samaveda (Gobhila)", reference: "Gobhila 2.7", distinguishingPractice: "Includes auspicious Veena playing and songs celebrating Soma and the heroic rivers." }
    ],
    vidhiNishedha: {
      dos: [
        "Surround the mother with soothing classical music, Vedic storytelling (Abhimanyu/Prahlada ideal), and affectionate elders.",
        "Feed her nourishing sweet milk-rice (Payasam) enriched with cardamom and saffron."
      ],
      donts: [
        "Avoid loud arguments, frightening cinema/stories, or bitter harsh foods in the household.",
        "Do not deny wholesome maternal cravings (Dauhrida)."
      ]
    },
    samagriDetailed: [
      { item: "Porcupine Quill & Darbha Blades", quantity: "1 quill + 3 blades", symbolism: "Clearing mental clouds along the cranial mid-line" },
      { item: "Udumbara Branch with Green Fruits", quantity: "1 twig", symbolism: "Fertility, abundance, and continuous growth" },
      { item: "Sweet Milk Payasam & Floral Garland", quantity: "1 platter", symbolism: "Emotional joy and Soma sweetness" }
    ],
    primaryMantraHindi:
      "हे सुहृदया राका देवी! आप कृपा करके हमारी प्रार्थना सुनें और सृजन की अखंड धारा द्वारा सौ वर्ष की आयु तथा अद्भुत शौर्य व ज्ञान से युक्त सुसन्तान का पोषण करें।",
    extraMantras: [
      {
        id: "simanta_udumbara",
        title: "Soma Invocatory Blessing (पारस्कर १.१५.६)",
        sanskrit: `ॐ येनादितेः सीमानं नयति प्रजापतिर्महते सौभगाय ।
तेनाहमस्यै सीमानं नयामि प्रजामस्यै जरदष्टिं कृणोमि ॥`,
        transliteration: "om yenāditeḥ sīmānaṁ nayati prajāpatirmahate saubhagāya | tenāhamasyai sīmānaṁ nayāmi prajāmasyai jaradaṣṭiṁ kṛṇomi ||",
        meaning: "Just as Prajapati elevated the parting of Aditi for supreme auspiciousness, so do I elevate thy parting to bless our child with longevity and nobility.",
        hindiMeaning: "जिस प्रकार प्रजापति ने परम सौभाग्य के लिए देवी अदिति का सीमन्तोन्नयन किया था, उसी दिव्य भाव से मैं तुम्हारा सीमन्त संवारता हूँ जिससे सन्तान दीर्घायु व तेजस्वी हो।",
        sourceText: "Paraskara Grihyasutra 1.15.6"
      }
    ]
  },
  jatakarma: {
    hindiTitle: "जातकर्म संस्कार (नवजात शिशु स्वागत एवं मेधा-जनन)",
    etymology: "जातस्य कुमारस्य कर्म — The sacred first post-natal rite performed immediately after birth to welcome the soul and awaken intellect.",
    presidingDevatas: ["Savitri", "Saraswati", "Ashvins", "Agni", "Vayu", "Surya", "Five Pranas"],
    ashramaAndPurushartha: "Childhood Foundation · Protecting Newborn Prana & Medha",
    koshaTarget: "Annamaya & Pranamaya Stabilization",
    muhurtaSpec: {
      nakshatras: "Performed immediately upon birth regardless of tithi/vara (Naimittika Karma)",
      tithis: "Immediate (prior to cutting umbilical cord or first breastfeed if feasible)",
      varas: "Any day of birth",
      lagnaNotes: "Father notes exact birth time (Janma-Samaya) and Rashi/Nakshatra for Janma-Patrika",
      prohibited: "Never delay Medha-janana blessings unnecessarily; keep gold/honey strictly sterile and trace-minimal"
    },
    grihyaSutraVariants: [
      { tradition: "Shukla Yajurveda", reference: "Paraskara 1.16", distinguishingPractice: "Medha-Janana with ghee & honey rubbed on gold ring, plus whispering 5 Prana mantras." },
      { tradition: "Rigveda", reference: "Ashvalayana 1.15", distinguishingPractice: "Father touches infant's shoulders chanting 'Ashma bhava parashur-bhava...'." }
    ],
    vidhiNishedha: {
      dos: [
        "Ensure absolute hygiene: sterilize the gold ring/stylus and use only minuscule drop-trace on the tongue.",
        "Keep the delivery chamber warm, calm, and joyful."
      ],
      donts: [
        "Never feed raw/large quantities of honey to a newborn; traditional trace smear on cleaned gold should always obey modern neonatal hygiene.",
        "Avoid harsh lighting or jarring noise near the infant."
      ]
    },
    samagriDetailed: [
      { item: "24K Gold Ring / Suvarna Shalaka", quantity: "1 sterilized piece", symbolism: "Indestructible solar purity & intellect (Medha)" },
      { item: "Wild Honey & A2 Cow Ghee", quantity: "Drop traces", symbolism: "Sweetness of speech & unctuous vitality" },
      { item: "Smooth River Stone (Shila)", quantity: "1 clean pebble", symbolism: "Unshakeable physical and moral steadiness" }
    ],
    primaryMantraHindi:
      "मैं तुझ में भूः, भुवः, स्वः—समस्त त्रिलोकों की शक्ति स्थापित करता हूँ। देव सविता व देवी सरस्वती तुझे प्रखर मेधा दें। तू पाषाण सा दृढ़, परशु सा तीक्ष्ण और शुद्ध स्वर्ण सा अविनाशी होकर सौ शरद तक जीवित रहे।",
    extraMantras: [
      {
        id: "jatakarma_prana_mantra",
        title: "Pancha-Prana Invocation (पारस्कर १.१६.७)",
        sanskrit: `ॐ प्राणेन संदधामि त्वा अपानेन व्यानेन उदानेन समानेन ।
शतं जीव शरदः प्रजया पशुभिर्ब्रह्मवर्चसेन ॥`,
        transliteration: "om prāṇena saṁdadhāmi tvā apānena vyānena udānena samānena | śataṁ jīva śaradaḥ prajayā paśubhirbrahmavarcasena ||",
        meaning: "I harmonize thee with Prana, Apana, Vyana, Udana, and Samana; live a hundred autumns endowed with vitality and spiritual effulgence.",
        hindiMeaning: "मैं तुम्हें प्राण, अपान, व्यान, उदान और समान पञ्चप्राणों से संयुक्त करता हूँ; तुम ब्रह्मतेज व आरोग्य के साथ सौ वर्षों का जीवन प्राप्त करो।",
        sourceText: "Paraskara Grihyasutra 1.16.7"
      }
    ]
  },
  namakarana: {
    hindiTitle: "नामकरण संस्कार (नक्षत्र-अनुकूल नाम-प्रतिष्ठा)",
    etymology: "नाम क्रियते येन संस्कारेण — Bestowing a resonant, auspicious phonetic identity aligned with the natal Moon Nakshatra.",
    presidingDevatas: ["Agni", "Soma", "Natal Nakshatra Devata", "Prajapati"],
    ashramaAndPurushartha: "Childhood Identity · Acoustic Harmony & Social Recognition",
    koshaTarget: "Vijnanamaya & Social Persona Alignment",
    muhurtaSpec: {
      nakshatras: "Ashwini, Rohini, Mrigashira, Punarvasu, Pushya, Uttara Phalguni, Hasta, Chitra, Swati, Anuradha, Uttara Ashadha, Shravana, Dhanishtha, Shatabhisha, Uttara Bhadrapada, Revati",
      tithis: "Shukla/Krishna 1, 2, 3, 5, 7, 10, 11, 12, 13",
      varas: "Monday, Wednesday, Thursday, Friday",
      lagnaNotes: "Usually performed on the 11th or 12th day post-birth (or 101st day) following home purification",
      prohibited: "Avoid Amavasya, Rikta tithis (4, 9, 14), and heavy Sutaka impurity"
    },
    grihyaSutraVariants: [
      { tradition: "Shukla Yajurveda", reference: "Paraskara 1.17.2–4", distinguishingPractice: "Boys receive names with an even number of syllables (2 or 4); girls with odd syllables (3 or 5) ending in long vowels." },
      { tradition: "Manu Smriti", reference: "2.30–33", distinguishingPractice: "Prescribes meaningful, pleasant, easily pronounced names evoking auspiciousness, strength, or grace." }
    ],
    vidhiNishedha: {
      dos: [
        "Consult the Moon's Nakshatra Pada (1st–4th) syllable from the Jyotisha table to select a meaningful Sanskrit name.",
        "Father traces the chosen name in raw Akshata grains on a bronze platter and whispers it into the infant's right ear."
      ],
      donts: [
        "Manu forbids harsh, terrifying, comical, or meaningless names.",
        "Avoid naming before Punyahavachanam purification of the home."
      ]
    },
    samagriDetailed: [
      { item: "Bronze Thali with Unpolished Rice", quantity: "1 platter + 500 g rice", symbolism: "Pure canvas of auspicious phonetic destiny" },
      { item: "Sandalwood, Turmeric & Kumkum", quantity: "1 small kit", symbolism: "Cooling vitality and blessing mark (Tilaka)" },
      { item: "Panchagavya & Gangajal Kalasha", quantity: "1 set", symbolism: "Purification after Sutaka period" }
    ],
    primaryMantraHindi:
      "हे बालक! आयु, तेज, ऐश्वर्य व विजय इस नाम में प्रतिष्ठित हों। तुम अंग-अंग से और हृदय के अंतस्तल से प्रकट हुए हो; तुम मेरा ही आत्मा हो—इस पावन नाम से सौ वर्षों तक सुखपूर्वक जीवित रहो।",
    extraMantras: [
      {
        id: "namakarana_naming_verse",
        title: "Mantra Whispered in Right Ear (पारस्कर १.१७)",
        sanskrit: `ॐ कोऽसि कतमोऽसि कस्यासि को नामासि ।
सत्यो नामासि सोम्योऽसि सुकृतो नामासि ॥`,
        transliteration: "om ko'si katamo'si kasyāsi ko nāmāsi | satyo nāmāsi somyo'si sukṛto nāmāsi ||",
        meaning: "Who art thou? Whose art thou? What is thy sacred name? Truly thou art pure truth, gentle like Soma, and blessed with auspicious name.",
        hindiMeaning: "तुम कौन हो? किसके हो? तुम्हारा नाम क्या है? आज से तुम सत्यनाम, सौम्य और सुकृत नाम से विख्यात होते हो।",
        sourceText: "Paraskara Grihyasutra 1.17"
      }
    ]
  },
  nishkramana: {
    hindiTitle: "निष्क्रमण संस्कार (प्रथम प्रकृति एवं सूर्य-चन्द्र दर्शन)",
    etymology: "निः + क्रम् + ल्युट् — First ceremonial stepping out from the delivery chamber into the cosmic embrace of Sun, Moon, and Sky.",
    presidingDevatas: ["Surya (Savita)", "Chandra (Soma)", "Ashta Dikpalas (8 Directional Guardians)", "Prithvi"],
    ashramaAndPurushartha: "Early Childhood · Cosmic Orientation & Circadian Awakening",
    koshaTarget: "Pranamaya & Sensory Integration",
    muhurtaSpec: {
      nakshatras: "Ashwini, Mrigashira, Punarvasu, Pushya, Hasta, Anuradha, Shravana, Revati",
      tithis: "Shukla Paksha 2, 3, 5, 7, 10, 12, 13",
      varas: "Sunday, Monday, Wednesday, Thursday, Friday",
      lagnaNotes: "Traditionally 4th month (or 12th day / 3rd Shukla Tritiya for Moon darshana)",
      prohibited: "Avoid eclipses, stormy dust days, or harsh midday heat"
    },
    grihyaSutraVariants: [
      { tradition: "Shukla Yajurveda", reference: "Paraskara 1.17.5–6", distinguishingPractice: "Father faces east carrying the child into sunlight chanting 'Tacchakshur Devahitam...'." },
      { tradition: "Samaveda (Gobhila)", reference: "Gobhila 2.8", distinguishingPractice: "Also incorporates evening Chandra-darshana (viewing the crescent Moon) with prayers for coolness." }
    ],
    vidhiNishedha: {
      dos: [
        "Expose the infant gently to soft early morning sunlight (within 1 hour of sunrise) rather than harsh noon glare.",
        "Bow first to Mother Earth at the threshold before stepping into the courtyard."
      ],
      donts: [
        "Do not expose infant eyes directly to intense afternoon solar radiation.",
        "Avoid crowded noisy public places where infant immunity could be strained."
      ]
    },
    samagriDetailed: [
      { item: "Shankha (Conch) with Pure Water", quantity: "1 piece", symbolism: "Resonant clarity and cosmic space (Akasha)" },
      { item: "Clean Mirror & Brass Bell", quantity: "1 each", symbolism: "Self-awareness and gentle auditory grounding" },
      { item: "Fresh Flowers & Sandalwood Paste", quantity: "1 set", symbolism: "Offering gratitude to Nature & Dikpalas" }
    ],
    primaryMantraHindi:
      "पूर्व दिशा में उदित होने वाले परम उज्ज्वल देवचक्षु भगवान् सूर्य के हम सौ वर्ष तक दर्शन करें, सौ वर्ष तक जीवित रहें, स्पष्ट सुनें, मधुर बोलें और स्वावलम्बी बनकर सौ वर्ष से भी अधिक आयु प्राप्त करें।",
    extraMantras: [
      {
        id: "nishkramana_dikpala",
        title: "Earth & Direction Salutation (गोभिल गृह्यसूत्र २.८)",
        sanskrit: `ॐ स्योना पृथिवि भवानृक्षरा निवेशनी ।
यच्छा नः शर्म सप्रथः ॥`,
        transliteration: "om syonā pṛthivi bhavānṛkṣarā niveśanī | yacchā naḥ śarma saprathaḥ ||",
        meaning: "O Mother Earth, be gentle, thornless, and welcoming unto this child; grant us wide shelter, health, and peace.",
        hindiMeaning: "हे धरती माता! आप इस शिशु के लिए कण्टक-रहित, सुखद व मंगलमय निवास बनें और हमें विस्तृत अभय व शान्ति प्रदान करें।",
        sourceText: "Rigveda 1.22.15 / Gobhila 2.8"
      }
    ]
  },
  annaprashana: {
    hindiTitle: "अन्नप्राशन संस्कार (प्रथम अन्नाहार एवं जीविका-परीक्षण)",
    etymology: "अन्नस्य प्राशनं भक्षणम् — Ceremonial initiation of the infant into solid grain nourishment (Anna-Brahma).",
    presidingDevatas: ["Annapati (Lord of Food)", "Agni", "Soma", "Saraswati", "Brihaspati"],
    ashramaAndPurushartha: "Childhood Nutrition · Honoring Anna-Brahma & Metabolic Awakening",
    koshaTarget: "Annamaya Kosha Maturation",
    muhurtaSpec: {
      nakshatras: "Ashwini, Rohini, Mrigashira, Punarvasu, Pushya, Hasta, Chitra, Swati, Anuradha, Shravana, Dhanishtha, Shatabhisha, Revati",
      tithis: "Shukla 2, 3, 5, 7, 10, 12, 13 (Avoid child's Janma-Nakshatra if weak)",
      varas: "Monday, Wednesday, Thursday, Friday",
      lagnaNotes: "6th month (or even months 6, 8, 10 for boys; odd months 5, 7, 9 for girls per regional Smritis)",
      prohibited: "Avoid 4, 8, 9, 14 Tithis, Amavasya, and Janma Masa clashes"
    },
    grihyaSutraVariants: [
      { tradition: "Shukla Yajurveda", reference: "Paraskara 1.19", distinguishingPractice: "Feeds Payasam mixed with curd, honey, and ghee from a silver/gold spoon reciting 'Annapate...'." },
      { tradition: "Paddhati Tradition", reference: "Samskara Prakasha", distinguishingPractice: "Includes Jivika-Pariksha: placing a scripture (Pothi), pen, coin, clay/tool before the infant to observe natural aptitude." }
    ],
    vidhiNishedha: {
      dos: [
        "Prepare soft, warm, easily digestible sweet rice pudding (Payasam / Khichadi) cooked gently with cow milk & ghee.",
        "Offer food to Agni and Ishta-Devata before feeding the first small spoon to the child."
      ],
      donts: [
        "Never force-feed large portions or hard, spicy, acidic adult food.",
        "Avoid cold stale food during weaning."
      ]
    },
    samagriDetailed: [
      { item: "Silver/Bronze Bowl & Spoon", quantity: "1 set", symbolism: "Lunar cooling purity & hygienic feeding" },
      { item: "Sattvic Payasam (Cow milk, aged rice, ghee)", quantity: "1 bowl", symbolism: "Purest physical nectar (Anna-Brahma)" },
      { item: "Vocational Objects (Book, Pen, Coin, Soil)", quantity: "4 items", symbolism: "Observing innate Samskaras/inclinations" }
    ],
    primaryMantraHindi:
      "हे अन्न के अधिपति परमात्मा! हमें रोग-रहित एवं बलवर्धक उत्तम अन्न प्रदान करें। अन्नदाता का कल्याण हो तथा समस्त दो-पैर व चार-पैर वाले प्राणियों में दिव्य ऊर्जा का सञ्चार हो।",
    extraMantras: [
      {
        id: "annaprashana_speech_blessing",
        title: "Vedic Vak & Prana Blessing (आश्वलायन १.१६)",
        sanskrit: `ॐ अन्नपतेऽन्नस्य नो देहि वाचा मेधया च सम्यञ्चम् ।
शिवो भवतु ते प्राशनं दीर्घमायुः प्रयच्छतु ॥`,
        transliteration: "om annapate'nnasya no dehi vācā medhayā ca samyañcam | śivo bhavatu te prāśanaṁ dīrghamāyuḥ prayacchatu ||",
        meaning: "May this first meal of grains unite harmoniously with sweet speech, sharp intellect, auspiciousness, and long healthy life.",
        hindiMeaning: "यह प्रथम अन्नप्राशन तुम्हारे लिए मंगलमय हो, मधुर वाणी व प्रखर बुद्धि प्रदान करे तथा दीर्घायु का दाता बने।",
        sourceText: "Ashvalayana Tradition / Samskara Vidhi"
      }
    ]
  },
  chudakarana: {
    hindiTitle: "चूड़ाकरण / मुण्डन संस्कार (शिखा-स्थापन एवं मस्तिष्क-शुद्धि)",
    etymology: "चूडा (शिखा) क्रियते यस्मिन् — First ceremonial tonsure of birth-hair while preserving the cranial Shikha tuft.",
    presidingDevatas: ["Savitri", "Brihaspati", "Agni", "Soma", "Varuna", "Rishi Jamadagni & Kashyapa"],
    ashramaAndPurushartha: "Early Childhood · Shedding Prenatal Hair & Guarding Sahasrara",
    koshaTarget: "Cranial Meridian & Nervous Vitality",
    muhurtaSpec: {
      nakshatras: "Ashwini, Mrigashira, Punarvasu, Pushya, Hasta, Chitra, Swati, Jyeshtha, Shravana, Dhanishtha, Shatabhisha, Revati",
      tithis: "Shukla 2, 3, 5, 7, 10, 11, 13 (Odd years: 1st, 3rd, or 5th year during Uttarayana)",
      varas: "Monday, Wednesday, Thursday, Friday",
      lagnaNotes: "Must be performed in Uttarayana (Magha to Jyeshtha) during daytime; avoid if mother is pregnant (>5 months)",
      prohibited: "Avoid Chaturmasya, Dakshinayana, Tuesday/Saturday, and Krishna Paksha"
    },
    grihyaSutraVariants: [
      { tradition: "Shukla Yajurveda", reference: "Paraskara 2.1", distinguishingPractice: "Wets hair clockwise with warm water, milk & curd; places Kusha blades before cutting in four quadrants leaving Shikha." },
      { tradition: "Rigveda", reference: "Ashvalayana 1.17", distinguishingPractice: "Gathers shaved hair gently in cow-dung/earth to bury cleanly or immerse respectfully in flowing water." }
    ],
    vidhiNishedha: {
      dos: [
        "Use a brand-new, clean razor/clipper and apply warm water first so the toddler experiences zero discomfort.",
        "Apply cooling sandalwood & turmeric paste immediately on the scalp post-tonsure."
      ],
      donts: [
        "Never discard shaved hair carelessly; bury cleanly beneath a sacred tree or immerse respectfully.",
        "Avoid performing if the child has scalp wounds or fever."
      ]
    },
    samagriDetailed: [
      { item: "Warm Water, Fresh Milk & Curd", quantity: "1 bowl", symbolism: "Soothing softness & cooling protection" },
      { item: "New Sterile Razor & Brass Mirror", quantity: "1 set", symbolism: "Purity & calm self-witnessing" },
      { item: "Malayagiri Sandalwood & Turmeric Paste", quantity: "50 g", symbolism: "Antiseptic healing & Brahmachakra cooling" }
    ],
    primaryMantraHindi:
      "जिस पवित्र क्षुर से विद्वान सविता ने सोम और वरुण का मुण्डन किया था, उसी से हम इस बालक का चूड़ाकर्म करते हैं। महर्षि जमदग्नि, कश्यप और देवताओं की त्रिविध दीर्घायु इसे प्राप्त हो।",
    extraMantras: [
      {
        id: "chuda_shikha_mantra",
        title: "Shikha Conservation Mantra (गोभिल २.९)",
        sanskrit: `ॐ निवर्तयाम्यायुषेऽन्नाद्याय प्रजननाय रायस्पोषाय सुप्रजास्त्वाय सुवीर्याय ॥`,
        transliteration: "om nivartayāmyāyuṣe'nnādyāya prajananāya rāyaspoṣāya suprajāstvāya suvīryāya ||",
        meaning: "I consecrate this crest (Shikha) for longevity, nourishing abundance, noble progeny, spiritual prosperity, and heroic vitality.",
        hindiMeaning: "मैं दीर्घायु, उत्तम अन्न, समृद्धि, सन्तति व अदम्य पराक्रम की सिद्धि हेतु इस पवित्र शिखा की प्रतिष्ठा करता हूँ।",
        sourceText: "Yajurveda / Gobhila 2.9"
      }
    ]
  },
  karnavedha: {
    hindiTitle: "कर्णवेध संस्कार (कर्ण-रक्षा एवं मेधा-उद्दीपन)",
    etymology: "कर्णयोः वेधनम् — Sacred bilateral ear-lobe piercing at the vital acupressure meridian.",
    presidingDevatas: ["Indra", "Pushan", "Garuda (Tarkshya)", "Brihaspati", "Vishvedevas"],
    ashramaAndPurushartha: "Childhood Wellness · Sensory Clarity & Protective Ornamentation",
    koshaTarget: "Vijnanamaya Sensory Gateways (Auditory & Optic Acupressure)",
    muhurtaSpec: {
      nakshatras: "Mrigashira, Punarvasu, Pushya, Hasta, Chitra, Anuradha, Shravana, Dhanishtha, Revati",
      tithis: "Shukla 2, 3, 5, 7, 10, 12, 13 (6th/7th/8th month or 3rd/5th year)",
      varas: "Monday, Wednesday, Thursday, Friday (Bright morning sunlight)",
      lagnaNotes: "Performed before noon in gentle natural daylight",
      prohibited: "Avoid Khara Masa (Dhanur/Meena Surya), Tuesdays/Saturdays, and rainy/humid infection months if avoidable"
    },
    grihyaSutraVariants: [
      { tradition: "Sushruta Medical Tradition", reference: "Sushruta Sharira 16.1", distinguishingPractice: "Defines precise anatomical site ('Daivakrita Chhidra'—where light passes translucent) avoiding major veins." },
      { tradition: "Smriti Ritual", reference: "Paraskara Parishishta", distinguishingPractice: "Right ear pierced first for male children, left ear first for female children while chanting 'Bhadram Karnebhih'." }
    ],
    vidhiNishedha: {
      dos: [
        "Pierce strictly at the translucent center of the earlobe ('Daiva-krita chhidra') using sterile 22K/24K gold wire.",
        "Massage gently with pure turmeric-infused oil during healing."
      ],
      donts: [
        "Never use non-sterile tools or heavy alloys that irritate infant skin.",
        "Avoid piercing if the child has an active ear/skin infection."
      ]
    },
    samagriDetailed: [
      { item: "Sterile Gold Ear-Wire / Needle", quantity: "1 pair", symbolism: "Solar incorruptibility & bio-conductive purity" },
      { item: "Turmeric & Warm Sesame/Coconut Oil", quantity: "30 ml", symbolism: "Natural antimicrobial wound healing" },
      { item: "Sweet Modaka / Payasam", quantity: "1 plate", symbolism: "Diverting child's focus into sweet joy" }
    ],
    primaryMantraHindi:
      "हे देवगण! हम अपने कानों से सदैव कल्याणकारी शुभ वचन सुनें और नेत्रों से मङ्गलमय दृश्य ही देखें। स्थिर अंगों व स्वस्थ शरीर से देव-प्रदत्त पूर्ण आयु का उपभोग करें।",
    extraMantras: [
      {
        id: "karna_sushruta_mantra",
        title: "Protective Wellness Mantra (पारस्कर परिशिष्ट)",
        sanskrit: `ॐ आ युः प्राणेन वर्धतां भद्रं पश्यन्तु चक्षुषा ।
सत्त्वं स्थिरं मनः शुद्धं देवो बृहस्पतिर्दधातु ॥`,
        transliteration: "om ā yuḥ prāṇena vardhatāṁ bhadraṁ paśyantu cakṣuṣā | sattvaṁ sthiraṁ manaḥ śuddhaṁ devo bṛhaspatirdadhātu ||",
        meaning: "May life-force grow with vital breath, may the eyes perceive goodness, and may Lord Brihaspati establish steady Sattva and pure intellect.",
        hindiMeaning: "प्राणशक्ति के साथ आयु की वृद्धि हो, नेत्र सदैव शुभ दर्शन करें तथा देवगुरु बृहस्पति स्थिर सात्त्विक एवं शुद्ध मन प्रदान करें।",
        sourceText: "Smriti Parishishta"
      }
    ]
  },
  vidyarambha: {
    hindiTitle: "विद्यारम्भ / अक्षराभ्यास संस्कार (प्रथम अक्षर-लेपन एवं सरस्वती-आराधना)",
    etymology: "विद्यायाः आरम्भः — Formal sanctification of the child's entry into literacy, Sanskrit Matrikas (phonemes), and disciplined inquiry.",
    presidingDevatas: ["Mahaganapati", "Goddess Saraswati", "Brihaspati", "Sage Vyasa & Rishi Parampara"],
    ashramaAndPurushartha: "Early Education · Awakening Vak & Budhi",
    koshaTarget: "Vijnanamaya Kosha (Cognitive & Linguistic Awakening)",
    muhurtaSpec: {
      nakshatras: "Ashwini, Punarvasu, Pushya, Hasta, Chitra, Swati, Anuradha, Shravana, Dhanishtha, Revati",
      tithis: "Shukla 2, 3, 5 (Vasant Panchami), 7, 10 (Vijayadashami), 11, 13",
      varas: "Wednesday, Thursday, Friday",
      lagnaNotes: "Ideally 5th year of age during Uttarayana or on Vasant Panchami / Vijayadashami",
      prohibited: "Avoid Pratipada, Ashtami, Amavasya, and Anadhyaya days"
    },
    grihyaSutraVariants: [
      { tradition: "Smriti & Purana", reference: "Brihaspati & Vishvamitra Smriti", distinguishingPractice: "Places unpolished saffron/turmeric-tinted rice on a brass tray; child writes 'Om Namah Siddham' or 'Om Shri Ganeshaya Namah'." },
      { tradition: "South Indian Aksharabhyasam", reference: "Shringeri / Smriti Paddhati", distinguishingPractice: "Child sits on father's lap while finger traces Sanskrit/mother-tongue vowels into fragrant raw rice." }
    ],
    vidhiNishedha: {
      dos: [
        "Invoke Ganesha (for focus/removal of obstacles) and Saraswati (for wisdom/clarity) before writing the first syllable.",
        "Offer Dakshina, sweets, and fruits to the Guru/first teacher."
      ],
      donts: [
        "Never initiate learning with harsh scolding or fear; cultivate wonder and joy around letters and books.",
        "Do not step on books, slates, or writing instruments."
      ]
    },
    samagriDetailed: [
      { item: "Wide Brass Platter with Raw Rice", quantity: "1 tray + 1 kg rice", symbolism: "Abundant harvest of knowledge" },
      { item: "Gold Ring or Whole Turmeric Root", quantity: "1 piece", symbolism: "Pure golden conduit of wisdom" },
      { item: "White Flowers & Saraswati Pothi/Slate", quantity: "1 set", symbolism: "Sattvic illumination (Shukla-varna Vidya)" }
    ],
    primaryMantraHindi:
      "हे वरदायिनी एवं कामरूपिणी माता सरस्वती! आपको नमस्कार है। मैं अब विद्याध्ययन का शुभ आरम्भ कर रहा हूँ; कृपया मुझे सदा ज्ञान और बुद्धि की सिद्धि प्रदान करें।",
    extraMantras: [
      {
        id: "vidyarambha_ganesha",
        title: "Ganesha Pratijna & Matrika Invocation",
        sanskrit: `ॐ नमः सिद्धम् । ॐ श्री गणेशाय नमः ।
ॐ श्री सरस्वत्यै नमः । अ आ इ ई उ ऊ ऋ ॠ ए ऐ ओ औ अं अः ॥`,
        transliteration: "om namaḥ siddham | om śrī gaṇeśāya namaḥ | om śrī sarasvatyai namaḥ | a ā i ī u ū ṛ ṝ e ai o au aṁ aḥ ||",
        meaning: "Salutations to perfection! Salutations to Lord Ganesha and Goddess Saraswati! Beginning with the fourteen cosmic Sanskrit vowels.",
        hindiMeaning: "सिद्ध स्वरूप परमात्मा, श्री गणेश जी एवं माँ सरस्वती को प्रणाम करते हुए संस्कृत के १४ दिव्य स्वरों का प्रथम अक्षर-अभ्यास।",
        sourceText: "Traditional Gurukula Aksharabhyasa Paddhati"
      }
    ]
  },
  upanayana: {
    hindiTitle: "उपनयन / यज्ञोपवीत संस्कार (द्विजत्व एवं गायत्री दीक्षा)",
    etymology: "आचार्यसमीपं नयनम् (उपनयनम्) — Leading the seeker close to the Acharya and the Inner Light; marks the spiritual Second Birth ('Dvija').",
    presidingDevatas: ["Savitri (Gayatri)", "Agni", "Brihaspati", "Indra", "Surya", "Three Rinas (Deva, Rishi, Pitri)"],
    ashramaAndPurushartha: "Brahmacharya Ashrama Entrance · Awakening Spiritual Discipline & Swadhyaya",
    koshaTarget: "Vijnanamaya & Anandamaya Awakening",
    muhurtaSpec: {
      nakshatras: "Rohini, Mrigashira, Punarvasu, Pushya, Uttara Phalguni, Hasta, Chitra, Swati, Anuradha, Uttara Ashadha, Shravana, Dhanishtha, Shatabhisha, Uttara Bhadrapada, Revati",
      tithis: "Shukla 2, 3, 5, 7, 10, 11, 12, 13",
      varas: "Monday, Wednesday, Thursday, Friday (Also Sunday)",
      lagnaNotes: "8th to 12th/16th year; exclusively in Uttarayana (Spring/Vasanta especially revered); benefic lagna with clean 8th house",
      prohibited: "Never in Dakshinayana, Tuesday/Saturday, or waning Chaturdashi/Amavasya"
    },
    grihyaSutraVariants: [
      { tradition: "Shukla Yajurveda", reference: "Paraskara 2.2–4", distinguishingPractice: "Invests triple-stranded cotton Yajnopavita (9 threads representing 9 deities), Munja girdle, Palasha staff, and whispering Gayatri pada-by-pada." },
      { tradition: "Rigveda", reference: "Ashvalayana 1.19–22", distinguishingPractice: "Includes 'Agni-pradakshina', holding the student's right hand ('Devasya tva Savituh prasave...'), and immediate Bhiksha-charana starting with mother." }
    ],
    vidhiNishedha: {
      dos: [
        "Explain the three sacred strands of the Yajnopavita (Deva-rina, Rishi-rina, Pitri-rina; Sattva, Rajas, Tamas mastery).",
        "Teach daily Sandhyavandanam (morning & evening Gayatri meditation) right from the day of initiation."
      ],
      donts: [
        "Never treat Upanayana as an empty social party devoid of Gayatri Upadesha and Brahmacharya vows.",
        "Do not allow the sacred thread to hang below the navel or lose purity."
      ]
    },
    samagriDetailed: [
      { item: "Consecrated Cotton Yajnopavita (Janeu)", quantity: "2 sets (3 strands each)", symbolism: "3 Rinas, 3 Gunas, & Ida-Pingala-Sushumna harmony" },
      { item: "Munja Grass Mekhala & Palasha Danda", quantity: "1 each", symbolism: "Moral girdle & upright dharmic backbone" },
      { item: "Silk Uttariya & Bhiksha Bowl", quantity: "1 set", symbolism: "Humility & equanimity in Gurukula life" }
    ],
    primaryMantraHindi:
      "परम पवित्र यज्ञोपवीत प्रजापति के साथ सृष्टि के आदि से प्रकट हुआ है; यह आयु, शुद्धता, बल और दिव्य तेज प्रदान करने वाला है। सविता देव के उस वरेण्य तेज का हम ध्यान करते हैं जो हमारी बुद्धि को सन्मार्ग पर प्रेरित करे।",
    extraMantras: [
      {
        id: "upanayana_samidhadhana",
        title: "Agnaye Samidhadhana Pledge (पारस्कर २.४)",
        sanskrit: `ॐ अग्नये समिधमाहार्षं बृहते जातवेदसे ।
यथा त्वमग्ने समिधा समिध्यस एवमहमायुषा मेधया वर्चसा प्रजया पशुभिर्ब्रह्मवर्चसेन समिध्ययै स्वाहा ॥`,
        transliteration: "om agnaye samidhamāhārṣaṁ bṛhate jātavedase | yathā tvamagne samidhā samidhyasa evamahamāyuṣā medhayā varcasā prajayā paśubhirbrahmavarcasena samidhyayai svāhā ||",
        meaning: "To the great all-knowing Agni I offer this fuel stick: just as Thou blazest brightly with this wood, so may I blaze brightly with longevity, intellect, spiritual radiance, and Vedic luster!",
        hindiMeaning: "हे सर्वज्ञ अग्निदेव! जैसे समिधा पाकर आप प्रज्वलित होते हैं, वैसे ही मैं भी दीर्घायु, प्रखर मेधा, तेजस्विता व ब्रह्मवर्चस से दीप्त होऊँ।",
        sourceText: "Paraskara Grihyasutra 2.4"
      }
    ]
  },
  vedarambha: {
    hindiTitle: "वेदारम्भ संस्कार (चतुर्वेद एवं षड्-वेदाङ्ग अध्ययन-दीक्षा)",
    etymology: "वेदानां आरम्भः — Formal scholarly inauguration of Vedic Chandas, Swara (Udatta, Anudatta, Svarita), and the six Vedangas.",
    presidingDevatas: ["Brahma", "Agni", "Vayu", "Surya", "Angiras", "Chhandas Devatas"],
    ashramaAndPurushartha: "Brahmacharya Study · Preserving Shruti & Six Vedangas",
    koshaTarget: "Vijnanamaya & Acoustic Memory Cortex",
    muhurtaSpec: {
      nakshatras: "Ashwini, Punarvasu, Pushya, Hasta, Chitra, Swati, Anuradha, Shravana, Dhanishtha, Revati",
      tithis: "Shravana Purnima (Upakarma) or Shukla 2, 3, 5, 10, 11",
      varas: "Wednesday, Thursday, Friday, Sunday",
      lagnaNotes: "Performed immediately after Upanayana or on Shravana Purnima / Vasant Panchami",
      prohibited: "Avoid Pratipada (1st), Ashtami (8th), Chaturdashi (14th), Amavasya (Anadhyaya tithis)"
    },
    grihyaSutraVariants: [
      { tradition: "Shukla Yajurveda", reference: "Paraskara 2.5 / Upakarma", distinguishingPractice: "Initiates Veda-pathana reciting opening mantras of Rig, Yajus, Sama, and Atharva Vedas alongside Svaras." },
      { tradition: "Rigveda", reference: "Ashvalayana 1.22", distinguishingPractice: "Honors the Rishi lineage (Saptarishis + Shaunaka/Ashvalayana) before memorizing Rigveda Suktas." }
    ],
    vidhiNishedha: {
      dos: [
        "Learn proper Swara (pitch accents: Udatta, Anudatta, Svarita) and clean Sanskrit pronunciation (Shiksha) from the outset.",
        "Maintain daily Swadhyaya (self-recitation) even if just one Sukta per day."
      ],
      donts: [
        "Never recite Vedic mantras hurriedly, without reverence, or while in impure surroundings.",
        "Avoid mechanical memorization without contemplating inner Vedantic meaning (Nirukta)."
      ]
    },
    samagriDetailed: [
      { item: "Samidha Sticks (Palasha / Ashvattha)", quantity: "21 sticks", symbolism: "Sustaining the inner fire of disciplined learning" },
      { item: "Clean Vedic Granthas & Kusha Mat", quantity: "1 set", symbolism: "Steadfast meditative scholarship" },
      { item: "Ghee Lamp & Akshata", quantity: "1 set", symbolism: "Unwavering light of discriminative intellect" }
    ],
    primaryMantraHindi:
      "ऋग्वेद—मैं यज्ञ के पुरोहित अग्निदेव की स्तुति करता हूँ; यजुर्वेद—परम श्रेष्ठ कर्म के लिए सविता देव तुम्हें प्रेरित करें; सामवेद—स्तुति रूप हवि के लिए हे अग्नि पधारें; अथर्ववेद—दिव्य जल हमारे जीवन में कल्याण व शान्ति बरसाएँ।",
    extraMantras: [
      {
        id: "vedarambha_medha_suktam",
        title: "Medha Suktam Invocation (तैत्तिरीय आरण्यक १०.४०)",
        sanskrit: `ॐ मेधादेवी जुषमाणा न आगाद्विश्वाची भद्रा सुमनस्यमाना ।
त्वया जुष्टा नुदमाना दुरुक्तान् बृहद्वदेम विदथे सुवीराः ॥`,
        transliteration: "om medhādevī juṣamāṇā na āgādviśvācī bhadrā sumanasyamānā | tvayā juṣṭā nudamānā duruktān bṛhadvadema vidathe suvīrāḥ ||",
        meaning: "May Goddess Medha (Illuminated Intelligence), benevolent and all-pervading, come unto us with gracious heart. Blessed by Thee, dispelling faulty speech, may we speak sublime wisdom in the assembly of the learned!",
        hindiMeaning: "कल्याणकारिणी, प्रसन्नचित्ता एवं सर्वव्यापिनी मेधा देवी हमारे पास पधारें। आपकी कृपा से दोषरहित होकर हम विद्वानों की सभा में गम्भीर सत्य वचन बोलें।",
        sourceText: "Taittiriya Aranyaka 10.40 (Medha Suktam)"
      }
    ]
  },
  keshanta: {
    hindiTitle: "केशान्त / गोदान संस्कार (किशोरावस्था से युवावस्था में संयम-संकल्प)",
    etymology: "केशानां अन्तः समूल-वपनं (श्मश्रु-वपनम्) — First ceremonial shave of youth's facial hair at age 16, reaffirming Brahmacharya mastery.",
    presidingDevatas: ["Brihaspati", "Indra", "Agni", "Savitri", "Prithvi (Go-Mata)"],
    ashramaAndPurushartha: "Brahmacharya Mastery · Channeling Adolescent Prana & Shukra Dhatu",
    koshaTarget: "Pranamaya & Endocrine Discipline",
    muhurtaSpec: {
      nakshatras: "Rohini, Mrigashira, Punarvasu, Pushya, Hasta, Chitra, Swati, Shravana, Dhanishtha, Revati",
      tithis: "Shukla 2, 3, 5, 7, 10, 12, 13",
      varas: "Monday, Wednesday, Thursday, Friday",
      lagnaNotes: "16th year of life during Uttarayana",
      prohibited: "Avoid Dakshinayana and inauspicious yogas"
    },
    grihyaSutraVariants: [
      { tradition: "Shukla Yajurveda", reference: "Paraskara 2.1.18–24", distinguishingPractice: "Follows Chudakarana mantra pattern adapted for beard/mustaches; culminates in gifting a cow (Godana) to the Acharya." },
      { tradition: "Rigveda", reference: "Ashvalayana 1.18", distinguishingPractice: "Student observes strict silence during shaving, followed by year-long self-restraint vow (Godana-vrata)." }
    ],
    vidhiNishedha: {
      dos: [
        "Counsel the youth gently on ethical responsibility, physical vitality, respectful conduct, and higher life purpose.",
        "Honor the Guru/mentors with heartfelt gratitude (Go-dakshina)."
      ],
      donts: [
        "Never trivialize adolescent transition; guard against dissipation of energy through unwholesome habits.",
        "Avoid harsh or critical shaming during mentorship."
      ]
    },
    samagriDetailed: [
      { item: "Clean Razor, Mirror & Rose Water", quantity: "1 set", symbolism: "Dignified maturity & mental clarity" },
      { item: "Fresh White Dhoti & Uttariya", quantity: "1 set", symbolism: "Renewed vow of inner purity" },
      { item: "Sattvic Dakshina / Go-dan Token", quantity: "1 offering", symbolism: "Gratitude for sustaining righteousness" }
    ],
    primaryMantraHindi:
      "जिस दिव्य ब्रह्मज्ञान से बृहस्पति ने इन्द्र के तेज व आयु के लिए क्षुर-संस्कार किया था, उसी से हम तुम्हारा केशान्त करते हैं—शुद्ध, पवित्र और समर्थ बनकर अपने स्वधर्म का पालन करो।",
    extraMantras: [
      {
        id: "keshanta_brahmacharya_vow",
        title: "Self-Mastery Affirmation (अथर्ववेद ११.५.१)",
        sanskrit: `ॐ ब्रह्मचारी सनिमिषत् स रोदसी उभे ।
तस्मिन् देवाः संमनसो भवन्ति स दाधार पृथिवीं दिवं च ॥`,
        transliteration: "om brahmacārī sanimiṣat sa rodasī ubhe | tasmin devāḥ saṁmanaso bhavanti sa dādhāra pṛthivīṁ divaṁ ca ||",
        meaning: "The disciplined seeker of truth moves seamlessly across Earth and Heaven; in him all divine powers dwell in harmony, and he sustains both earth and sky.",
        hindiMeaning: "संयमी एवं विद्या-परायण ब्रह्मचारी पृथ्वी व द्युलोक दोनों में अबाध विचरण करता है; उसमें समस्त देवशक्तियाँ एकमत होकर निवास करती हैं।",
        sourceText: "Atharvaveda 11.5.1 (Brahmachari Sukta)"
      }
    ]
  },
  samavartana: {
    hindiTitle: "समावर्तन / स्नान संस्कार (दीक्षान्त एवं गृहस्थ-प्रवेश योग्यता)",
    etymology: "गुरोः गृहात् स्वगृहं प्रति सम्यक् आवर्तनम् — Returning nobly from the Guru's hermitage after completing formal education ('Snataka').",
    presidingDevatas: ["Savitri", "Varuna", "Mitra", "Indra", "Brahmanaspati", "Guru Parampara"],
    ashramaAndPurushartha: "Graduation · Ethics of Civic Duty, Truth & Generosity",
    koshaTarget: "Vijnanamaya Fulfillment -> Karma Yoga Application",
    muhurtaSpec: {
      nakshatras: "Rohini, Mrigashira, Pushya, Uttara Phalguni, Hasta, Chitra, Swati, Anuradha, Shravana, Dhanishtha, Revati",
      tithis: "Shukla 2, 3, 5, 7, 10, 11, 13",
      varas: "Wednesday, Thursday, Friday, Sunday",
      lagnaNotes: "Age 21–25 upon completing studies and obtaining Guru's permission (Anujna)",
      prohibited: "Do not exit Gurukula without expressing Guru-dakshina and taking convocation vows"
    },
    grihyaSutraVariants: [
      { tradition: "Taittiriya Upanishad", reference: "Shikshavalli 1.11", distinguishingPractice: "Delivers the eternal Vedic convocation command: Satyam Vada, Dharmam Chara, Matridevo Bhava, Pitridevo Bhava, Acharyadevo Bhava, Atithidevo Bhava." },
      { tradition: "Shukla Yajurveda", reference: "Paraskara 2.6–8", distinguishingPractice: "8-pitcher fragrant bath (Ashta-Kalasha Snana), casting off student staff/girdle, wearing fine garments, umbrella, and sandals." }
    ],
    vidhiNishedha: {
      dos: [
        "Commit sincerely to lifelong self-study ('Svadhyayan ma pramadah') alongside career and family life.",
        "Honor parents, teachers, and guests as living manifestations of the Divine."
      ],
      donts: [
        "Never abandon ethical truth ('Satyanna pramaditavyam') for short-term worldly profit.",
        "Do not allow intellectual arrogance to cloud humility."
      ]
    },
    samagriDetailed: [
      { item: "8 Brass Pitchers with Herb Water", quantity: "8 Kalashas", symbolism: "Purifying the 8 directional spheres of civic life" },
      { item: "Fine Silk Uttariya, Turban, Umbrella & Sandals", quantity: "1 Snataka set", symbolism: "Self-dignity & preparedness to weather life's storms" },
      { item: "Perfumed Chandana & Garland", quantity: "1 set", symbolism: "Spreading the fragrance of Dharma in society" }
    ],
    primaryMantraHindi:
      "वेद पढ़ाने के पश्चात् आचार्य शिष्य को उपदेश देते हैं—सत्य बोलो, धर्म का आचरण करो, स्वाध्याय में आलस्य न करो; माता, पिता, आचार्य और अतिथि को साक्षात् देवतुल्य मानो तथा शुभ व निर्दोष कर्मों का ही अनुसरण करो।",
    extraMantras: [
      {
        id: "samavartana_gift_shloka",
        title: "Ethics of Giving & Integrity (तैत्तिरीयोपनिषद् १.११.३)",
        sanskrit: `ॐ श्रद्धया देयम् । अश्रद्धयाऽदेयम् । श्रिया देयम् ।
ह्रिया देयम् । भिया देयम् । संविदा देयम् ॥`,
        transliteration: "om śraddhayā deyam | aśraddhayā'deyam | śriyā deyam | hriyā deyam | bhiyā deyam | saṁvidā deyam ||",
        meaning: "Give with faith and reverence! Never give without sincerity. Give generously in abundance, with humility, with awe of Dharma, and with sympathetic understanding.",
        hindiMeaning: "श्रद्धा से दान दो, अश्रद्धा से कदापि न दो; ऐश्वर्य के अनुरूप, लज्जा व विनम्रता से, धर्म के भय से तथा सहानुभूतिपूर्वक दान करो।",
        sourceText: "Taittiriya Upanishad 1.11.3"
      }
    ]
  },
  vivaha: {
    hindiTitle: "विवाह संस्कार (धर्म-पत्नी सहधर्मचारिणी एवं सप्तपदी व्रत)",
    etymology: "विशेषेण वहनम् (विवाहः) — Joyfully bearing together the sacred yoke of Grihastha Dharma, family, and society.",
    presidingDevatas: ["Agni", "Vishnu", "Bhaga", "Aryaman", "Savitri", "Soma", "Gandharva", "Dhruva & Arundhati"],
    ashramaAndPurushartha: "Grihastha Ashrama Entrance · Joint Pursuit of Dharma, Artha, Kama & Moksha",
    koshaTarget: "Harmonization of Two Souls into One Household Yajna",
    muhurtaSpec: {
      nakshatras: "Rohini, Mrigashira, Magha, Uttara Phalguni, Hasta, Swati, Anuradha, Moola, Uttara Ashadha, Uttara Bhadrapada, Revati",
      tithis: "Shukla/Krishna 2, 3, 5, 7, 10, 11, 12, 13",
      varas: "Monday, Wednesday, Thursday, Friday (Sunday secondary)",
      lagnaNotes: "7th house clean; Venus and Jupiter non-combust; Ashta-kuta & Ashtama-shuddhi verified",
      prohibited: "Avoid Chaturmasya (Ashadha Shukla 11 to Kartik Shukla 11), Khara Masa, and Guru/Shukra Tara Asta (combustion)"
    },
    grihyaSutraVariants: [
      { tradition: "Shukla Yajurveda", reference: "Paraskara 1.4–9", distinguishingPractice: "Complete sequence: Madhuparka, Kanyadana, Panigrahana, Laja-Homa, Agni-Parinayana, Ashmarohana, Saptapadi (sacramental seal at 7th step), Surya/Dhruva Darshana." },
      { tradition: "Rigveda", reference: "Ashvalayana 1.5–8", distinguishingPractice: "Emphasizes Rigveda 10.85 (Surya-Vivaha Sukta) & bride's equality as 'Samrajni' (empress of the home)." }
    ],
    vidhiNishedha: {
      dos: [
        "Explain every single Saptapadi vow aloud in simple language so both bride and groom embrace the partnership consciously.",
        "Honor the equality of Dharma-patni and Dharma-pati ('Samrajni shvashure bhava...')."
      ],
      donts: [
        "Never treat marriage as a commercial transaction or dowry ('Kanya-vikraya' is explicitly condemned in Smritis).",
        "Do not omit Panigrahana and Saptapadi before Agni, which constitute the sacred essence of Vivaha."
      ]
    },
    samagriDetailed: [
      { item: "Laja (Parched Paddy Grains)", quantity: "250 g", symbolism: "Abundance & unbroken lineage offered by brother & bride" },
      { item: "Shila (Grinding Stone) for Ashmarohana", quantity: "1 flat stone", symbolism: "Unshakeable resilience during life trials" },
      { item: "Mangalasutra, Sindoor & Varmaala", quantity: "1 set", symbolism: "Auspicious bond & mutual respect" }
    ],
    primaryMantraHindi:
      "प्रथम कदम अन्न व पोषण के लिए, द्वितीय शक्ति व बल के लिए, तृतीय समृद्धि के लिए, चतुर्थ सुख व शान्ति के लिए, पञ्चम सन्तान व पशुधन के लिए, षष्ठ छः ऋतुओं के अनुकूल स्वास्थ्य के लिए, और सातवें कदम से तुम मेरी अनन्य मित्र बन गईं—भगवान् विष्णु हमारे इस सख्य की सदैव रक्षा करें।",
    extraMantras: [
      {
        id: "vivaha_hridaya_aikya",
        title: "Hridaya-Sparsha Heart Unity Mantra (पारस्कर १.८.८)",
        sanskrit: `ॐ मम व्रते ते हृदयं दधामि मम चित्तमनु चित्तं ते अस्तु ।
मम वाचमेकमना जुषस्व बृहस्पतिष्ट्वा नियुनक्तु मह्यम् ॥`,
        transliteration: "om mama vrate te hṛdayaṁ dadhāmi mama cittamanu cittaṁ te astu | mama vācamekamanā juṣasva bṛhaspatiṣṭvā niyunaktu mahyam ||",
        meaning: "Into my sacred vow I receive thy heart; may our minds beat in one resonant accord! Listen joyfully to my words with single-minded love; may Lord Brihaspati unite us inseparably forever!",
        hindiMeaning: "मैं अपने धर्म-व्रत में तुम्हारे हृदय को धारण करता हूँ; तुम्हारा चित्त मेरे चित्त के अनुकूल रहे। एकाग्र मन से मेरी वाणी का आदर करो और बृहस्पति देव हमें चिरकाल के लिए एकसूत्र में बाँधें।",
        sourceText: "Paraskara Grihyasutra 1.8.8"
      }
    ]
  },
  antyeshti: {
    hindiTitle: "अन्त्येष्टि संस्कार (अन्तिम यज्ञाहुति एवं पञ्चतत्त्व-विसर्जन)",
    etymology: "अन्त्या इष्टिः (यज्ञः) — The Final Sacrifice wherein the body itself is reverently offered as the last Purna-Ahuti into consecrated Agni.",
    presidingDevatas: ["Agni (Jatavedas / Kravyada)", "Yama", "Vayu", "Surya", "Prithvi", "Pitris"],
    ashramaAndPurushartha: "Transcendent Finale · Detaching Subtle Body & Escorting Jivatman to Light",
    koshaTarget: "Dissolution of Annamaya into Pancha-Bhutas; Liberation of Jivatman",
    muhurtaSpec: {
      nakshatras: "Performed promptly after physical departure; note Panchaka (Dhanishtha half to Revati) for standard Panchaka-Shanti vidhi if applicable",
      tithis: "Daylight hours traditionally preferred for cremation rites",
      varas: "Any day; accompanied by Shanti-kalpa if Panchaka Nakshatra occurs",
      lagnaNotes: "Body cleansed, dressed cleanly, oriented southwards; Kapala-kriya & Pitri-tarpan performed with composure",
      prohibited: "Avoid prolonged delay of cremation or hysterical despair at the pyre that binds the subtle mind"
    },
    grihyaSutraVariants: [
      { tradition: "Rigveda", reference: "Ashvalayana 4.1–6", distinguishingPractice: "Recites Rigveda 10.14–18 ('Mainamagne vi daho...'), wishing eyes to Sun and breath to Wind." },
      { tradition: "Garuda Purana & Baudhayana", reference: "Pitrimedha Sutra", distinguishingPractice: "Follows cremation with 3rd-day Asthi-Sanchayana (collecting sacred ashes for holy river) and 10–13 day Shraddha/Sapindikarana." }
    ],
    vidhiNishedha: {
      dos: [
        "Maintain solemn, meditative calm chanting Gita (Ch. 2) and Vedic Shanti mantras to uplift the departing soul.",
        "Return purified ashes cleanly to flowing rivers and plant a commemorative tree in the departed soul's honor."
      ],
      donts: [
        "Never harbor resentment or unresolved bitterness at the farewell ceremony.",
        "Avoid polluting waterways with synthetic plastics or non-biodegradable wrappings."
      ]
    },
    samagriDetailed: [
      { item: "Mango/Palasha Wood & Sandalwood Chips", quantity: "Pyre + 500 g sandal", symbolism: "Fragrant transformation of physical elements" },
      { item: "Bhimseni Camphor & Pure Cow Ghee", quantity: "500 g", symbolism: "Clean luminous combustion & purity" },
      { item: "Gangajal, Tulasi Leaves & Kusha Grass", quantity: "1 set", symbolism: "Moksha blessing & sacred remembrance" }
    ],
    primaryMantraHindi:
      "हे जातवेदस् अग्निदेव! आप इस देह को कष्ट न दें; इसे भलीभाँति परिष्कृत कर पितरों के लोक में पहुँचाएँ। इनके नेत्र सूर्य में, प्राण वायु में, तथा देह पृथ्वी-जल में विलीन हो, और इनका अजन्मा अमर आत्म-तत्त्व आपके कल्याणमय तेज से पुण्यलोक को प्राप्त हो।",
    extraMantras: [
      {
        id: "antyeshti_yama_departure",
        title: "Rigvedic Ascent of the Immortal Soul (ऋग्वेद १०.१४.७–८)",
        sanskrit: `ॐ प्रेहि प्रेहि पथिभिः पूर्व्येभिर्यत्रा नः पूर्वे पितरः परेयुः ।
संगच्छस्व पितृभिः सं यमेनेष्टापूर्तेन परमे व्योमन् ॥
हित्वायावद्यं पुनरस्तमेहि सं गच्छस्व तन्वा सुवर्चाः ॥`,
        transliteration: "om prehi prehi pathibhiḥ pūrvyebhiryatrā naḥ pūrve pitaraḥ pareyuḥ | saṁgacchasva pitṛbhiḥ saṁ yamenestāpūrtena parame vyoman || hitvāyāvadyaṁ punarastamehi saṁ gacchasva tanvā suvarcāḥ ||",
        meaning: "Go forth, go forth along the ancient luminous paths where our noble forebears have passed! Unite in the supreme space with the ancestors, with Yama, and with the fruits of thy good deeds. Leaving behind every imperfection, enter thy eternal home radiant with a luminous subtle body!",
        hindiMeaning: "उन प्राचीन दिव्य मार्गों से आगे बढ़ो जहाँ हमारे पूर्वज पितृगण गए हैं। अपने समस्त सत्कर्मों के फल के साथ परम आकाश में पितरों से मिलो और सर्व दोषों को त्यागकर दिव्य तेजस्वी स्वरूप में अपने परम धाम पधारो।",
        sourceText: "Rigveda 10.14.7–8"
      }
    ]
  }
};

export const ENRICHED_SHODASHA_SAMSKARAS: SanskarItem[] = SHODASHA_SAMSKARAS_CORPUS.map((base) => {
  const patch = ENRICHMENT_BY_ID[base.id];
  if (!patch) return base;
  const enrichedMantras = base.mantras.map((m, idx) =>
    idx === 0 && !m.hindiMeaning ? { ...m, hindiMeaning: patch.primaryMantraHindi } : m
  );
  return {
    ...base,
    hindiTitle: patch.hindiTitle,
    etymology: patch.etymology,
    presidingDevatas: patch.presidingDevatas,
    ashramaAndPurushartha: patch.ashramaAndPurushartha,
    koshaTarget: patch.koshaTarget,
    muhurtaSpec: patch.muhurtaSpec,
    grihyaSutraVariants: patch.grihyaSutraVariants,
    vidhiNishedha: patch.vidhiNishedha,
    samagriDetailed: patch.samagriDetailed,
    mantras: [...enrichedMantras, ...patch.extraMantras]
  };
});
