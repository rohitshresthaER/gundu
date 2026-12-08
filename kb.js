// Gundu Smart Ward — Expanded Knowledge Base (Demo)
// All content is sample data — ward verification pending (2026-12-03)

const KNOWLEDGE_BASE = {
  services: [
    // ========== CIVIL REGISTRATION ==========
    {
      id: "birth",
      category: "civil",
      name: { en: "Birth Registration", ne: "जन्म दर्ता" },
      icon: "👶",
      keywords: [
        "birth", "janma", "janm", "janma darta", "birth registration",
        "birth certificate", "जन्म", "जन्म दर्ता", "जन्मदर्ता", "baby", "newborn"
      ],
      sections: {
        en: {
          summary: "Register a child's birth at Gundu Ward Office (Ward No. 7).",
          documents: "• Parents' citizenship certificates (original + copy)\n• Hospital birth report (or health-post / vaccination card for home birth)\n• Informant's citizenship certificate\n• Parents' marriage certificate (confirm if required)\n• Police report only if father is missing/untraced",
          deadline: "Within 35 days of birth",
          processing: "Same day if documents complete; up to 7 days if extra checking needed",
          who: "Father or mother. If unavailable: family member aged 18+ or legal guardian",
          where: "Registrar desk, Gundu Ward Office (exact counter to confirm)",
          late: "Allowed after 35 days with late fee + proof of birth",
          fee: "Free within 35 days. After 35 days ≈ Rs. 200 (confirm exact rate)"
        },
        ne: {
          summary: "गुण्डु वडा कार्यालय (वडा नं. ७) मा बच्चाको जन्म दर्ता गर्नुहोस्।",
          documents: "• आमाबुबाको नागरिकता (सक्कल + प्रतिलिपि)\n• अस्पतालको जन्म प्रतिवेदन (घरमा जन्मिएको भए स्वास्थ्य चौकी/खोप कार्ड)\n• सूचकको नागरिकता\n• आमाबुबाको विवाह दर्ता (आवश्यक छ कि छैन पुष्टि गर्ने)\n• बाबु बेपत्ता भएमात्र प्रहरी प्रतिवेदन",
          deadline: "जन्मको ३५ दिनभित्र",
          processing: "कागजात पूरा भए त्यही दिन; थप जाँच परे ७ दिनसम्म",
          who: "बाबु वा आमा। नभएमा १८ वर्ष+ परिवार सदस्य वा कानुनी संरक्षक",
          where: "गुण्डु वडा कार्यालयको रजिस्ट्रार डेस्क",
          late: "३५ दिनपछि ढिलाइ शुल्क र जन्म प्रमाण सहित दर्ता गर्न मिल्छ",
          fee: "३५ दिनभित्र निःशुल्क। ३५ दिनपछि करिब रु. २००"
        }
      },
      checklist: {
        en: ["Parents' citizenship (original + copy)", "Hospital birth report / vaccination card", "Informant's citizenship", "Marriage certificate (if asked)", "Filled application form"],
        ne: ["आमाबुबाको नागरिकता (सक्कल + प्रतिलिपि)", "अस्पताल जन्म प्रतिवेदन / खोप कार्ड", "सूचकको नागरिकता", "विवाह दर्ता (मागेमा)", "भरिएको निवेदन फारम"]
      },
      source: "Sample based on national rules + Gundu Ward contact. Verification pending."
    },
    {
      id: "death",
      category: "civil",
      name: { en: "Death Registration", ne: "मृत्यु दर्ता" },
      icon: "🕊️",
      keywords: ["death", "mrityu", "mritu", "death registration", "death certificate", "मृत्यु", "मृत्यु दर्ता"],
      sections: {
        en: {
          summary: "Register a death at the ward office where the deceased lived.",
          documents: "• Application form\n• Citizenship copy of the deceased\n• Medical / hospital death certificate\n• Citizenship of the family member registering",
          deadline: "Within 35 days of death",
          processing: "To be confirmed with the ward office",
          who: "Usually a close family member (confirm with ward)",
          where: "Gundu Ward Office – registration desk",
          late: "Possible after 35 days with late fee and extra documents",
          fee: "Free within 35 days. Fee after 35 days (amount to confirm)"
        },
        ne: {
          summary: "मृत्यु हुने व्यक्ति बसोबास गरेको वडामा मृत्यु दर्ता गर्नुहोस्।",
          documents: "• निवेदन फारम\n• मृत्यु हुनेको नागरिकता प्रतिलिपि\n• मेडिकल/अस्पताल मृत्यु प्रमाणपत्र\n• दर्ता गराउने परिवार सदस्यको नागरिकता",
          deadline: "मृत्यु भएको मितिले ३५ दिनभित्र",
          processing: "वडा कार्यालयमा पुष्टि गर्ने",
          who: "सामान्यतया नजिकको परिवार सदस्य",
          where: "गुण्डु वडा कार्यालय – दर्ता डेस्क",
          late: "३५ दिनपछि ढिलाइ शुल्क र थप कागजात सहित सम्भव",
          fee: "३५ दिनभित्र निःशुल्क"
        }
      },
      checklist: {
        en: ["Application form", "Deceased's citizenship copy", "Medical death certificate", "Applicant's citizenship"],
        ne: ["निवेदन फारम", "मृत्यु हुनेको नागरिकता प्रतिलिपि", "मेडिकल मृत्यु प्रमाणपत्र", "आवेदकको नागरिकता"]
      },
      source: "Sample public information. Verification pending."
    },
    {
      id: "marriage",
      category: "civil",
      name: { en: "Marriage Registration", ne: "विवाह दर्ता" },
      icon: "💍",
      keywords: ["marriage", "bibaha", "biha", "marriage registration", "marriage certificate", "विवाह", "विवाह दर्ता"],
      sections: {
        en: {
          summary: "Register marriage at the ward of either partner's permanent residence.",
          documents: "• Application form\n• Citizenship copies of both partners\n• Passport-size photos of both\n• Witnesses present with identification",
          deadline: "Within 35 days of marriage",
          processing: "Usually 1–3 days if documents complete",
          who: "Both partners (minimum age 20, free consent required)",
          where: "Gundu Ward Office",
          late: "Court marriage first → then register at ward within 35 days",
          fee: "Fee to be confirmed (sources differ: free or small municipal fee)"
        },
        ne: {
          summary: "दुवैमध्ये कुनै एकको स्थायी बसोबास भएको वडामा विवाह दर्ता।",
          documents: "• निवेदन फारम\n• दुवैको नागरिकता प्रतिलिपि\n• पासपोर्ट साइज फोटो\n• पहिचान सहित साक्षी",
          deadline: "विवाह भएको ३५ दिनभित्र",
          processing: "कागजात पूरा भए १–३ दिन",
          who: "दुवै पक्ष (उमेर कम्तीमा २० वर्ष, स्वतन्त्र सहमति)",
          where: "गुण्डु वडा कार्यालय",
          late: "अदालती विवाह पहिले → ३५ दिनभित्र वडामा दर्ता",
          fee: "शुल्क पुष्टि गर्ने"
        }
      },
      checklist: {
        en: ["Application form", "Both citizenship copies", "Passport photos", "Two witnesses with ID"],
        ne: ["निवेदन फारम", "दुवैको नागरिकता", "पासपोर्ट फोटो", "दुई साक्षी पहिचान सहित"]
      },
      source: "Sample public information. Verification pending."
    },
    {
      id: "migration",
      category: "civil",
      name: { en: "Migration Registration", ne: "बसाइँसराइ दर्ता" },
      icon: "🧳",
      keywords: ["migration", "basai sarai", "basaisarai", "migration registration", "बसाइँसराइ", "बसाई सराई"],
      sections: {
        en: {
          summary: "Record that a person or family has changed their place of residence.",
          documents: "• Migration application form\n• Letter stating reason, number of people, and destination\n• Other documents to be confirmed with ward",
          deadline: "As soon as possible after moving",
          processing: "To be confirmed",
          who: "The person/family moving or authorized representative",
          where: "Gundu Ward Office",
          late: "Often needed later for citizenship or address-related work",
          fee: "Fee to be confirmed with the ward office"
        },
        ne: {
          summary: "व्यक्ति वा परिवारले बसोबासको ठाउँ परिवर्तन गरेको अभिलेख।",
          documents: "• बसाइँसराइ निवेदन फारम\n• कारण, संख्या र जाने ठाउँ खुलाएको निवेदन\n• अन्य कागजात वडामा पुष्टि",
          deadline: "सारेपछि सकेसम्म चाँडो",
          processing: "वडामा पुष्टि गर्ने",
          who: "सर्ने व्यक्ति/परिवार वा प्रतिनिधि",
          where: "गुण्डु वडा कार्यालय",
          late: "पछि नागरिकता वा ठेगाना काममा आवश्यक पर्न सक्छ",
          fee: "शुल्क वडामा पुष्टि गर्ने"
        }
      },
      checklist: {
        en: ["Migration application form", "Reason & destination letter", "Citizenship copies", "Previous address proof if asked"],
        ne: ["बसाइँसराइ निवेदन फारम", "कारण र गन्तव्य खुलाएको निवेदन", "नागरिकता प्रतिलिपि", "अघिल्लो ठेगाना प्रमाण (मागेमा)"]
      },
      source: "Partial public information. Verification pending."
    },

    // ========== RECOMMENDATIONS ==========
    {
      id: "recommendation",
      category: "recommendation",
      name: { en: "Recommendation Services", ne: "सिफारिस सेवा" },
      icon: "📜",
      keywords: [
        "recommendation", "sifaris", "sifarish", "citizenship recommendation",
        "relationship verification", "nata pramanit", "residence verification",
        "income verification", "सिफारिस", "नागरिकता सिफारिस", "नाता प्रमाणित",
        "बसोबास प्रमाणित", "आय प्रमाणित"
      ],
      sections: {
        en: {
          summary: "Ward recommendations for citizenship, relationship, residence, income, property, etc.",
          documents: "Citizenship recommendation usually needs:\n• Parents' citizenship certificates\n• Local birth/relationship record (e.g. birth registration)\nOther types: confirm with ward",
          deadline: "Depends on type of recommendation",
          processing: "To be confirmed with ward office",
          who: "Applicant at ward of permanent residence (for citizenship recommendation)",
          where: "Gundu Ward Office → then District Administration Office for citizenship",
          late: "Different recommendations have different requirements",
          fee: "Fee varies by type — confirm with ward"
        },
        ne: {
          summary: "नागरिकता, नाता, बसोबास, आय, सम्पत्ति लगायतका सिफारिस।",
          documents: "नागरिकता सिफारिसमा सामान्यतया:\n• आमाबुबाको नागरिकता\n• जन्म/नाता खुल्ने स्थानीय अभिलेख\nअन्य: वडामा पुष्टि",
          deadline: "सिफारिसको प्रकारअनुसार",
          processing: "वडामा पुष्टि गर्ने",
          who: "स्थायी बसोबास भएको वडामा आवेदक",
          where: "गुण्डु वडा → नागरिकताका लागि जिल्ला प्रशासन कार्यालय",
          late: "प्रत्येक सिफारिसको आआफ्नै आवश्यकता",
          fee: "प्रकारअनुसार फरक — वडामा पुष्टि"
        }
      },
      checklist: {
        en: ["Filled recommendation form", "Citizenship copies", "Supporting local records", "Photos if required"],
        ne: ["भरिएको सिफारिस फारम", "नागरिकता प्रतिलिपि", "सहायक स्थानीय अभिलेख", "फोटो (आवश्यक भए)"]
      },
      source: "Partial public info. Verification pending."
    },
    {
      id: "relationship",
      category: "recommendation",
      name: { en: "Relationship Verification", ne: "नाता प्रमाणित" },
      icon: "👪",
      keywords: ["relationship", "nata", "nata pramanit", "kinship", "नाता", "नाता प्रमाणित", "नाता प्रमाणीकरण"],
      sections: {
        en: {
          summary: "Official verification of family relationship (Nata Pramanit) issued by the ward.",
          documents: "• Application form\n• Citizenship of applicant and related persons\n• Birth registration or other proof of relationship\n• Photos if required",
          deadline: "No fixed national deadline — apply as needed",
          processing: "Usually a few days (confirm with ward)",
          who: "The person needing the certificate or family member",
          where: "Gundu Ward Office",
          late: "Often required for citizenship, inheritance, or official processes",
          fee: "Small fee — confirm with ward office"
        },
        ne: {
          summary: "वडाले जारी गर्ने परिवारिक नाता प्रमाणित (नाता प्रमाणीकरण)।",
          documents: "• निवेदन फारम\n• आवेदक र सम्बन्धित व्यक्तिको नागरिकता\n• जन्म दर्ता वा अन्य नाता प्रमाण\n• फोटो (आवश्यक भए)",
          deadline: "आवश्यक परे अनुसार",
          processing: "सामान्यतया केही दिन (वडामा पुष्टि)",
          who: "प्रमाणपत्र चाहिने व्यक्ति वा परिवार सदस्य",
          where: "गुण्डु वडा कार्यालय",
          late: "नागरिकता, अंशबण्डा आदिमा अक्सर चाहिन्छ",
          fee: "सानो शुल्क — वडामा पुष्टि"
        }
      },
      checklist: {
        en: ["Application form", "Citizenship copies of all related persons", "Birth registration / relationship proof", "Passport photos if asked"],
        ne: ["निवेदन फारम", "सबै सम्बन्धितको नागरिकता", "जन्म दर्ता / नाता प्रमाण", "पासपोर्ट फोटो (मागेमा)"]
      },
      source: "General practice + Gundu contact. Verification pending."
    },

    // ========== SOCIAL SECURITY ==========
    {
      id: "senior",
      category: "social",
      name: { en: "Senior Citizen Allowance", ne: "ज्येष्ठ नागरिक भत्ता" },
      icon: "👴",
      keywords: [
        "senior citizen", "senior", "allowance", "old age", "elderly", "bhatta",
        "jestha nagarik", "ज्येष्ठ नागरिक", "जेष्ठ नागरिक", "भत्ता", "वृद्ध भत्ता", "social security"
      ],
      sections: {
        en: {
          summary: "Social security allowance for senior citizens via the ward office.",
          documents: "• Citizenship (original + copy)\n• 2 passport-size photos\n• Social security allowance application form\n• Bank account details or cheque copy\n• Migration certificate if moved from another place",
          deadline: "Apply when eligible; renew every year (Shrawan–Bhadra)",
          processing: "Ward registration & recommendation: 1–7 days. Payment starts next quarterly cycle",
          who: "Nepali citizens aged 68+ (Dalit / specified regions such as Karnali: 60+). Guardian can help",
          where: "Social Security desk, Gundu Ward Office",
          late: "Must renew annually between Shrawan and Bhadra with citizenship + ID card",
          fee: "Application free. Allowance ≈ Rs. 4,000/month (paid quarterly to bank — confirm exact rate)"
        },
        ne: {
          summary: "वडा कार्यालयमार्फत ज्येष्ठ नागरिक सामाजिक सुरक्षा भत्ता।",
          documents: "• नागरिकता (सक्कल + प्रतिलिपि)\n• पासपोर्ट फोटो २\n• सामाजिक सुरक्षा निवेदन फारम\n• बैंक खाता विवरण / चेक प्रतिलिपि\n• बसाइँसराइ भए प्रमाणपत्र",
          deadline: "योग्य भएपछि निवेदन; प्रत्येक वर्ष श्रावण–भदौमा नवीकरण",
          processing: "वडा दर्ता/सिफारिस १–७ दिन। भत्ता अर्को त्रैमासिक चक्रबाट",
          who: "६८ वर्ष+ नेपाली नागरिक (दलित/कर्णाली जस्ता क्षेत्र: ६० वर्ष+)",
          where: "गुण्डु वडाको सामाजिक सुरक्षा शाखा",
          late: "हरेक वर्ष श्रावण–भदौभित्र नवीकरण अनिवार्य",
          fee: "निवेदन निःशुल्क। भत्ता मासिक करिब रु. ४,०००"
        }
      },
      checklist: {
        en: ["Citizenship (original + copy)", "2 passport photos", "Social security form", "Bank account / cheque copy", "Migration certificate if applicable"],
        ne: ["नागरिकता (सक्कल + प्रतिलिपि)", "पासपोर्ट फोटो २", "सामाजिक सुरक्षा फारम", "बैंक खाता / चेक", "बसाइँसराइ प्रमाणपत्र (भए)"]
      },
      source: "Based on Social Security Act 2075. Verification pending."
    },
    {
      id: "singlewoman",
      category: "social",
      name: { en: "Single Woman Allowance", ne: "एकल महिला भत्ता" },
      icon: "👩",
      keywords: [
        "single woman", "single women", "widow", "ekal mahila", "widow allowance",
        "एकल महिला", "विधवा", "एकल महिला भत्ता", "विधवा भत्ता"
      ],
      sections: {
        en: {
          summary: "Social security allowance for eligible single women / widows through the ward.",
          documents: "• Citizenship certificate\n• Proof of being single/widow (death certificate of spouse if widow)\n• Application form\n• Bank account details\n• Photos",
          deadline: "Apply when eligible; annual renewal",
          processing: "Ward recommendation then enrolment — confirm timeline",
          who: "Eligible single women as defined by current social security rules (confirm age/criteria with ward)",
          where: "Social Security desk, Gundu Ward Office",
          late: "Criteria and amount can change — always confirm with ward",
          fee: "Application free. Allowance amount to be confirmed"
        },
        ne: {
          summary: "योग्य एकल महिला / विधवालाई वडामार्फत सामाजिक सुरक्षा भत्ता।",
          documents: "• नागरिकता\n• एकल/विधवा प्रमाण (पति मृत्यु प्रमाणपत्र भए)\n• निवेदन फारम\n• बैंक खाता\n• फोटो",
          deadline: "योग्य भएपछि; वार्षिक नवीकरण",
          processing: "वडा सिफारिस पछि दर्ता — समय पुष्टि गर्ने",
          who: "प्रचलित नियमअनुसार योग्य एकल महिला (उमेर/मापदण्ड वडामा पुष्टि)",
          where: "गुण्डु वडाको सामाजिक सुरक्षा शाखा",
          late: "मापदण्ड र रकम परिवर्तन हुन सक्छ — सधैं वडामा पुष्टि",
          fee: "निवेदन निःशुल्क। भत्ता रकम पुष्टि गर्ने"
        }
      },
      checklist: {
        en: ["Citizenship", "Widow/single proof", "Application form", "Bank details", "Photos"],
        ne: ["नागरिकता", "एकल/विधवा प्रमाण", "निवेदन फारम", "बैंक विवरण", "फोटो"]
      },
      source: "General social security practice. Exact criteria to confirm with ward."
    },
    {
      id: "disability",
      category: "social",
      name: { en: "Disability Allowance", ne: "अपाङ्गता भत्ता" },
      icon: "♿",
      keywords: [
        "disability", "disabled", "apanga", "handicap", "disability allowance",
        "अपाङ्गता", "अपाङ्ग", "अपाङ्गता भत्ता", "अपांगता"
      ],
      sections: {
        en: {
          summary: "Social security allowance for persons with disability (classification-based).",
          documents: "• Citizenship\n• Disability identity card / classification certificate\n• Application form\n• Bank account\n• Photos",
          deadline: "Apply after obtaining disability classification",
          processing: "Depends on classification and ward process",
          who: "Persons with classified disability as per government rules",
          where: "Gundu Ward Office (Social Security) after classification",
          late: "Disability ID/classification is usually required first",
          fee: "Application free. Allowance depends on classification (confirm)"
        },
        ne: {
          summary: "अपाङ्गता भएका व्यक्तिलाई वर्गीकरणमा आधारित सामाजिक सुरक्षा भत्ता।",
          documents: "• नागरिकता\n• अपाङ्गता परिचयपत्र / वर्गीकरण प्रमाणपत्र\n• निवेदन फारम\n• बैंक खाता\n• फोटो",
          deadline: "अपाङ्गता वर्गीकरण पछि निवेदन",
          processing: "वर्गीकरण र वडा प्रक्रियामा निर्भर",
          who: "सरकारी नियमअनुसार वर्गीकृत अपाङ्गता भएका व्यक्ति",
          where: "वर्गीकरणपछि गुण्डु वडा (सामाजिक सुरक्षा)",
          late: "पहिला अपाङ्गता परिचयपत्र/वर्गीकरण चाहिन्छ",
          fee: "निवेदन निःशुल्क। भत्ता वर्गीकरणअनुसार"
        }
      },
      checklist: {
        en: ["Citizenship", "Disability ID / classification certificate", "Application form", "Bank details", "Photos"],
        ne: ["नागरिकता", "अपाङ्गता परिचयपत्र / वर्गीकरण", "निवेदन फारम", "बैंक विवरण", "फोटो"]
      },
      source: "General social security practice. Confirm classification process with ward/municipality."
    },

    // ========== COMPLAINTS & OTHER ==========
    {
      id: "complaint",
      category: "other",
      name: { en: "Complaint Registration", ne: "गुनासो दर्ता" },
      icon: "📝",
      keywords: ["complaint", "grievance", "gunaso", "ujuri", "गुनासो", "उजुरी", "गुनासो दर्ता"],
      sections: {
        en: {
          summary: "Register a complaint or grievance at the ward office.",
          documents: "• Written complaint stating the problem\n• Citizenship copy (confirm for anonymous)\n• Supporting evidence or photos if any",
          deadline: "As soon as the issue arises",
          processing: "Immediate to about 7–15 days depending on the case",
          who: "Any resident, affected citizen, or community group",
          where: "Registration/dispatch desk, Ward Secretary, or grievance officer",
          late: "Phone or online complaints: to be confirmed",
          fee: "Usually free. Judicial Committee matters may differ"
        },
        ne: {
          summary: "वडा कार्यालयमा गुनासो वा उजुरी दर्ता।",
          documents: "• समस्या खुलाएको लिखित निवेदन\n• नागरिकता प्रतिलिपि\n• सहायक प्रमाण/फोटो भए",
          deadline: "समस्या आएपछि सकेसम्म चाँडो",
          processing: "तत्काल देखि करिब ७–१५ दिन",
          who: "वडावासी, प्रभावित नागरिक वा समुदाय समूह",
          where: "दर्ता डेस्क, वडा सचिव वा गुनासो अधिकारी",
          late: "फोन/अनलाइन: वडामा पुष्टि",
          fee: "सामान्यतया निःशुल्क"
        }
      },
      checklist: {
        en: ["Written complaint application", "Citizenship copy", "Evidence / photos if available"],
        ne: ["लिखित गुनासो निवेदन", "नागरिकता प्रतिलिपि", "प्रमाण / फोटो भए"]
      },
      source: "General guideline. Verification pending."
    },
    {
      id: "business",
      category: "other",
      name: { en: "Business / Firm Recommendation", ne: "व्यवसाय / फर्म सिफारिस" },
      icon: "🏪",
      keywords: [
        "business", "firm", "shop", "registration", "business recommendation",
        "firm recommendation", "व्यवसाय", "फर्म", "पसल", "व्यवसाय सिफारिस", "फर्म सिफारिस"
      ],
      sections: {
        en: {
          summary: "Ward recommendation often needed before municipal business/firm registration.",
          documents: "• Application\n• Citizenship\n• Rent agreement or ownership proof of location\n• Photos / sketch of location if asked\n• Other documents as per municipality rules",
          deadline: "Before starting the business registration process",
          processing: "Confirm with ward and municipality",
          who: "Person or partners starting the business",
          where: "Gundu Ward Office first, then municipality",
          late: "Requirements can vary by business type",
          fee: "Ward recommendation fee + municipal registration fee (confirm both)"
        },
        ne: {
          summary: "नगरपालिकामा व्यवसाय/फर्म दर्ता गर्नुअघि अक्सर वडा सिफारिस चाहिन्छ।",
          documents: "• निवेदन\n• नागरिकता\n• स्थानको भाडा सम्झौता वा स्वामित्व प्रमाण\n• स्थानको फोटो/स्केच (मागेमा)\n• नगर नियमअनुसार अन्य",
          deadline: "व्यवसाय दर्ता प्रक्रिया सुरु गर्नुअघि",
          processing: "वडा र नगरपालिकामा पुष्टि",
          who: "व्यवसाय सुरु गर्ने व्यक्ति वा साझेदार",
          where: "पहिला गुण्डु वडा, त्यसपछि नगरपालिका",
          late: "व्यवसायको प्रकारअनुसार आवश्यकता फरक हुन सक्छ",
          fee: "वडा सिफारिस शुल्क + नगर दर्ता शुल्क (दुवै पुष्टि)"
        }
      },
      checklist: {
        en: ["Application", "Citizenship", "Location proof (rent/ownership)", "Photos if required"],
        ne: ["निवेदन", "नागरिकता", "स्थान प्रमाण (भाडा/स्वामित्व)", "फोटो (आवश्यक भए)"]
      },
      source: "General municipal practice. Confirm exact list with ward/municipality."
    },
    {
      id: "wardinfo",
      category: "other",
      name: { en: "Ward Information", ne: "वडा जानकारी" },
      icon: "🏛️",
      keywords: [
        "office hours", "office time", "contact", "phone", "location", "address",
        "ward office", "ward information", "कार्यालय समय", "ठेगाना", "फोन", "सम्पर्क", "वडा जानकारी"
      ],
      sections: {
        en: {
          summary: "Contact and basic information for Gundu Ward Office (Ward No. 7).",
          documents: "—",
          deadline: "—",
          processing: "—",
          who: "Anyone needing ward services",
          where: "Ward phone: 01-5090155\nMunicipality (Katunje): 01-6619625\nEmail: official@suryabinayakmun.gov.np\nWeb: suryabinayakmun.gov.np",
          late: "Exact office hours and full street address still to be confirmed",
          fee: "—"
        },
        ne: {
          summary: "गुण्डु वडा कार्यालय (वडा नं. ७) को सम्पर्क जानकारी।",
          documents: "—",
          deadline: "—",
          processing: "—",
          who: "वडा सेवा चाहिने जोकोही",
          where: "वडा फोन: ०१-५०९०१५५\nनगरपालिका (कटुन्जे): ०१-६६१९६२५\nइमेल: official@suryabinayakmun.gov.np\nवेब: suryabinayakmun.gov.np",
          late: "कार्यालय समय र पूरा ठेगाना पुष्टि गर्न बाँकी",
          fee: "—"
        }
      },
      checklist: { en: [], ne: [] },
      source: "Public contact details. Hours & exact location pending verification."
    }
  ],

  suggestions: {
    en: [
      "How do I register a birth?",
      "Senior citizen allowance documents",
      "What is needed for marriage registration?",
      "How to get relationship verification?",
      "Single woman allowance",
      "Ward office phone number"
    ],
    ne: [
      "जन्म दर्ता कसरी गर्ने?",
      "ज्येष्ठ नागरिक भत्ताका कागजात",
      "विवाह दर्तामा के चाहिन्छ?",
      "नाता प्रमाणित कसरी लिने?",
      "एकल महिला भत्ता",
      "वडा कार्यालयको फोन नम्बर"
    ]
  },

  ui: {
    en: {
      services: "Services",
      contact: "Contact",
      quickTips: "Quick Tips",
      tip1: "Most registrations have a 35-day deadline.",
      tip2: "Bring original documents + photocopies.",
      tip3: "Call the ward office before visiting.",
      assistantTitle: "AI Citizen Assistant",
      assistantSubtitle: "Ask about ward services in Nepali or English",
      inputPlaceholder: "Type or speak your question...",
      disclaimer: "Information assistant only — not an official registration portal. Please confirm requirements with the ward office.",
      welcome: "Namaste! Welcome to Gundu Smart Ward.\nI can help with birth, death, marriage, migration, recommendations, social security allowances, complaints, business recommendations and more.\n\nHow can I help you today?",
      notFound: "Sorry, I don't have that information in the knowledge base yet.\nPlease call the ward office at 01-5090155 or visit in person.",
      officeHoursNote: "Office hours: to be confirmed with the ward office.",
      downloadPdf: "Download checklist (PDF)",
      listening: "Listening… speak now",
      voiceNotSupported: "Voice input is not supported in this browser.",
      categories: {
        all: "All",
        civil: "Civil Registration",
        recommendation: "Recommendations",
        social: "Social Security",
        other: "Other Services"
      },
      labels: {
        documents: "Documents needed",
        deadline: "Time limit",
        processing: "Processing time",
        who: "Who can apply",
        where: "Where to submit",
        late: "Notes",
        fee: "Fee"
      }
    },
    ne: {
      services: "सेवाहरू",
      contact: "सम्पर्क",
      quickTips: "द्रुत सुझाव",
      tip1: "धेरैजसो दर्ताको समयसीमा ३५ दिनको हुन्छ।",
      tip2: "सक्कल कागजात र फोटोकपी दुवै लैजानुहोस्।",
      tip3: "जानुअघि वडा कार्यालयमा फोन गर्नुहोस्।",
      assistantTitle: "एआई नागरिक सहायक",
      assistantSubtitle: "नेपाली वा अंग्रेजीमा वडा सेवाबारे सोध्नुहोस्",
      inputPlaceholder: "प्रश्न लेख्नुहोस् वा बोल्नुहोस्...",
      disclaimer: "यो केवल जानकारी सहायक हो — आधिकारिक दर्ता पोर्टल होइन। कृपया वडा कार्यालयमा पुष्टि गर्नुहोस्।",
      welcome: "नमस्ते! गुण्डु स्मार्ट वडामा स्वागत छ।\nम जन्म, मृत्यु, विवाह, बसाइँसराइ, सिफारिस, सामाजिक सुरक्षा भत्ता, गुनासो, व्यवसाय सिफारिस लगायतमा सहयोग गर्न सक्छु।\n\nआज म तपाईंलाई कसरी सहयोग गर्न सक्छु?",
      notFound: "माफ गर्नुहोस्, यो जानकारी अहिले ज्ञानकोषमा छैन।\nकृपया वडा कार्यालयमा ०१-५०९०१५५ मा फोन गर्नुहोस्।",
      officeHoursNote: "कार्यालय समय: वडा कार्यालयमा पुष्टि गर्ने।",
      downloadPdf: "चेकलिस्ट डाउनलोड (PDF)",
      listening: "सुन्दैछु… अब बोल्नुहोस्",
      voiceNotSupported: "यो ब्राउजरमा भ्वाइस इनपुट समर्थित छैन।",
      categories: {
        all: "सबै",
        civil: "सिभिल दर्ता",
        recommendation: "सिफारिस",
        social: "सामाजिक सुरक्षा",
        other: "अन्य सेवा"
      },
      labels: {
        documents: "चाहिने कागजात",
        deadline: "समयसीमा",
        processing: "लाग्ने समय",
        who: "कसले निवेदन दिन सक्छ",
        where: "कहाँ बुझाउने",
        late: "थप जानकारी",
        fee: "शुल्क"
      }
    }
  }
};
