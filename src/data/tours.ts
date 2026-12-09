export interface Seller {
  name: string;
  url: string;
  label: string;
}

export interface Tour {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  maker: string;
  app: string;
  description: string;
  take: { good: string; less: string };
  price: { label: string; amount?: string; currency?: string };
  /** null = not stated by the seller */
  duration: string | null;
  distance: string | null;
  stops: string | null;
  languages: string[];
  /** Overrides the joined language list, e.g. "30+ languages" */
  languagesLabel?: string;
  offline: boolean;
  short: boolean;
  multi: boolean;
  practical: string[];
  faq: { q: string; a: string }[];
  /** First seller is the main one */
  sellers: Seller[];
  similar: string[];
}

export const tours: Tour[] = [
  {
    slug: "uniquely-utrecht",
    title: "Uniquely Utrecht: A Guide to its Charming City Centre",
    shortTitle: "Uniquely Utrecht",
    tagline: "Starts behind the Dom",
    maker: "Jeff Jansen",
    app: "VoiceMap",
    description: "Uniquely Utrecht: A Guide to its Charming City Centre: self-guided audio tour in Utrecht by Jeff Jansen (VoiceMap app). 60–90 min · 2.3 km · $11.99.…",
    take: {
      good: "a classic first look at the centre, with medieval canals, church towers and the city library.",
      less: "you need another language than English."
    },
    price: {label: "$11.99", amount: "11.99", currency: "USD"},
    duration: "60–90 min",
    distance: "2.3 km",
    stops: "51",
    languages: ["English"],
    offline: true,
    short: true,
    multi: false,
    practical: [
      "Starts at Achter de Dom 1, behind the Dom; ends at Oudegracht aan de Werf 275.",
      "Plays by GPS and works offline in the VoiceMap app.",
      "You can also listen at home, like an audiobook."
    ],
    faq: [
      {q: "How long does Uniquely Utrecht take?", a: "About 60–90 min, at your own pace, over 2.3 km."},
      {
        q: "Where does Uniquely Utrecht start?",
        a: "It starts at Achter de Dom 1, behind the Dom and ends at Oudegracht aan de Werf 275."
      },
      {
        q: "Which app do I need?",
        a: "The tour runs in the VoiceMap app. Download it and the tour before you go."
      },
      {q: "Do I need mobile data during the tour?", a: "No. Once downloaded, the tour works offline."}
    ],
    sellers: [
      {
        name: "VoiceMap",
        url: "https://www.voicemap.me/tour/utrecht/uniquely-utrecht-a-guide-to-its-charming-city-centre",
        label: "$11.99"
      },
      {
        name: "Booking.com",
        url: "https://www.booking.com/attractions/nl/prx0l2wnzs9x-a-self-guided-audio-tour-of-utrechts-charming-city-centre.html",
        label: "See price"
      }
    ],
    similar: ["castles-canals-and-good-folk", "cozy-cafes-and-canal-views"]
  },
  {
    slug: "castles-canals-and-good-folk",
    title: "Castles, Canals and Good Folk",
    shortTitle: "Castles, Canals and Good Folk",
    tagline: "Knights, emperors and beguines",
    maker: "Annette Welkamp",
    app: "VoiceMap",
    description: "Castles, Canals and Good Folk: self-guided audio tour in Utrecht by Annette Welkamp (VoiceMap app). ≈ 75 min · 2 km · $9.99. Facts, start point and where…",
    take: {
      good: "a compact, story-led walk through medieval Utrecht.",
      less: "you need another language than English."
    },
    price: {label: "$9.99", amount: "9.99", currency: "USD"},
    duration: "≈ 75 min",
    distance: "2 km",
    stops: "40",
    languages: ["English"],
    offline: true,
    short: true,
    multi: false,
    practical: [
      "Starts at Vredenburg square, at the Hoog Catharijne exit; ends at Janskerkhof.",
      "Plays by GPS and works offline in the VoiceMap app.",
      "Start, pause and restart whenever you like."
    ],
    faq: [
      {
        q: "How long does Castles, Canals and Good Folk take?",
        a: "About 75 min, at your own pace, over 2 km."
      },
      {
        q: "Where does Castles, Canals and Good Folk start?",
        a: "It starts at Vredenburg square, at the Hoog Catharijne exit and ends at Janskerkhof."
      },
      {
        q: "Which app do I need?",
        a: "The tour runs in the VoiceMap app. Download it and the tour before you go."
      },
      {q: "Do I need mobile data during the tour?", a: "No. Once downloaded, the tour works offline."}
    ],
    sellers: [
      {
        name: "VoiceMap",
        url: "https://voicemap.me/tour/utrecht/castles-canals-and-good-folk",
        label: "$9.99"
      },
      {
        name: "Booking.com",
        url: "https://www.booking.com/attractions/nl/pr45bve5owc1-self-guided-city-tour-with-canals-and-castles.html",
        label: "See price"
      }
    ],
    similar: ["uniquely-utrecht", "cozy-cafes-and-canal-views"]
  },
  {
    slug: "cozy-cafes-and-canal-views",
    title: "Cozy Cafés and Canal Views: Utrecht's Neighborhood Guide",
    shortTitle: "Cozy Cafés and Canal Views",
    tagline: "Wijk C, cafés and canals at sunset",
    maker: "Laura Kentrop",
    app: "VoiceMap",
    description: "Cozy Cafés and Canal Views: Utrecht's Neighborhood Guide: self-guided audio tour in Utrecht by Laura Kentrop (VoiceMap app). 45–75 min · 3 km · $9.99.…",
    take: {
      good: "a relaxed evening walk with a local's view on Wijk C and its cafés.",
      less: "your main interest is the big medieval highlights."
    },
    price: {label: "$9.99", amount: "9.99", currency: "USD"},
    duration: "45–75 min",
    distance: "3 km",
    stops: "46",
    languages: ["English"],
    offline: true,
    short: true,
    multi: false,
    practical: [
      "Starts at TivoliVredenburg; ends at Domplein, near the Dom Tower.",
      "Plays by GPS and works offline in the VoiceMap app.",
      "Ends near the Dom, close to cafés for a drink."
    ],
    faq: [
      {
        q: "How long does Cozy Cafés and Canal Views take?",
        a: "About 45–75 min, at your own pace, over 3 km."
      },
      {
        q: "Where does Cozy Cafés and Canal Views start?",
        a: "It starts at TivoliVredenburg and ends at Domplein, near the Dom Tower."
      },
      {
        q: "Which app do I need?",
        a: "The tour runs in the VoiceMap app. Download it and the tour before you go."
      },
      {q: "Do I need mobile data during the tour?", a: "No. Once downloaded, the tour works offline."}
    ],
    sellers: [
      {
        name: "VoiceMap",
        url: "https://voicemap.me/tour/utrecht/cozy-cafes-and-canal-views-utrecht-s-neighborhood-guide",
        label: "$9.99"
      }
    ],
    similar: ["uniquely-utrecht", "castles-canals-and-good-folk"]
  },
  {
    slug: "utrecht-in-one-day",
    title: "Utrecht in One Day – City Walk with Audio Guide in 7 Languages",
    shortTitle: "Utrecht in One Day",
    tagline: "Longest route, 43 stops",
    maker: "City App Tour",
    app: "CityAppTour",
    description: "Utrecht in One Day – City Walk with Audio Guide in 7 Languages: self-guided audio tour in Utrecht by City App Tour (CityAppTour app). 2–3 hours · 6.1 km…",
    take: {
      good: "the widest overview of the city, in one of seven languages.",
      less: "you only have an hour."
    },
    price: {label: "€7.99", amount: "7.99", currency: "EUR"},
    duration: "2–3 hours",
    distance: "6.1 km",
    stops: "43",
    languages: ["English", "Dutch", "German", "French", "Spanish", "Italian", "Portuguese"],
    offline: true,
    short: false,
    multi: true,
    practical: [
      "Starts at Dom Tower or Neude (depends on where you book).",
      "Sold under different names on several sites; it is the same tour.",
      "Access runs until the end of the day after you activate it."
    ],
    faq: [
      {q: "How long does Utrecht in One Day take?", a: "About 2–3 hours, at your own pace, over 6.1 km."},
      {
        q: "Where does Utrecht in One Day start?",
        a: "It starts at Dom Tower or Neude (depends on where you book)."
      },
      {
        q: "Which app do I need?",
        a: "The tour runs in the CityAppTour app. Download it and the tour before you go."
      },
      {q: "Do I need mobile data during the tour?", a: "No. Once downloaded, the tour works offline."}
    ],
    sellers: [
      {
        name: "Expedia",
        url: "https://www.expedia.ie/things-to-do/a.a49290508.activity-details",
        label: "€7.99"
      },
      {
        name: "Booking.com",
        url: "https://www.booking.com/attractions/nl/prdybpynsuni-utrecht-in-one-day-walking-tour-with-audio-guide-app.en-gb.html",
        label: "See price"
      },
      {
        name: "Musement",
        url: "https://www.musement.com/us/utrecht/utrecht-audio-walking-tour-through-the-historic-centre-524046/",
        label: "See price"
      }
    ],
    similar: ["uniquely-utrecht", "castles-canals-and-good-folk"]
  },
  {
    slug: "cathedrals-courtyards-and-legends",
    title: "Cathedrals, Courtyards & Legends Unveiled",
    shortTitle: "Cathedrals, Courtyards & Legends",
    tagline: "Most languages, lowest price",
    maker: "AllTours",
    app: "AllTours",
    description: "Cathedrals, Courtyards & Legends Unveiled: self-guided audio tour in Utrecht by AllTours (AllTours app). ≈ 2 h 15 · 4.5 km · €5.99. Facts, start point…",
    take: {
      good: "a low price and a choice of more than 30 languages.",
      less: "you prefer many short stops: this one has 15 longer ones."
    },
    price: {label: "€5.99", amount: "5.99", currency: "EUR"},
    duration: "≈ 2 h 15",
    distance: "4.5 km",
    stops: "15",
    languages: [],
    languagesLabel: "30+ languages",
    offline: false,
    short: false,
    multi: true,
    practical: ["Starts at Vredenburg square.", "About 75 minutes of audio across the walk."],
    faq: [
      {
        q: "How long does Cathedrals, Courtyards & Legends take?",
        a: "About 2 h 15, at your own pace, over 4.5 km."
      },
      {q: "Where does Cathedrals, Courtyards & Legends start?", a: "It starts at Vredenburg square."},
      {
        q: "Which app do I need?",
        a: "The tour runs in the AllTours app. Download it and the tour before you go."
      }
    ],
    sellers: [
      {
        name: "Eventbrite",
        url: "https://www.eventbrite.co.uk/e/utrecht-audio-tour-cathedrals-courtyards-legends-unveiled-tickets-1653146639099",
        label: "€5.99"
      }
    ],
    similar: ["uniquely-utrecht", "castles-canals-and-good-folk"]
  },
  {
    slug: "cultural-and-historical-city-walk",
    title: "Cultural and Historical City Walk",
    shortTitle: "Cultural and Historical City Walk",
    tagline: "22 stops through the medieval old town",
    maker: "PocketGuide",
    app: "PocketGuide",
    description: "Cultural and Historical City Walk: self-guided audio tour in Utrecht by PocketGuide (PocketGuide app). €12.99. Facts, start point and where to buy.",
    take: {
      good: "a history-focused walk, also available in Dutch.",
      less: "you are travelling with children under 12; the seller says it is not suited to them."
    },
    price: {label: "€12.99", amount: "12.99", currency: "EUR"},
    duration: null,
    distance: null,
    stops: "22",
    languages: ["English", "Dutch"],
    offline: false,
    short: false,
    multi: true,
    practical: ["Starts at Kruisstraat, near Neude."],
    faq: [
      {
        q: "Where does Cultural and Historical City Walk start?",
        a: "It starts at Kruisstraat, near Neude."
      },
      {
        q: "Which app do I need?",
        a: "The tour runs in the PocketGuide app. Download it and the tour before you go."
      }
    ],
    sellers: [
      {
        name: "Expedia",
        url: "https://www.expedia.ie/things-to-do/a.a48244459.activity-details",
        label: "€12.99"
      }
    ],
    similar: ["uniquely-utrecht", "castles-canals-and-good-folk"]
  },
  {
    slug: "daremapp-self-guided-walking-tour",
    title: "Utrecht Self-Guided Walking Tour on Mobile App",
    shortTitle: "Self-Guided Walking Tour (DareMapp)",
    tagline: "Includes food tips",
    maker: "DareMapp",
    app: "DareMapp",
    description: "Utrecht Self-Guided Walking Tour on Mobile App: self-guided audio tour in Utrecht by DareMapp (DareMapp app). ≈ 3 hours · See seller. Facts, start point…",
    take: {
      good: "the top sights plus food recommendations, and access that never expires.",
      less: "you want a short walk."
    },
    price: {label: "See seller"},
    duration: "≈ 3 hours",
    distance: null,
    stops: "18",
    languages: ["English", "German", "French", "Spanish", "Italian", "Portuguese"],
    offline: false,
    short: false,
    multi: true,
    practical: ["Stroller accessible, according to the seller."],
    faq: [
      {
        q: "How long does Self-Guided Walking Tour (DareMapp) take?",
        a: "About 3 hours, at your own pace."
      },
      {
        q: "Which app do I need?",
        a: "The tour runs in the DareMapp app. Download it and the tour before you go."
      }
    ],
    sellers: [
      {
        name: "Headout",
        url: "https://www.headout.com/walking-tours/utrecht-self-guided-walking-tour-on-mobile-app-e-53764/",
        label: "See price"
      }
    ],
    similar: ["uniquely-utrecht", "castles-canals-and-good-folk"]
  },
  {
    slug: "smartguide-utrecht-highlights",
    title: "Utrecht Highlights Self-Guided City Walk",
    shortTitle: "Utrecht Highlights (SmartGuide)",
    tagline: "Starts at the station",
    maker: "SmartGuide",
    app: "SmartGuide",
    description: "Utrecht Highlights Self-Guided City Walk: self-guided audio tour in Utrecht by SmartGuide (SmartGuide app). ≈ 1 hour · $12. Facts, start point and where…",
    take: {
      good: "starting straight from the train, with audio that plays by itself as you walk.",
      less: "you want a detailed, long story."
    },
    price: {label: "$12", amount: "12", currency: "USD"},
    duration: "≈ 1 hour",
    distance: null,
    stops: null,
    languages: ["English"],
    offline: true,
    short: true,
    multi: false,
    practical: [
      "Starts at Utrecht Centraal.",
      "Your ticket unlocks all premium SmartGuide tours in Utrecht for a month."
    ],
    faq: [
      {q: "How long does Utrecht Highlights (SmartGuide) take?", a: "About 1 hour, at your own pace."},
      {q: "Where does Utrecht Highlights (SmartGuide) start?", a: "It starts at Utrecht Centraal."},
      {
        q: "Which app do I need?",
        a: "The tour runs in the SmartGuide app. Download it and the tour before you go."
      },
      {q: "Do I need mobile data during the tour?", a: "No. Once downloaded, the tour works offline."}
    ],
    sellers: [
      {
        name: "Musement",
        url: "https://www.musement.com/us/utrecht/hoogtepunten-van-utrecht-stadswandeling-op-eigen-gelegenheid-met-audiogids-517367/",
        label: "$12"
      }
    ],
    similar: ["uniquely-utrecht", "castles-canals-and-good-folk"]
  },
  {
    slug: "discover-utrechts-highlights-gps-tour",
    title: "Discover Utrecht's Highlights: Your Self-Guided GPS Tour",
    shortTitle: "Discover Utrecht's Highlights",
    tagline: "GPS-guided highlights",
    maker: "Niki Your TravelBuddy",
    app: "TravelBuddy",
    description: "Discover Utrecht's Highlights: Your Self-Guided GPS Tour: self-guided audio tour in Utrecht by Niki Your TravelBuddy (TravelBuddy app). ≈ 3 hours · $8.…",
    take: {good: "a long, unhurried highlights walk at a low price.", less: "you are short on time."},
    price: {label: "$8", amount: "8", currency: "USD"},
    duration: "≈ 3 hours",
    distance: null,
    stops: null,
    languages: ["English"],
    offline: false,
    short: false,
    multi: false,
    practical: ["Starts at Vredenburg 133."],
    faq: [
      {q: "How long does Discover Utrecht's Highlights take?", a: "About 3 hours, at your own pace."},
      {q: "Where does Discover Utrecht's Highlights start?", a: "It starts at Vredenburg 133."},
      {
        q: "Which app do I need?",
        a: "The tour runs in the TravelBuddy app. Download it and the tour before you go."
      }
    ],
    sellers: [
      {
        name: "Travelocity",
        url: "https://www.travelocity.com/es/things-to-do/null.a48446826.detalles-actividades",
        label: "$8"
      }
    ],
    similar: ["uniquely-utrecht", "castles-canals-and-good-folk"]
  },
  {
    slug: "izi-discover-utrecht",
    title: "Discover Utrecht",
    shortTitle: "Discover Utrecht (free)",
    tagline: "Short stories, museum highlights",
    maker: "izi.travel community",
    app: "izi.travel",
    description: "Discover Utrecht: self-guided audio tour in Utrecht by izi.travel community (izi.travel app). Free. Facts, start point and where to buy.",
    take: {
      good: "a free introduction with short stories about the Dom, the markets and the main museums.",
      less: "you want a polished, narrated route with turn-by-turn guidance."
    },
    price: {label: "Free", amount: "0", currency: "EUR"},
    duration: null,
    distance: null,
    stops: "12",
    languages: ["English", "German"],
    offline: false,
    short: false,
    multi: true,
    practical: ["The izi.travel app itself is free."],
    faq: [
      {
        q: "Which app do I need?",
        a: "The tour runs in the izi.travel app. Download it and the tour before you go."
      }
    ],
    sellers: [
      {
        name: "izi.travel",
        url: "https://www.izi.travel/de/browse/09096973-4b1b-479e-8c4b-b42541cd0641/en",
        label: "Free"
      }
    ],
    similar: ["izi-unique-utrecht", "uniquely-utrecht"]
  },
  {
    slug: "izi-unique-utrecht",
    title: "Unique Utrecht!",
    shortTitle: "Unique Utrecht! (free)",
    tagline: "Free, from the station",
    maker: "izi.travel community",
    app: "izi.travel",
    description: "Unique Utrecht!: self-guided audio tour in Utrecht by izi.travel community (izi.travel app). Free. Facts, start point and where to buy.",
    take: {
      good: "a free walk from the station past the Dom, the canals and the museums.",
      less: "you want a polished, narrated route with turn-by-turn guidance."
    },
    price: {label: "Free", amount: "0", currency: "EUR"},
    duration: null,
    distance: null,
    stops: null,
    languages: ["English"],
    offline: false,
    short: false,
    multi: false,
    practical: ["Starts at Utrecht Centraal.", "The izi.travel app itself is free."],
    faq: [
      {q: "Where does Unique Utrecht! (free) start?", a: "It starts at Utrecht Centraal."},
      {
        q: "Which app do I need?",
        a: "The tour runs in the izi.travel app. Download it and the tour before you go."
      }
    ],
    sellers: [
      {name: "izi.travel", url: "https://www.izi.travel/de/f824-unique-utrecht/en", label: "Free"}
    ],
    similar: ["izi-discover-utrecht", "uniquely-utrecht"]
  }
];
