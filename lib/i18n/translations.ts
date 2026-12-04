export type Locale = "en" | "ne";

export const DEFAULT_LOCALE: Locale = "en";

const en = {
  common: {
    brandName: "Magic Memory Craft",
    skipToContent: "Skip to content",
    optional: "Optional",
    loadingPhotos: "Loading photos…",
    toggleThemeLabel: "Toggle color theme",
    toggleThemeTitle: "Toggle light / dark mode",
    switchLanguageLabel: "नेपाली भाषामा हेर्नुहोस्",
    switchLanguageTitle: "Switch to Nepali",
    switchLanguageShort: "नेपाली",
  },
  nav: {
    ariaLabel: "Main navigation",
    homeAriaLabel: "Magic Memory Craft home",
    keepsakes: "Keepsakes",
    gallery: "Gallery",
    howItWorks: "How it works",
    contact: "Contact",
    startKeepsake: "Start a keepsake",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
  hero: {
    titleStart: "Keep the",
    titleHighlight: "good things.",
    subtitle:
      "Keep your memories forever. Custom resin photo frames and varmala preservation, made in Butwal and delivered across Nepal.",
    primaryCta: "Start a keepsake",
    secondaryCta: "See the pieces",
    stackAriaLabel: "Featured keepsakes",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    pauseSlideshow: "Pause slideshow",
    playSlideshow: "Play slideshow",
    photos: [
      {
        src: "/images/f1.webp",
        alt: "Family photo displayed in a scalloped resin frame beside purple flowers",
        caption: "Family photo frame",
      },
      {
        src: "/images/f5.jpg",
        alt: "Family photo displayed in a scalloped resin frame beside purple flowers",
        caption: "Family photo frame",
      },
      {
        src: "/images/f4.webp",
        alt: "Round resin keepsakes with red, white, and purple preserved flowers",
        caption: "Pressed flower keepsakes",
      },
      {
        src: "/images/f6.jpg",
        alt: "A pink flower preserved in a clear resin sphere",
        caption: "A bloom in resin",
      },
    ],
  },
  keepsakeCollection: {
    heading: "Find your keepsake",
    subtitle:
      "Preserve wedding flowers, garlands, varmala or maala in resin, or turn a favourite photo into a frame.",
    preservedFlowersTitle: "Preserved flowers",
    preservedFlowersAlt:
      "Round keepsakes with red, white, and purple flowers preserved in resin",
    preservedFlowersLink: "Choose a flower keepsake",
    photoFramesTitle: "Photo frames",
    photoFramesAlt:
      "Scalloped family photo frame with decorative flowers and a gold stand",
    photoFramesLink: "Choose a photo frame",
    details: [
      {
        src: "/images/f6.jpg",
        alt: "Pink flower petals set in a clear resin sphere",
        title: "A bloom you can hold",
      },
      {
        src: "/images/f2.webp",
        alt: "Small keepsake with purple flowers beside a thank-you tag",
        title: "A little thank-you",
      },
      {
        src: "/images/f3.webp",
        alt: "Round resin piece with blue waves, white foam, and a shell-lined shore",
        title: "A little piece of the coast",
      },
    ],
  },
  photoGallery: {
    heading: "Gallery",
    viewAll: "View all photos",
    backHome: "Back to homepage gallery",
    empty: "New photos will appear here.",
  },
  howItWorks: {
    heading: "From memory to keepsake",
    videoAriaLabel: "How a resin photo keepsake is made",
    videoDescription:
      "A photo goes into a translucent mold, clear resin is poured, and glitter falls around the print. The animation jumps ahead to show the finished piece after curing.",
    stepsAriaLabel: "How to request a keepsake",
    steps: [
      {
        title: "Choose your piece",
        description: "Pick a frame or flower keepsake.",
      },
      {
        title: "Review your request",
        description: "Review your choices and open the email draft.",
      },
      {
        title: "Send it for a quote",
        description: "Send it to ask about pricing, timing, and shipping.",
      },
    ],
  },
  features: {
    heading: "Request a keepsake quote",
    ideas: [
      {
        title: "A family photo they’ll keep",
        description:
          "Turn a favorite family photo into something they can display.",
        image: "/images/f5.jpg",
        alt: "Scalloped white resin photo frame on a gold stand displaying a smiling family group photo, edged with dried flowers and dark crystals",
        objectPosition: "center 62%",
        linkLabel: "Frame a photo",
        href: "/order?type=frame",
      },
      {
        title: "Flowers from your wedding day",
        description:
          "Preserve flowers from your wedding bouquet, garland, varmala or maala in a resin keepsake.",
        image: "/images/f4.webp",
        alt: "Three round resin keepsakes preserving deep red, cream, and magenta wedding flowers with couples’ names and dates",
        objectPosition: "center 52%",
        linkLabel: "Preserve flowers",
        href: "/order?type=flowers",
      },
      {
        title: "A gift for someone who was there",
        description:
          "Start with a shared photo or petals from a day you both remember.",
        image: "/images/f6.jpg",
        alt: "Clear resin sphere held between fingertips with a pink and white bloom suspended inside",
        objectPosition: "center 46%",
        linkLabel: "Explore keepsake options",
        href: "/order",
      },
    ],
  },
  footer: {
    tagline: "Resin photo frames and flower preservation.",
    ariaLabel: "Footer",
    keepsakes: "Keepsakes",
    howItWorks: "How it works",
    emailLink: "Email Magic Memory Craft",
  },
  orderPage: {
    heading: "Request a keepsake quote",
    subtitle:
      "Choose a resin photo frame or flower preservation for a wedding bouquet, garland, varmala or maala. Add your details to request a quote in Butwal or Bhairahawa.",
  },
  orderFlow: {
    groupAriaLabel: "Keepsake type",
    frameTitle: "Photo Frame",
    flowersTitle: "Flower Preservation",
    designLabel: "Choose a design",
    designHint: "These photos are examples to help you choose.",
    designs: {
      frame: [
        {
          value: "Photo keepsake",
          label: "Photo keepsake",
          image: "/images/f5.jpg",
        },
        {
          value: "Ocean resin",
          label: "Ocean resin",
          image: "/images/f3.webp",
        },
      ],
      flowers: [
        {
          value: "Round floral keepsake",
          label: "Round floral keepsake",
          image: "/images/f4.webp",
        },
        {
          value: "Single bloom",
          label: "Single bloom",
          image: "/images/f6.jpg",
        },
      ],
    },
    whatsappLabel: "WhatsApp number",
    locationLabel: "City or area",
    eventDateLabel: "Date of your event",
    frameTextLabel: "Text to include in the frame",
    frameTextHint:
      "Add names, a date, or a short message. Enter it as you’d like it to appear.",
    photoLabel: "Photo to frame",
    photoHint: "JPG, PNG or WebP, up to 5 MB.",
    photoError: "Choose a JPG, PNG or WebP image up to 5 MB.",
    removePhoto: "Remove photo",
  },
  wizard: {
    draftReadyTitle: "Your email draft is ready.",
    draftReadyBody:
      "Open the draft in your email app, then send it to request a quote.",
    downloadPhotoDraft: "Download draft with photo",
    photoDraftHelp:
      "Open the downloaded file in your email app to send it with the photo. If your app cannot edit the file, open the email draft below and attach the photo manually.",
    photoDraftError:
      "The download didn’t start. Open the email draft and attach your photo there.",
    openEmailDraft: "Open email draft",
    preparing: "Preparing…",
    prepareError: "Couldn’t prepare the email draft. Please try again.",
    notifications: "Quote notifications",
    prepareQuoteEmail: "Prepare quote email",
    emailNote:
      "The request goes to Magic Memory Craft when you send it from your email app.",
  },
  frameForm: {
    serviceLabel: "Photo Frame",
    stepDesignTitle: "Design your frame",
    stepDesignDesc: "Pick the size and finish. You can't go wrong.",
    frameSizeLegend: "Frame size",
    sizes: [
      { value: "5 × 7 in", label: "5 × 7" },
      { value: "8 × 10 in", label: "8 × 10" },
      { value: "11 × 14 in", label: "11 × 14" },
      { value: "16 × 20 in", label: "16 × 20" },
    ],
    finishLegend: "Wood finish",
    finishes: [
      {
        value: "Natural Oak",
        label: "Natural Oak",
        description: "Light and warm",
      },
      {
        value: "Rich Walnut",
        label: "Rich Walnut",
        description: "Deep, classic brown",
      },
      { value: "Ebony", label: "Ebony", description: "Bold and modern" },
      {
        value: "Whitewash",
        label: "Whitewash",
        description: "Soft farmhouse feel",
      },
    ],
    quantityLabel: "How many?",
    notSureTip:
      "Not sure? Keep the defaults and ask about your options in the email.",
  },
  flowerForm: {
    serviceLabel: "Flower Preservation",
    stepFlowersTitle: "Your flowers",
    stepFlowersDesc:
      "Tell us a little about your blooms and the moment behind them.",
    occasionLegend: "What are the flowers from?",
    occasions: [
      {
        value: "Wedding bouquet",
        label: "Wedding",
        description: "Bridal or bridesmaid bouquets",
      },
      {
        value: "Anniversary / special occasion",
        label: "Special occasion",
        description: "Anniversary, prom, graduation…",
      },
      {
        value: "Other",
        label: "Something else",
        description: "Any other occasion",
      },
    ],
    timingStrong: "Timing matters.",
    timingDefault:
      " Flowers preserve best when they reach us within 3–5 days of your event, so ask about timing before the big day if you can.",
    timingFuture:
      "Tell us your event date when you request a quote so we can discuss timing.",
    timingRecent:
      "Ask for care and shipping instructions before you send your flowers.",
    timingOld:
      "Flowers older than about 5 days may have started to wilt. We'll still do our very best. Mention their condition in the quote request.",
    arrivalLegend: "How will your flowers get to us?",
    arrivals: [
      {
        value: "Shipping",
        label: "Shipping",
        description: "You send the flowers to us.",
      },
      {
        value: "Local pickup",
        label: "Local pickup",
        description: "We collect them if you’re in our pickup area.",
      },
    ],
  },
  quoteAction: {
    chooseServiceError:
      "Please choose a photo frame or flower preservation first.",
    quantityRangeError: "Choose between 1 and 50 frames.",
    formError: "Check the highlighted fields and try again.",
    serviceLabels: {
      frame: "Photo frame",
      flowers: "Flower preservation",
    },
    phoneError:
      "Enter a valid WhatsApp number, including the country code if needed.",
    sharedRequired: {
      whatsapp: "Enter your WhatsApp number.",
      location: "Enter your city or area.",
      design: "Choose a design.",
    },
    required: {
      frame: {
        frameSize: "Pick a frame size.",
        finish: "Pick a wood finish.",
        quantity: "How many frames would you like?",
      },
      flowers: {
        occasion: "Let us know what the flowers are from.",
        arrival: "Choose how your flowers will get to us.",
      },
    },
    sharedFields: {
      whatsapp: "WhatsApp number",
      location: "City or area",
      design: "Reference design",
      eventDate: "Event date",
      frameText: "Text for the frame",
    },
    fields: {
      frame: {
        frameSize: "Frame size",
        finish: "Finish",
        quantity: "Quantity",
      },
      flowers: {
        occasion: "Occasion",
        arrival: "How the flowers will reach us",
      },
    },
    subjectPrefix: "Quote request",
    greeting: "Hi Magic Memory Craft,",
    intro: (serviceLabel: string) =>
      `I’d like a quote for this keepsake: ${serviceLabel}.`,
    closing:
      "Please let me know the price, timing, and what you need from me. Thank you!",
  },
};

export type Translations = typeof en;

const ne: Translations = {
  common: {
    brandName: "Magic Memory Craft",
    skipToContent: "मुख्य सामग्रीमा जानुहोस्",
    optional: "ऐच्छिक",
    loadingPhotos: "तस्बिरहरू लोड हुँदैछन्…",
    toggleThemeLabel: "रङ थिम परिवर्तन गर्नुहोस्",
    toggleThemeTitle: "लाइट / डार्क मोड बदल्नुहोस्",
    switchLanguageLabel: "Switch to English",
    switchLanguageTitle: "अङ्ग्रेजी भाषामा हेर्नुहोस्",
    switchLanguageShort: "EN",
  },
  nav: {
    ariaLabel: "मुख्य नेभिगेसन",
    homeAriaLabel: "Magic Memory Craft गृहपृष्ठ",
    keepsakes: "सम्झनाका वस्तुहरू",
    gallery: "तस्बिर ग्यालरी",
    howItWorks: "यो कसरी बन्छ",
    contact: "सम्पर्क",
    startKeepsake: "सम्झना बनाउनुहोस्",
    openMenu: "मेनु खोल्नुहोस्",
    closeMenu: "मेनु बन्द गर्नुहोस्",
  },
  hero: {
    titleStart: "राम्रा पलहरू",
    titleHighlight: "सँधै साँचेर राख्नुहोस्।",
    subtitle:
      "बुटवल र भैरहवामा रेजिन फोटो फ्रेम र फूल संरक्षण। विवाहको माला, वरमाला वा फूलको गुच्छालाई सम्झनाका रूपमा साँच्नुहोस्।",
    primaryCta: "सम्झना बनाउनुहोस्",
    secondaryCta: "नमुनाहरू हेर्नुहोस्",
    stackAriaLabel: "विशेष सम्झनाका नमुनाहरू",
    previousPhoto: "अघिल्लो तस्बिर",
    nextPhoto: "अर्को तस्बिर",
    pauseSlideshow: "स्लाइडसो रोक्नुहोस्",
    playSlideshow: "स्लाइडसो चलाउनुहोस्",
    photos: [
      {
        src: "/images/f1.webp",
        alt: "बैजनी फूलहरूको छेउमा बुट्टेदार रेजिन फ्रेममा राखिएको पारिवारिक तस्बिर",
        caption: "पारिवारिक फोटो फ्रेम",
      },
      {
        src: "/images/f5.jpg",
        alt: "बैजनी फूलहरूको छेउमा बुट्टेदार रेजिन फ्रेममा राखिएको पारिवारिक तस्बिर",
        caption: "पारिवारिक फोटो फ्रेम",
      },
      {
        src: "/images/f4.webp",
        alt: "रातो, सेतो र बैजनी फूलहरू रेजिनमा सुरक्षित गरिएका गोलाकार सम्झनाका वस्तुहरू",
        caption: "सुकाएका फूलका सम्झनाहरू",
      },
      {
        src: "/images/f6.jpg",
        alt: "सफा रेजिनको गोलाकार बलभित्र सुरक्षित गुलाबी फूल",
        caption: "रेजिनभित्रको फूल",
      },
    ],
  },
  keepsakeCollection: {
    heading: "आफ्नो सम्झना छान्नुहोस्",
    subtitle:
      "विवाहको माला, वरमाला वा फूलको गुच्छालाई रेजिनमा सुरक्षित राख्नुहोस्, वा मनपर्ने तस्बिरलाई फ्रेम गर्नुहोस्।",
    preservedFlowersTitle: "सुरक्षित फूलहरू",
    preservedFlowersAlt:
      "रातो, सेतो र बैजनी फूलहरू रेजिनमा सुरक्षित गरिएका गोलाकार सम्झनाका वस्तुहरू",
    preservedFlowersLink: "फूलको सम्झना छान्नुहोस्",
    photoFramesTitle: "फोटो फ्रेमहरू",
    photoFramesAlt:
      "सजावटी फूल र सुनौलो स्ट्यान्डसहितको बुट्टेदार पारिवारिक फोटो फ्रेम",
    photoFramesLink: "फोटो फ्रेम छान्नुहोस्",
    details: [
      {
        src: "/images/f6.jpg",
        alt: "सफा रेजिनको गोलाकार बलभित्र राखिएका गुलाबी फूलका पत्रहरू",
        title: "हातमा राख्न मिल्ने फूल",
      },
      {
        src: "/images/f2.webp",
        alt: "धन्यवाद ट्यागको छेउमा बैजनी फूलहरू भएको सानो सम्झनाको वस्तु",
        title: "सानो धन्यवाद उपहार",
      },
      {
        src: "/images/f3.webp",
        alt: "नीलो छाल, सेतो फिँज र शंखहरूले सजिएको गोलाकार रेजिन कलाकृति",
        title: "समुद्री किनारको सानो झल्को",
      },
    ],
  },
  photoGallery: {
    heading: "तस्बिर ग्यालरी",
    viewAll: "सबै तस्बिर हेर्नुहोस्",
    backHome: "गृहपृष्ठको ग्यालरीमा फर्कनुहोस्",
    empty: "नयाँ तस्बिरहरू यहाँ देखिनेछन्।",
  },
  howItWorks: {
    heading: "सम्झनाबाट कलाकृतिसम्म",
    videoAriaLabel: "रेजिन फोटो सम्झना कसरी बनाइन्छ",
    videoDescription:
      "तस्बिरलाई पारदर्शी साँचामा राखिन्छ, सफा रेजिन खन्याइन्छ र तस्बिरवरिपरि चम्किलो कण छरिन्छ। एनिमेसनले सेट भएपछिको तयार रूप देखाउँछ।",
    stepsAriaLabel: "सम्झनाको अनुरोध गर्ने तरिका",
    steps: [
      {
        title: "आफ्नो रोजाइ छान्नुहोस्",
        description: "फोटो फ्रेम वा फूलको सम्झनामध्ये एक छान्नुहोस्।",
      },
      {
        title: "अनुरोध जाँच्नुहोस्",
        description: "आफ्ना छनोटहरू हेर्नुहोस् र इमेल ड्राफ्ट खोल्नुहोस्।",
      },
      {
        title: "मूल्यको लागि पठाउनुहोस्",
        description: "मूल्य, समय र डेलिभरीबारे बुझ्न इमेल पठाउनुहोस्।",
      },
    ],
  },
  features: {
    heading: "सम्झनाको मूल्य सोध्नुहोस्",
    ideas: [
      {
        title: "सँधै साँचेर राख्ने पारिवारिक तस्बिर",
        description:
          "मनपर्ने पारिवारिक तस्बिरलाई सजाएर राख्न मिल्ने सुन्दर फ्रेममा बदल्नुहोस्।",
        image: "/images/f5.jpg",
        alt: "सुकाएका फूल र गाढा क्रिस्टल किनारासहित सुनौलो स्ट्यान्डमा राखिएको बुट्टेदार सेतो रेजिन पारिवारिक फोटो फ्रेम",
        objectPosition: "center 62%",
        linkLabel: "तस्बिर फ्रेम गर्नुहोस्",
        href: "/order?type=frame",
      },
      {
        title: "तपाईंको विवाहको दिनका फूलहरू",
        description:
          "विवाहको फूलको गुच्छा, माला वा वरमालाका फूललाई रेजिनमा सम्झनाका रूपमा सुरक्षित राख्नुहोस्।",
        image: "/images/f4.webp",
        alt: "दम्पतीको नाम र मितिसहित गाढा रातो, क्रिम र गुलाबी विवाहका फूलहरू सुरक्षित गरिएका तीन गोलाकार रेजिन सम्झनाहरू",
        objectPosition: "center 52%",
        linkLabel: "फूल सुरक्षित राख्नुहोस्",
        href: "/order?type=flowers",
      },
      {
        title: "त्यो दिन सँगै भएका कसैका लागि उपहार",
        description:
          "दुवैले सम्झिरहने दिनको साझा तस्बिर वा फूलका पत्रबाट सुरु गर्नुहोस्।",
        image: "/images/f6.jpg",
        alt: "औँलाको बीचमा समातिएको सफा रेजिनको गोलाकार बलभित्र सुरक्षित गुलाबी र सेतो फूल",
        objectPosition: "center 46%",
        linkLabel: "सम्झनाका विकल्प हेर्नुहोस्",
        href: "/order",
      },
    ],
  },
  footer: {
    tagline: "रेजिन फोटो फ्रेम र फूल संरक्षण।",
    ariaLabel: "फुटर",
    keepsakes: "सम्झनाका वस्तुहरू",
    howItWorks: "यो कसरी बन्छ",
    emailLink: "Magic Memory Craft लाई इमेल गर्नुहोस्",
  },
  orderPage: {
    heading: "सम्झनाको मूल्य सोध्नुहोस्",
    subtitle:
      "रेजिन फोटो फ्रेम वा विवाहको गुच्छा, माला अथवा वरमालाको फूल संरक्षण छान्नुहोस्। बुटवल वा भैरहवामा मूल्य सोध्न आफ्ना विवरण थप्नुहोस्।",
  },
  orderFlow: {
    groupAriaLabel: "सम्झनाको प्रकार",
    frameTitle: "फोटो फ्रेम",
    flowersTitle: "फूल संरक्षण",
    designLabel: "डिजाइन छान्नुहोस्",
    designHint: "यी तस्बिरहरू डिजाइन छान्नका लागि नमुना हुन्।",
    designs: {
      frame: [
        {
          value: "Photo keepsake",
          label: "तस्बिरको सम्झना",
          image: "/images/f5.jpg",
        },
        {
          value: "Ocean resin",
          label: "समुद्री रेजिन",
          image: "/images/f3.webp",
        },
      ],
      flowers: [
        {
          value: "Round floral keepsake",
          label: "गोलो फूलको सम्झना",
          image: "/images/f4.webp",
        },
        { value: "Single bloom", label: "एउटा फूल", image: "/images/f6.jpg" },
      ],
    },
    whatsappLabel: "WhatsApp नम्बर",
    locationLabel: "सहर वा क्षेत्र",
    eventDateLabel: "कार्यक्रमको मिति",
    frameTextLabel: "फ्रेममा राख्ने लेखाइ",
    frameTextHint:
      "नाम, मिति वा छोटो सन्देश फ्रेममा देखाउन चाहेकै तरिकाले लेख्नुहोस्।",
    photoLabel: "फ्रेममा राख्ने तस्बिर",
    photoHint: "JPG, PNG वा WebP, बढीमा ५ MB।",
    photoError: "५ MB सम्मको JPG, PNG वा WebP तस्बिर छान्नुहोस्।",
    removePhoto: "तस्बिर हटाउनुहोस्",
  },
  wizard: {
    draftReadyTitle: "तपाईंको इमेल ड्राफ्ट तयार छ।",
    draftReadyBody: "मूल्य सोध्न ड्राफ्ट आफ्नो इमेल एपमा खोलेर पठाउनुहोस्।",
    downloadPhotoDraft: "तस्बिरसहितको ड्राफ्ट डाउनलोड गर्नुहोस्",
    photoDraftHelp:
      "तस्बिरसहित पठाउन डाउनलोड भएको फाइल आफ्नो इमेल एपमा खोल्नुहोस्। एपमा फाइल सम्पादन गर्न नमिले तलको इमेल ड्राफ्ट खोलेर तस्बिर आफैँ संलग्न गर्नुहोस्।",
    photoDraftError:
      "डाउनलोड सुरु भएन। इमेल ड्राफ्ट खोलेर तस्बिर संलग्न गर्नुहोस्।",
    openEmailDraft: "इमेल ड्राफ्ट खोल्नुहोस्",
    preparing: "तयार हुँदैछ…",
    prepareError: "इमेल ड्राफ्ट तयार गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।",
    notifications: "मूल्य अनुरोधका सूचनाहरू",
    prepareQuoteEmail: "मूल्य अनुरोध इमेल तयार पार्नुहोस्",
    emailNote:
      "आफ्नो इमेल एपबाट पठाएपछि यो अनुरोध Magic Memory Craft मा पुग्छ।",
  },
  frameForm: {
    serviceLabel: "फोटो फ्रेम",
    stepDesignTitle: "आफ्नो फ्रेम डिजाइन गर्नुहोस्",
    stepDesignDesc: "साइज र फिनिस छान्नुहोस्। हरेक विकल्प सुन्दर देखिन्छ।",
    frameSizeLegend: "फ्रेमको साइज",
    sizes: [
      { value: "5 × 7 in", label: "५ × ७ इन्च" },
      { value: "8 × 10 in", label: "८ × १० इन्च" },
      { value: "11 × 14 in", label: "११ × १४ इन्च" },
      { value: "16 × 20 in", label: "१६ × २० इन्च" },
    ],
    finishLegend: "काठको फिनिस",
    finishes: [
      {
        value: "Natural Oak",
        label: "नेचुरल ओक",
        description: "हल्का र न्यानो रङ",
      },
      {
        value: "Rich Walnut",
        label: "रिच वालनट",
        description: "गाढा, क्लासिक खैरो",
      },
      { value: "Ebony", label: "एबोनी", description: "गाढा र आधुनिक" },
      { value: "Whitewash", label: "ह्वाइटवास", description: "नरम, सफा लुक" },
    ],
    quantityLabel: "कति वटा?",
    notSureTip:
      "निश्चित हुनुहुन्न? पूर्वनिर्धारित छनोट नै राख्नुहोस् र इमेलमा विकल्पबारे सोध्नुहोस्।",
  },
  flowerForm: {
    serviceLabel: "फूल संरक्षण",
    stepFlowersTitle: "तपाईंको फूलहरू",
    stepFlowersDesc: "फूल र त्यससँग जोडिएको पलको बारेमा थोरै बताउनुहोस्।",
    occasionLegend: "फूल कुन अवसरको हो?",
    occasions: [
      {
        value: "Wedding bouquet",
        label: "विवाह",
        description: "दुलही वा विवाहको फूलको गुच्छा",
      },
      {
        value: "Anniversary / special occasion",
        label: "विशेष अवसर",
        description: "वार्षिकोत्सव, दीक्षान्त वा उत्सव…",
      },
      { value: "Other", label: "अन्य", description: "अन्य कुनै अवसर" },
    ],
    timingStrong: "समय महत्त्वपूर्ण छ।",
    timingDefault:
      " कार्यक्रम भएको ३–५ दिनभित्र हामीकहाँ आइपुगे फूल सबैभन्दा राम्रोसँग सुरक्षित हुन्छ, त्यसैले सकेसम्म पहिले नै समयबारे बुझ्नुहोस्।",
    timingFuture: "समय मिलाउन मूल्य अनुरोध गर्दा कार्यक्रमको मिति बताउनुहोस्।",
    timingRecent: "फूल पठाउनुअघि हेरचाह र प्याकिङ निर्देशन माग्नुहोस्।",
    timingOld:
      "करिब ५ दिनभन्दा पुराना फूल ओइलाउन थालेका हुन सक्छन्। तैपनि हामी सकेसम्म राम्रो बनाउने प्रयास गर्नेछौँ। अनुरोधमा फूलको अवस्था उल्लेख गर्नुहोस्।",
    arrivalLegend: "फूल हामीकहाँ कसरी आइपुग्छ?",
    arrivals: [
      {
        value: "Shipping",
        label: "कुरियर / हुलाकबाट",
        description: "तपाईंले फूल हामीलाई पठाउनुहुन्छ।",
      },
      {
        value: "Local pickup",
        label: "लोकल पिकअप",
        description: "हाम्रो पिकअप क्षेत्रमा भए हामी लिन आउँछौँ।",
      },
    ],
  },
  quoteAction: {
    chooseServiceError: "कृपया पहिले फोटो फ्रेम वा फूल संरक्षण छान्नुहोस्।",
    quantityRangeError: "कृपया १ देखि ५० बीचको संख्या छान्नुहोस्।",
    formError: "केही विवरण फेरि जाँच्नुहोस्।",
    serviceLabels: {
      frame: "फोटो फ्रेम",
      flowers: "फूल संरक्षण",
    },
    phoneError:
      "मान्य WhatsApp नम्बर लेख्नुहोस्। आवश्यक परे देशको कोड पनि राख्नुहोस्।",
    sharedRequired: {
      whatsapp: "WhatsApp नम्बर लेख्नुहोस्।",
      location: "सहर वा क्षेत्र लेख्नुहोस्।",
      design: "डिजाइन छान्नुहोस्।",
    },
    required: {
      frame: {
        frameSize: "फ्रेमको साइज छान्नुहोस्।",
        finish: "काठको फिनिस छान्नुहोस्।",
        quantity: "कति वटा फ्रेम चाहिन्छ?",
      },
      flowers: {
        occasion: "फूल कुन अवसरको हो बताउनुहोस्।",
        arrival: "फूल हामीकहाँ कसरी आइपुग्छ छान्नुहोस्।",
      },
    },
    sharedFields: {
      whatsapp: "WhatsApp नम्बर",
      location: "सहर वा क्षेत्र",
      design: "नमुना डिजाइन",
      eventDate: "कार्यक्रमको मिति",
      frameText: "फ्रेममा राख्ने लेखाइ",
    },
    fields: {
      frame: {
        frameSize: "फ्रेमको साइज",
        finish: "फिनिस",
        quantity: "संख्या",
      },
      flowers: {
        occasion: "अवसर",
        arrival: "पठाउने तरिका",
      },
    },
    subjectPrefix: "मूल्य अनुरोध",
    greeting: "नमस्ते Magic Memory Craft,",
    intro: (serviceLabel: string) =>
      `म यो सम्झनाको लागि मूल्य जान्न चाहन्छु: ${serviceLabel}।`,
    closing:
      "कृपया मूल्य, लाग्ने समय र मैले के पठाउनुपर्छ जानकारी दिनुहोला। धन्यवाद!",
  },
};

export const translations: Record<Locale, Translations> = { en, ne };

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "ne";
}
