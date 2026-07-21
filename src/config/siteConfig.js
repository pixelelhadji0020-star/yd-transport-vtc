/**
 * ════════════════════════════════════════════════════════════
 *  SITE CONFIG — Y-D Transport VTC
 * ════════════════════════════════════════════════════════════
 */

const siteConfig = {

  /* ──────────────────────────────────────────
     1. BRANDING
  ────────────────────────────────────────── */
  branding: {
    brandName:    "Y-D",
    brandSuffix:  "Transport VTC",
    slogan:       "Service de transport privé à Dakar.",
    sloganAccent: "Discrétion. Élégance. Ponctualité.",

    siteTitle:       "Y-D Transport VTC — Service Privé à Dakar",
    siteDescription: "Chauffeur privé haut de gamme à Dakar. Trajets urbains, hors Dakar et navettes AIBD. Réservation instantanée par WhatsApp.",

    logoPath:   "/icons/logo-yd.png",
    favicon192: "/icons/icon-192.png",
    favicon512: "/icons/icon-512.png",

    colors: {
      /* ── Argent/Chrome — couleur dominante du logo ── */
      primary: {
        50:  "#f9fafb",
        100: "#f3f4f6",
        200: "#e5e7eb",
        300: "#d1d5db",
        400: "#9ca3af",
        500: "#6b7280",  // argent neutre
        600: "#4b5563",
        700: "#374151",
        800: "#1f2937",
        900: "#111827",
        950: "#030712",
      },
      /* ── Blanc nacré/Argent clair — reflets et étoiles du logo ── */
      secondary: {
        50:  "#ffffff",  // blanc pur
        100: "#f8fafc",
        200: "#f1f5f9",
        300: "#e2e8f0",
        400: "#cbd5e1",
        500: "#94a3b8",  // argent clair
        600: "#64748b",
        700: "#475569",
        800: "#334155",
        900: "#1e293b",
        950: "#0f172a",
      },
      /* ── Anthracite profond — fond du logo, thème dark ── */
      surface: {
        50:  "#f8f9fa",
        100: "#f1f3f5",
        200: "#e9ecef",
        300: "#dee2e6",
        400: "#ced4da",
        500: "#adb5bd",
        600: "#6c757d",
        700: "#495057",
        800: "#343a40",
        900: "#212529",
        950: "#0d0f10",  // anthracite quasi-noir du logo
      },
    },

    theme: "dark",
  },

  /* ──────────────────────────────────────────
     PWA
  ────────────────────────────────────────── */
  pwa: {
    shortName:       "Y-D VTC",
    themeColor:      "#0d0f10",   // anthracite du logo
    backgroundColor: "#0d0f10",
    startUrl:        "/",
    display:         "standalone",
    orientation:     "portrait",
    lang:            "fr",
    categories:      ["travel", "lifestyle"],
    shortcut: {
      name:      "Réserver maintenant",
      shortName: "Réserver",
      url:       "/#reservation",
    },
  },

  /* ──────────────────────────────────────────
     2. COORDONNÉES
  ────────────────────────────────────────── */
  contact: {
    phoneDisplay: "+221 77 821 74 87",
    phoneE164:    "221778217487",

    email:   "",
    address: "Dakar, Sénégal",

    whatsapp: {
      number: "221778217487",

      messageTemplate: [
        "🚘 *Demande de Réservation — {{brandFull}}*",
        "",
        "👤 *Nom :* {{nom}}",
        "📱 *Téléphone :* {{telephone}}",
        "🗂️ *Type de trajet :* {{service}}",
        "📅 *Date :* {{date}}",
        "⏰ *Heure souhaitée :* {{heure}}",
        "📍 *Départ :* {{depart}}",
        "🏁 *Arrivée :* {{arrivee}}",
        "{{notesLine}}",
        "",
        "Bonjour {{brandFull}}, je souhaite réserver ce trajet selon les informations ci-dessus. Merci de confirmer la disponibilité et le tarif.",
      ].join("\n"),
    },
  },

  /* ──────────────────────────────────────────
     3. CONTENUS
  ────────────────────────────────────────── */
  content: {
    services: [
      {
        id:          "dakar",
        label:       "Trajets à Dakar",
        tagline:     "Prestige urbain, ponctualité absolue",
        description: "Déplacements d'affaires, rendez-vous VIP, shopping haut de gamme, sorties nocturnes. Votre chauffeur privé au cœur de la capitale.",
        features: [
          "Prise en charge domicile/hôtel",
          "Attente sur place incluse",
          "Discrétion garantie",
        ],
        icon:      "City",
        accent:    "primary",
        priceFrom: null,
      },
      {
        id:          "hors-dakar",
        label:       "Trajets Hors Dakar",
        tagline:     "Sénégal sur-mesure, confort premium",
        description: "Excursions vers Saly, Saint-Louis, Ziguinchor, Touba et toutes destinations. Voyages longue distance dans un confort d'exception.",
        features: [
          "Itinéraires personnalisés",
          "Pauses sur demande",
          "Véhicule climatisé 24/7",
        ],
        icon:      "Route",
        accent:    "secondary",
        priceFrom: null,
      },
      {
        id:          "aibd",
        label:       "Navettes AIBD",
        tagline:     "Aéroport sans stress, accueil personnalisé",
        description: "Transferts sécurisés vers l'Aéroport International Blaise Diagne. Accueil panneau nominatif, assistance bagages, ponctualité garantie.",
        features: [
          "Suivi vol en temps réel",
          "Accueil personnalisé",
          "Transfert retour assuré",
        ],
        icon:      "Plane",
        accent:    "primary",
        priceFrom: null,
      },
    ],

    coverageZones: [
      "Plateau", "Almadies", "Ngor", "Mermoz", "Sacré-Cœur",
      "Point E", "Yoff", "AIBD", "Rufisque", "Saly",
    ],

    trustBadges: [
      { label: "Service 5★", icon: "Star"   },
      { label: "Sécurisé",   icon: "Shield" },
      { label: "24h/7j",     icon: "Clock"  },
    ],

    currency: "FCFA",
  },
};

export default siteConfig;
