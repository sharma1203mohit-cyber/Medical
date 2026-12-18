export type LanguageCode = 'en' | 'hi' | 'ar';

export interface TranslationBundle {
  dir: 'ltr' | 'rtl';
  langLabel: string;
  tagline: string;
  nav: {
    treatments: string;
    hospitals: string;
    howItWorks: string;
    requestPlan: string;
    cta: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    regionsLine: string;
    primaryCta: string;
    whatsappCta: string;
    proofSavings: string;
    proofHospitals: string;
    proofTurnaround: string;
    proofHubsValue: string;
    proofDesk: string;
  };
  finder: {
    title: string;
    subtitle: string;
    allTreatments: string;
    allHubs: string;
    hubLabel: string;
    hospitalsLabel: string;
    indiaEstimateLabel: string;
    requestEstimateBtn: string;
    emptyTitle: string;
    emptyBody: string;
    resetFilters: string;
    disclaimer: string;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  form: {
    title: string;
    subtitle: string;
    fullName: string;
    country: string;
    countryOther: string;
    phone: string;
    email: string;
    condition: string;
    preferredCity: string;
    noPreference: string;
    notes: string;
    consentLabel: string;
    submitBtn: string;
    confirmedTitle: string;
    confirmedBody: string;
    sendWhatsAppBtn: string;
    copyWhatsAppBtn: string;
    copiedWhatsAppBtn: string;
    newInquiryBtn: string;
  };
  floatingWhatsapp: string;
  aiGuideLabel: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    dir: 'ltr',
    langLabel: 'English',
    tagline: 'Your Trusted Guide to World-Class Healthcare in India',
    nav: {
      treatments: 'Treatments',
      hospitals: 'Hospitals',
      howItWorks: 'How It Works',
      requestPlan: 'Inquiry Form',
      cta: 'Get Free Plan',
    },
    hero: {
      headline: 'World-Class Medical Treatment in India, Coordinated End to End.',
      subheadline:
        'Explore JCI and NABH accredited Indian hospitals with approximate treatment estimates 60–80% lower than typical US or European costs and end-to-end travel assistance.',
      regionsLine: 'Serving patients from Africa, the Middle East, CIS, Europe, and the USA',
      primaryCta: 'Get Free Treatment Plan',
      whatsappCta: 'Chat on WhatsApp',
      proofSavings: 'Approximate Cost Difference',
      proofHospitals: 'Accredited Partner Hospitals',
      proofTurnaround: 'Specialist Medical Opinion',
      proofHubsValue: '5 Hubs',
      proofDesk: '24/7 International Desk',
    },
    finder: {
      title: 'Treatment & Cost Estimator',
      subtitle:
        'Explore key clinical specialties, approximate treatment budgets in India, and accredited medical hubs.',
      allTreatments: 'All Treatments',
      allHubs: 'All Cities',
      hubLabel: 'Medical Hubs',
      hospitalsLabel: 'Partner Hospitals',
      indiaEstimateLabel: 'Estimated India Cost',
      requestEstimateBtn: 'Request Estimate',
      emptyTitle: 'No treatments match this city filter',
      emptyBody: 'Reset the city or specialty filter to view all accredited treatment programs.',
      resetFilters: 'Show All Treatments',
      disclaimer:
        'Note: Listed costs are approximate estimates for standard cases and depend on specialist evaluation, hospital room category, and individual medical reports.',
    },
    howItWorks: {
      title: 'How It Works',
      subtitle: 'Four structured steps from medical report review to safe recovery back home.',
      steps: [
        {
          number: '01.',
          title: 'Send Medical Reports',
          description:
            'Share your diagnosis, scans, or doctor summary securely via our form or WhatsApp.',
        },
        {
          number: '02.',
          title: 'Receive Treatment Plan & Cost Estimate',
          description:
            'Get specialist opinions and itemized cost comparisons from leading Indian hospitals within 24–48 hours.',
        },
        {
          number: '03.',
          title: 'Medical Visa & Travel Assistance',
          description:
            'We arrange official hospital visa invitation letters, airport pickup, and nearby guest accommodation.',
        },
        {
          number: '04.',
          title: 'Treatment & Recovery in India',
          description:
            'Dedicated bilingual coordinators assist with hospital admission, consultation, and post-discharge follow-up.',
        },
      ],
    },
    form: {
      title: 'International Patient Inquiry',
      subtitle:
        'Submit your details to receive a complimentary specialist evaluation and approximate cost breakdown.',
      fullName: 'Full Name',
      country: 'Country',
      countryOther: 'Specify Country',
      phone: 'Phone / WhatsApp Number (with country code)',
      email: 'Email Address',
      condition: 'Medical Condition / Treatment Needed',
      preferredCity: 'Preferred Indian City (Optional)',
      noPreference: 'No Preference — Recommend Suitable Hospital',
      notes: 'Additional Notes / Message',
      consentLabel:
        'I consent to MedBridge India contacting me via WhatsApp/Email regarding my treatment inquiry.',
      submitBtn: 'Submit Free Inquiry',
      confirmedTitle: 'Inquiry Saved — Ready for Immediate Review',
      confirmedBody:
        'Your request has been logged. For the fastest coordinator review, forward your summary directly to our WhatsApp medical desk.',
      sendWhatsAppBtn: 'Open WhatsApp (+91 9354542787) with Pre-Filled Details',
      copyWhatsAppBtn: 'Copy WhatsApp Summary',
      copiedWhatsAppBtn: 'WhatsApp Summary Copied',
      newInquiryBtn: 'Submit Another Inquiry',
    },
    floatingWhatsapp: 'WhatsApp Desk',
    aiGuideLabel: 'AI Travel Guide',
  },
  hi: {
    dir: 'ltr',
    langLabel: 'हिंदी',
    tagline: 'भारत में विश्व-स्तरीय स्वास्थ्य सेवा के लिए आपका विश्वसनीय मार्गदर्शक',
    nav: {
      treatments: 'उपचार',
      hospitals: 'अस्पताल',
      howItWorks: 'प्रक्रिया',
      requestPlan: 'पूछताछ फ़ॉर्म',
      cta: 'निःशुल्क योजना पाएं',
    },
    hero: {
      headline: 'भारत में विश्व-स्तरीय चिकित्सा उपचार, संपूर्ण समन्वय के साथ।',
      subheadline:
        'JCI और NABH मान्यता प्राप्त भारतीय अस्पतालों में जटिल सर्जरी और विशेष देखभाल पर अनुमानित 60–80% कम लागत का लाभ उठाएं, यात्रा से पहले स्पष्ट अनुमान के साथ।',
      regionsLine: 'अफ्रीका, मध्य पूर्व, CIS, यूरोप और अमेरिका के मरीज़ों के लिए समर्पित सेवा',
      primaryCta: 'निःशुल्क उपचार योजना पाएं',
      whatsappCta: 'WhatsApp पर चैट करें',
      proofSavings: 'अनुमानित लागत बचत',
      proofHospitals: 'मान्यता प्राप्त अस्पताल',
      proofTurnaround: 'त्वरित विशेषज्ञ डॉक्टर राय',
      proofHubsValue: '5 शहर',
      proofDesk: '24/7 अंतर्राष्ट्रीय सहायता',
    },
    finder: {
      title: 'उपचार एवं लागत अनुमानक',
      subtitle:
        'भारत में प्रमुख चिकित्सा विशेषज्ञताओं, अनुमानित उपचार लागत और प्रमुख शहरों का विवरण देखें।',
      allTreatments: 'सभी उपचार',
      allHubs: 'सभी शहर',
      hubLabel: 'प्रमुख चिकित्सा केंद्र',
      hospitalsLabel: 'प्रमुख अस्पताल',
      indiaEstimateLabel: 'अनुमानित भारत लागत',
      requestEstimateBtn: 'अनुमान अनुरोध करें',
      emptyTitle: 'इस शहर फ़िल्टर से कोई उपचार नहीं मिला',
      emptyBody: 'सभी मान्यता प्राप्त उपचार देखने के लिए फ़िल्टर रीसेट करें।',
      resetFilters: 'सभी उपचार दिखाएं',
      disclaimer:
        'नोट: दर्शाई गई लागत मानक मामलों के लिए अनुमानित है और अंतिम खर्च डॉक्टर के मूल्यांकन तथा मेडिकल रिपोर्ट पर निर्भर करता है।',
    },
    howItWorks: {
      title: 'यह कैसे काम करता है',
      subtitle: 'मेडिकल रिपोर्ट समीक्षा से लेकर सुरक्षित रिकवरी तक चार सरल चरण।',
      steps: [
        {
          number: '01.',
          title: 'मेडिकल रिपोर्ट भेजें',
          description: 'हमारी वेबसाइट या WhatsApp पर अपनी रिपोर्ट, स्कैन और डॉक्टर का विवरण साझा करें।',
        },
        {
          number: '02.',
          title: 'उपचार योजना और लागत अनुमान पाएं',
          description: '24–48 घंटों में प्रमुख भारतीय अस्पतालों से विशेषज्ञ राय और लागत तुलना प्राप्त करें।',
        },
        {
          number: '03.',
          title: 'मेडिकल वीज़ा और यात्रा सहायता',
          description: 'हम अस्पताल का वीज़ा निमंत्रण पत्र, एयरपोर्ट पिकअप और रहने की व्यवस्था करते हैं।',
        },
        {
          number: '04.',
          title: 'भारत में उपचार और रिकवरी',
          description: 'भर्ती से लेकर डिस्चार्ज के बाद फॉलो-अप तक समर्पित समन्वयक आपके साथ रहते हैं।',
        },
      ],
    },
    form: {
      title: 'अंतर्राष्ट्रीय रोगी पूछताछ फ़ॉर्म',
      subtitle: 'निःशुल्क डॉक्टर मूल्यांकन और उपचार लागत अनुमान के लिए अपना विवरण भरें।',
      fullName: 'पूरा नाम',
      country: 'देश',
      countryOther: 'देश का नाम लिखें',
      phone: 'फ़ोन / WhatsApp नंबर (देश कोड सहित)',
      email: 'ईमेल पता',
      condition: 'चिकित्सा स्थिति / आवश्यक उपचार',
      preferredCity: 'पसंदीदा भारतीय शहर (वैकल्पिक)',
      noPreference: 'कोई प्राथमिकता नहीं — उपयुक्त अस्पताल सुझाएं',
      notes: 'अतिरिक्त जानकारी / संदेश',
      consentLabel:
        'मैं MedBridge India को मेरी उपचार पूछताछ के संबंध में WhatsApp/ईमेल के माध्यम से संपर्क करने की सहमति देता/देती हूँ।',
      submitBtn: 'निःशुल्क पूछताछ भेजें',
      confirmedTitle: 'पूछताछ सहेजी गई — त्वरित समीक्षा के लिए तैयार',
      confirmedBody:
        'आपका विवरण सहेजा जा चुका है। सबसे तेज़ डॉक्टर समीक्षा के लिए नीचे दिए बटन से WhatsApp पर विवरण भेजें।',
      sendWhatsAppBtn: 'WhatsApp (+91 9354542787) पर विवरण खोलें',
      copyWhatsAppBtn: 'WhatsApp सारांश कॉपी करें',
      copiedWhatsAppBtn: 'सारांश कॉपी हो गया',
      newInquiryBtn: 'नई पूछताछ दर्ज करें',
    },
    floatingWhatsapp: 'WhatsApp सहायता',
    aiGuideLabel: 'AI यात्रा गाइड',
  },
  ar: {
    dir: 'rtl',
    langLabel: 'العربية',
    tagline: 'دليلك الموثوق للرعاية الصحية العالمية في الهند',
    nav: {
      treatments: 'العلاجات',
      hospitals: 'المستشفيات',
      howItWorks: 'كيف نعمل',
      requestPlan: 'نموذج الاستفسار',
      cta: 'احصل على خطة مجانية',
    },
    hero: {
      headline: 'رعاية طبية عالمية المستوى في الهند، بتنسيق شامل من البداية إلى التعافي.',
      subheadline:
        'تعرّف على المستشفيات الهندية المعتمدة من JCI وNABH مع تكاليف تقديرية أقل بنسبة 60–80% تقريباً مقارنة بالولايات المتحدة وأوروبا ومساعدة متكاملة للسفر.',
      regionsLine: 'نخدم المرضى من الشرق الأوسط وأفريقيا ورابطة الدول المستقلة وأوروبا والولايات المتحدة',
      primaryCta: 'احصل على خطة علاج مجانية',
      whatsappCta: 'تحدث عبر واتساب',
      proofSavings: 'فرق التكلفة التقديري',
      proofHospitals: 'مستشفيات معتمدة دولياً',
      proofTurnaround: 'رأي الاستشاري الطبي',
      proofHubsValue: '5 مدن طبية',
      proofDesk: 'مكتب دولي على مدار الساعة',
    },
    finder: {
      title: 'دليل العلاجات وتقدير التكلفة',
      subtitle:
        'استعرض التخصصات الطبية الرئيسية والتكلفة التقديرية في الهند وأبرز المراكز الطبية المعتمدة.',
      allTreatments: 'جميع العلاجات',
      allHubs: 'جميع المدن',
      hubLabel: 'المدن الطبية',
      hospitalsLabel: 'المستشفيات الموصى بها',
      indiaEstimateLabel: 'التكلفة التقديرية في الهند',
      requestEstimateBtn: 'اطلب تقدير التكلفة',
      emptyTitle: 'لا توجد علاجات مطابقة لمرشح المدينة',
      emptyBody: 'أعد ضبط المرشح لعرض جميع البرامج العلاجية المعتمدة.',
      resetFilters: 'عرض جميع العلاجات',
      disclaimer:
        'ملاحظة: التكاليف المذكورة تقديرية للحالات القياسية وتعتمد على تقييم الطبيب المختص والتقارير الطبية للمريض.',
    },
    howItWorks: {
      title: 'كيف نعمل',
      subtitle: 'أربع خطوات واضحة من مراجعة التقارير الطبية حتى العودة بأمان إلى وطنك.',
      steps: [
        {
          number: '01.',
          title: 'أرسل التقارير الطبية',
          description: 'شارك الفحوصات والأشعة وتقرير الطبيب بأمان عبر النموذج أو واتساب.',
        },
        {
          number: '02.',
          title: 'استلم خطة العلاج والتكلفة التقديرية',
          description: 'احصل على رأي الاستشاريين ومقارنة الأسعار من المستشفيات الرائدة خلال 24–48 ساعة.',
        },
        {
          number: '03.',
          title: 'التأشيرة الطبية وترتيبات السفر',
          description: 'نوفّر خطاب الدعوة الرسمي للتأشيرة الطبية والاستقبال من المطار والإقامة القريبة.',
        },
        {
          number: '04.',
          title: 'العلاج والتعافي في الهند',
          description: 'يرافقك منسقون ناطقون بالعربية والإنجليزية طوال فترة الإقامة والمتابعة بعد الخروج.',
        },
      ],
    },
    form: {
      title: 'استفسار المرضى الدوليين',
      subtitle: 'أدخل بياناتك للحصول على تقييم طبي مجاني وتقدير تقريبي لتكلفة العلاج.',
      fullName: 'الاسم الكامل',
      country: 'الدولة',
      countryOther: 'اذكر اسم الدولة',
      phone: 'رقم الهاتف / واتساب (مع رمز الدولة)',
      email: 'البريد الإلكتروني',
      condition: 'الحالة الطبية / العلاج المطلوب',
      preferredCity: 'المدينة الهندية المفضلة (اختياري)',
      noPreference: 'لا يوجد تفضيل — رشّح المستشفى المناسب',
      notes: 'ملاحظات إضافية / رسالة',
      consentLabel:
        'أوافق على تواصل MedBridge India معي عبر واتساب أو البريد الإلكتروني بخصوص استفسار العلاج.',
      submitBtn: 'إرسال الاستفسار مجاناً',
      confirmedTitle: 'تم حفظ الاستفسار بنجاح',
      confirmedBody:
        'تم تسجيل طلبك. للحصول على أسرع مراجعة طبية، أرسل ملخص الحالة مباشرة إلى مكتب واتساب الطبي.',
      sendWhatsAppBtn: 'فتح واتساب (+91 9354542787) مع التفاصيل الجاهزة',
      copyWhatsAppBtn: 'نسخ ملخص واتساب',
      copiedWhatsAppBtn: 'تم نسخ الملخص',
      newInquiryBtn: 'إرسال استفسار جديد',
    },
    floatingWhatsapp: 'مكتب واتساب',
    aiGuideLabel: 'مساعد السفر الذكي',
  },
};
