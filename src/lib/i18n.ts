export type Lang = "en" | "ar";

export const UI_TEXT = {
  brandName: { en: "Mobin Gents Tailor", ar: "خياط مبين" },
  brandShort: { en: "MOBIN", ar: "خياط مبين" },
  brandSub: { en: "SHINAS • EST. 1988", ar: "شناص • منذ ١٩٨٨" },
  announcements: [
    {
      en: "38 Years of Tailoring Mastery in Aqar, Shinas • Now Shipping Worldwide",
      ar: "٣٨ عاماً من إتقان الخياطة في العقر، شناص • شحن سريع لجميع أنحاء العالم",
    },
    {
      en: "Free Alterations in Aqar, Shinas • Official Government Standard Cuts",
      ar: "تعديلات مجانية في العقر، شناص • قصات رسمية معتمدة للجهات الحكومية",
    },
    {
      en: "Custom Thobe Studio — Select Cut, Fabric, Shade & Exact Measurements",
      ar: "استوديو التفصيل — اختر القصة والقماش واللون والمقاسات الدقيقة",
    },
  ],
  nav: {
    studio: { en: "Bespoke Studio", ar: "استوديو التفصيل" },
    dishdasha: { en: "Dishdasha | Thobe", ar: "الدشداشة | الثوب" },
    fabrics: { en: "Fabrics Collection", ar: "الأقمشة الفاخرة" },
    traditional: { en: "Traditional Wear", ar: "الأزياء التراثية" },
    readyToWear: { en: "Ready-to-Wear", ar: "جاهز للارتداء" },
    heritage: { en: "Our 38-Year Heritage", ar: "إرثنا منذ ٣٨ عاماً" },
    searchPlaceholder: {
      en: "Search Omani Dishdasha, Toyobo, Qatari, Saudi...",
      ar: "ابحث عن دشداشة عُمانية، تويوبو، ثوب قطري، سعودي...",
    },
  },
  hero: [
    {
      eyebrow: { en: "EST. 1988 • AQAR, SHINAS, OMAN", ar: "تأسس عام ١٩٨٨ • العقر، شناص، عُمان" },
      title: {
        en: "The Signature of Omani Craftsmanship",
        ar: "توقيع الحرفية العُمانية الأصيلة",
      },
      subtitle: {
        en: "Thirty-eight years serving generations from Aqar, Shinas, Oman. Avg 10–15 OMR depending on fabric & measurements.",
        ar: "ثمانية وثلاثون عاماً في خدمة الأجيال من العقر، شناص، عُمان. متوسط ١٠–١٥ ر.ع. حسب القماش والمقاس.",
      },
      ctaPrimary: { en: "Customize Now", ar: "ابدأ التفصيل" },
      ctaSecondary: { en: "Explore Collections", ar: "تصفح المجموعات" },
      image: "/images/hero-omani.jpg",
      hrefPrimary: "/customize?cut=omani-classic",
      hrefSecondary: "/collections",
    },
    {
      eyebrow: { en: "NINE GCC REGIONAL SILHOUETTES", ar: "تسع قصات خليجية أصيلة" },
      title: {
        en: "GCC Royal Cuts, One Heritage House",
        ar: "قصات الخليج الملكية من دار واحدة",
      },
      subtitle: {
        en: "Authentic Omani Official, Emirati Kandura, Qatari, Saudi, Kuwaiti, and Bahraini Abboodi precision tailoring.",
        ar: "تفصيل متقن للعُماني الرسمي، الكندورة الإماراتية، القطري، السعودي، الكويتي، والبحريني عبودي.",
      },
      ctaPrimary: { en: "Compare & Customize", ar: "قارن وخصّص تصميمك" },
      ctaSecondary: { en: "View Ready-to-Wear", ar: "مجموعة الجاهز" },
      image: "/images/hero-gcc.jpg",
      hrefPrimary: "/customize",
      hrefSecondary: "/collections?category=ready-to-wear",
    },
    {
      eyebrow: { en: "INTERACTIVE SPEC BUILDER", ar: "نظام مواصفات التفصيل المخصص" },
      title: {
        en: "Tailor Every Collar, Fabric & Measure",
        ar: "خصّص كل تفصيلة في الياقة والقماش والمقاس",
      },
      subtitle: {
        en: "Select regional cut, Abboodi V/Box collar gap, Kuwaiti shirt collar, Japanese Toyobo shades, and exact cm/in measurements.",
        ar: "اختر القصة الخليجية، فتحة ياقة عبودي (V أو مربعة)، ياقة الكويت الرسمية، درجات الأقمشة، ومقاساتك الدقيقة.",
      },
      ctaPrimary: { en: "Open Spec Studio", ar: "ادخل الاستوديو الآن" },
      ctaSecondary: { en: "Browse Fabric Library", ar: "مكتبة الأقمشة" },
      image: "/images/hero-studio-3d.jpg",
      hrefPrimary: "/customize",
      hrefSecondary: "/fabrics",
    },
  ],
  sections: {
    regionalTitle: { en: "Shop by Regional Cut", ar: "تسوّق حسب القصة الخليجية" },
    regionalSubtitle: {
      en: "Every Gulf silhouette carries unmistakable collar, placket, button, and cuff regulations—engineered to perfection by our Shinas master tailors.",
      ar: "لكل دولة خليجية تفاصيلها الدقيقة في الياقة والمرد والأزرار والأساور — متقنة بأنامل خبرائنا في العقر، شناص.",
    },
    bestSellingTitle: { en: "Signature Ready-Made & Seasonal", ar: "الأكثر مبيعاً والموسمية" },
    bestSellingSubtitle: {
      en: "Instant luxury dispatch from Aqar, Shinas, or customize any piece with your fabric, color, and measurements.",
      ar: "شحن فوري فاخر من العقر، شناص، أو خصّص أي قطعة بالقماش واللون والمقاس.",
    },
    studioBannerEyebrow: {
      en: "CLEAR SPECIFICATION BUILDER",
      ar: "تجربة تفصيل واضحة ودقيقة",
    },
    studioBannerTitle: {
      en: "Bespoke Thobe Spec Studio",
      ar: "استوديو مواصفات التفصيل المخصص",
    },
    studioBannerCopy: {
      en: "Select your regional cut, Abboodi V/Box collar gap, Kuwaiti shirt collar, 1 vs 2 collar buttons, Japanese Toyobo or Italian Merino fabric shade, and exact textual measurements in inches or cm before ordering.",
      ar: "اختر قصتك الخليجية، فتحة ياقة عبودي (V أو مربعة)، ياقة الكويت الرسمية، عدد أزرار الياقة، لون القماش، ومقاساتك الدقيقة بالسنتيمتر أو الإنش قبل الطلب.",
    },
    heritageEyebrow: { en: "1988 — 2026 • AQAR, SHINAS TO THE WORLD", ar: "١٩٨٨ — ٢٠٢٦ • من العقر، شناص إلى العالم" },
    heritageTitle: {
      en: "Our 38-Year Tailoring Legacy",
      ar: "إرثنا في عالم الخياطة منذ ٣٨ عاماً",
    },
    reviewsTitle: {
      en: "Trusted by Generations in Shinas & GCC",
      ar: "ثقة الأجيال في شناص ودول الخليج",
    },
    faqTitle: {
      en: "Gulf Tailoring Guide & FAQ",
      ar: "دليل التفصيل الخليجي والأسئلة الشائعة",
    },
    compareTitle: {
      en: "Regional Thobe & Dishdasha Specifications",
      ar: "مقارنة مواصفات الدشاديش والثياب الخليجية",
    },
  },
  trust: [
    {
      title: { en: "Worldwide Express Shipping", ar: "شحن دولي سريع" },
      desc: {
        en: "Shinas & Oman in 1–2 days; GCC & USA via DHL Express.",
        ar: "شناص وعُمان خلال ١–٢ يوم؛ الخليج وأمريكا عبر DHL.",
      },
    },
    {
      title: { en: "38 Years of Mastery", ar: "٣٨ عاماً من الإتقان" },
      desc: {
        en: "Countless gentlemen fitted with precision since 1988.",
        ar: "أجيال من العملاء منذ عام ١٩٨٨ بدقة متناهية.",
      },
    },
    {
      title: { en: "Free Alterations in Shinas", ar: "تعديلات مجانية في شناص" },
      desc: {
        en: "Complimentary lifetime fit refinements at our flagship.",
        ar: "تعديلات مجانية لضمان المقاس المثالي في دارنا بالعقر، شناص.",
      },
    },
    {
      title: { en: "Master Tailor Concierge", ar: "استشارة خياط متخصص" },
      desc: {
        en: "Direct call & WhatsApp confirmation at +968 9956 8238.",
        ar: "اتصال مباشر وتأكيد فوري عبر واتساب 99568238.",
      },
    },
  ],
  footer: {
    newsletterTitle: {
      en: "Join the Mobin Majlis",
      ar: "انضم إلى مجلس مبين",
    },
    newsletterSub: {
      en: "Receive private previews of seasonal Japanese Toyobo & Italian wool drops, Eid tailoring slots, and 10% off your first bespoke order.",
      ar: "احصل على إشعارات مبكرة لإصدارات الأقمشة الموسمية ومواعيد تفصيل العيد وخصم ١٠٪ على طلبك الأول.",
    },
    newsletterPlaceholder: { en: "Enter your email address...", ar: "أدخل بريدك الإلكتروني..." },
    newsletterCta: { en: "Subscribe", ar: "اشترك الآن" },
    newsletterSuccess: {
      en: "Welcome to Mobin Majlis. Your private invitation has been recorded.",
      ar: "أهلاً بك في مجلس مبين. تم تسجيل اشتراكك بنجاح.",
    },
    countryLabel: { en: "Shipping & Currency", ar: "الدولة والعملة" },
    rights: {
      en: "© 2026 Mobin Gents Tailor (خياط مبين). All rights reserved. Aqar, Shinas, Sultanate of Oman.",
      ar: "© ٢٠٢٦ خياط مبين. جميع الحقوق محفوظة. العقر، شناص، سلطنة عُمان.",
    },
  },
  cart: {
    title: { en: "Your Bespoke Bag", ar: "حقيبة التسوق" },
    empty: { en: "Your tailoring bag is currently empty.", ar: "حقيبة التسوق فارغة حالياً." },
    emptyCta: { en: "Open Bespoke Studio", ar: "ابدأ التفصيل" },
    subtotal: { en: "Estimated Subtotal", ar: "المجموع الفرعي" },
    freeShippingUnlocked: {
      en: "Complimentary Express Shipping unlocked!",
      ar: "تم تفعيل الشحن السريع المجاني!",
    },
    whatsappCheckout: {
      en: "Confirm Order via WhatsApp",
      ar: "تأكيد الطلب عبر واتساب",
    },
    continueShopping: { en: "Continue Browsing", ar: "متابعة التسوق" },
  },
  studio: {
    steps: [
      { id: 1, title: { en: "Cut & Style", ar: "القصة والتصميم" } },
      { id: 2, title: { en: "Details", ar: "التفاصيل" } },
      { id: 3, title: { en: "Fabric & Color", ar: "القماش واللون" } },
      { id: 4, title: { en: "Measurements", ar: "المقاسات" } },
    ],
    shareBuild: { en: "Share Build Link", ar: "مشاركة التصميم" },
    copied: { en: "Link Copied!", ar: "تم نسخ الرابط!" },
    addToBag: { en: "Add Custom Order to Bag", ar: "أضف التفصيل للحقيبة" },
    resetView: { en: "Reset", ar: "إعادة الضبط" },
  },
};
