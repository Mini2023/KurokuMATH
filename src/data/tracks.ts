import type {
  OnboardingLevelChoice,
  RoadmapChapterMeta,
  TrackConfig,
  TrackId,
  TrackLevelId,
  TrackLevelMeta,
} from "@/types/learning";

export const TRACK_ORDER: TrackId[] = [
  "grundlagen",
  "analysis",
  "lineare-algebra",
  "stochastik",
  "angewandte-quanten",
];

export const TRACK_LEVEL_LABELS: Record<TrackLevelId, string> = {
  fortgeschritten: "Fortgeschritten",
  vertiefung: "Vertiefung",
  advanced: "Advanced",
};

const STANDARD_THREE_LEVELS: TrackLevelMeta[] = [
  {
    id: "fortgeschritten",
    label: "Fortgeschritten",
    description: "Solides Fundament auf Oberstufen- und Klausur-Niveau",
  },
  {
    id: "vertiefung",
    label: "Vertiefung",
    description: "Erweiterte Methoden, Brücken zur Hochschul-Mathematik",
  },
  {
    id: "advanced",
    label: "Advanced",
    description: "Anspruchsvolle Theorie, Beweise und moderne Werkzeuge",
  },
];

const QUANTUM_TWO_LEVELS: TrackLevelMeta[] = [
  {
    id: "vertiefung",
    label: "Vertiefung",
    description: "Komplexe Zahlen, Fourier-Analyse und physikalische Anwendungen",
  },
  {
    id: "advanced",
    label: "Advanced",
    description: "Hilberträume, Bra-Ket-Notation, Qubits und unitäre Operatoren",
  },
];

export const TRACKS: Record<TrackId, TrackConfig> = {
  grundlagen: {
    id: "grundlagen",
    name: "Grundlagen",
    shortName: "Grundlagen",
    tagline: "Reine Basis-Wiederholung · Ohne Level-Auswahl",
    description:
      "Brüche, Potenzen, Wurzeln, sicheres Umstellen von Termen und Funktionen-Basics – kompakt aufgefrischt.",
    keywords: "Brüche · Potenzen · Terme · Basics",
    levels: [],
    defaultLevel: null,
    specialtyTutorId: "akane",
    accentHex: "#C28432",
    accentLightHex: "#D6A058",
    accentSoftBg: "bg-[#FAF4EA]",
    accentBorder: "border-[#EAD9BF]",
    accentText: "text-[#A06B22]",
  },
  analysis: {
    id: "analysis",
    name: "Analysis",
    shortName: "Analysis",
    tagline: "Differenzial-, Integralrechnung & Funktionen",
    description:
      "Von Ableitungen, e- & ln-Funktionen und Integralrechnung bis zu partieller Integration und Differentialgleichungen.",
    keywords: "Ableitungen · e & ln · Integrale · DGL",
    levels: STANDARD_THREE_LEVELS,
    defaultLevel: "fortgeschritten",
    specialtyTutorId: "sora",
    accentHex: "#4A6B82",
    accentLightHex: "#6E8EA3",
    accentSoftBg: "bg-[#F3F6F8]",
    accentBorder: "border-[#D8E1E7]",
    accentText: "text-[#4A6B82]",
  },
  "lineare-algebra": {
    id: "lineare-algebra",
    name: "Lineare Algebra & Geometrie",
    shortName: "Lineare Algebra",
    tagline: "Vektoren, Matrizen & lineare Abbildungen",
    description:
      "Geraden, Ebenen, Skalar- und Kreuzprodukt, Gauß-Verfahren, Determinanten und Eigenwerte präzise durchdringen.",
    keywords: "Vektoren · Ebenen · Matrizen · Eigenwerte",
    levels: STANDARD_THREE_LEVELS,
    defaultLevel: "fortgeschritten",
    specialtyTutorId: "kuroha",
    accentHex: "#635A8A",
    accentLightHex: "#857CA9",
    accentSoftBg: "bg-[#F4F3F8]",
    accentBorder: "border-[#DFDCEB]",
    accentText: "text-[#635A8A]",
  },
  stochastik: {
    id: "stochastik",
    name: "Stochastik",
    shortName: "Stochastik",
    tagline: "Wahrscheinlichkeit, Verteilungen & Inferenz",
    description:
      "Binomial- und Normalverteilung, Hypothesentests, Satz von Bayes sowie Markov-Ketten klar und anschaulich.",
    keywords: "Binomial · Bayes · Normalverteilung · Markov",
    levels: STANDARD_THREE_LEVELS,
    defaultLevel: "fortgeschritten",
    specialtyTutorId: "midori",
    accentHex: "#4F7A65",
    accentLightHex: "#749C88",
    accentSoftBg: "bg-[#EDF3F0]",
    accentBorder: "border-[#D1E0D8]",
    accentText: "text-[#4F7A65]",
  },
  "angewandte-quanten": {
    id: "angewandte-quanten",
    name: "Angewandte & Quanten-Mathe",
    shortName: "Quanten-Mathe",
    tagline: "Komplexe Analysis, Spektren & Quantenräume",
    description:
      "Komplexe Zahlen, Amplituden, Fourier-Spektren, Hilberträume und lineare Operatoren in der Quantenmechanik.",
    keywords: "Komplexe Zahlen · Amplituden · Hilberträume · Qubits",
    levels: QUANTUM_TWO_LEVELS,
    defaultLevel: "vertiefung",
    specialtyTutorId: "haruka",
    accentHex: "#C96442",
    accentLightHex: "#DB8364",
    accentSoftBg: "bg-[#F7ECE7]",
    accentBorder: "border-[#E9CEC3]",
    accentText: "text-[#C96442]",
  },
};

export const ROADMAP_CHAPTERS: Record<TrackId, RoadmapChapterMeta[]> = {
  grundlagen: [
    {
      id: "grundlagen-brueche-potenzen",
      trackId: "grundlagen",
      levelId: null,
      order: 1,
      topicArea: "Grundlagen",
      title: "Brüche, Potenzen & Wurzeln",
      subtitle:
        "Kürzen, Erweitern, Potenzgesetze mit negativen & rationalen Exponenten sowie sicheres Wurzelrechnen.",
      durationMinutes: 12,
      xpReward: 100,
      affectionMaxReward: 50,
      playable: false,
    },
    {
      id: "grundlagen-terme-gleichungen",
      trackId: "grundlagen",
      levelId: null,
      order: 2,
      topicArea: "Grundlagen",
      title: "Terme & Gleichungen umstellen",
      subtitle:
        "Ausklammern, binomische Formeln, Äquivalenzumformungen, pq-/Mitternachtsformel und Satz vom Nullprodukt.",
      durationMinutes: 14,
      xpReward: 110,
      affectionMaxReward: 50,
      playable: false,
    },
    {
      id: "grundlagen-funktionen-basics",
      trackId: "grundlagen",
      levelId: null,
      order: 3,
      topicArea: "Grundlagen",
      title: "Funktionen-Basics",
      subtitle:
        "Geraden, Parabeln, Definitions- & Wertemenge, Nullstellen, Schnittpunkte und sicheres Graphenlesen.",
      durationMinutes: 14,
      xpReward: 110,
      affectionMaxReward: 50,
      playable: false,
    },
  ],
  analysis: [
    // Fortgeschritten (alle 4 bestehenden Kapitel – komplett spielbar!)
    {
      id: "mathe-analysis-diff",
      trackId: "analysis",
      levelId: "fortgeschritten",
      order: 1,
      topicArea: "Analysis",
      title: "Grundlagen der Differenzialrechnung",
      subtitle:
        "Ableitungsregeln, Produkt- & Kettenregel, Monotonie, Extrem- & Wendepunkte, Tangente/Normale & Extremwertprobleme.",
      durationMinutes: 15,
      xpReward: 130,
      affectionMaxReward: 60,
      playable: true,
    },
    {
      id: "mathe-analysis-expln",
      trackId: "analysis",
      levelId: "fortgeschritten",
      order: 2,
      topicArea: "Analysis",
      title: "Exponential- & Logarithmusfunktionen",
      subtitle:
        "Eulersche Zahl e, Ableitung von e^(g(x)), Exponentialgleichungen mit ln, Parameter & Ableitung von ln(x).",
      durationMinutes: 15,
      xpReward: 130,
      affectionMaxReward: 60,
      playable: true,
    },
    {
      id: "mathe-analysis-integral",
      trackId: "analysis",
      levelId: "fortgeschritten",
      order: 3,
      topicArea: "Analysis",
      title: "Integralrechnung",
      subtitle:
        "4 Lektionen (Stammfunktionen, HDI, Flächen & Rotationskörper) + gemischter Abschlusstest.",
      durationMinutes: 35,
      xpReward: 480,
      affectionMaxReward: 160,
      playable: true,
    },
    {
      id: "mathe-analysis-graphen",
      trackId: "analysis",
      levelId: "fortgeschritten",
      order: 4,
      topicArea: "Analysis",
      title: "Funktionen und ihre Graphen",
      subtitle:
        "Transformationen, Linearfaktoren & mehrfache Nullstellen, Trigonometrie, Asymptoten und Funktionenscharen.",
      durationMinutes: 16,
      xpReward: 130,
      affectionMaxReward: 60,
      playable: true,
    },
    // Vertiefung (2 Platzhalter)
    {
      id: "analysis-vertiefung-integrationstechniken",
      trackId: "analysis",
      levelId: "vertiefung",
      order: 1,
      topicArea: "Analysis",
      title: "Partielle Integration & Substitution",
      subtitle:
        "Produktintegration, lineare und nichtlineare Substitution sowie Partialbruchzerlegung an der Tafel.",
      durationMinutes: 20,
      xpReward: 180,
      affectionMaxReward: 70,
      playable: false,
    },
    {
      id: "analysis-vertiefung-taylor-grenzwerte",
      trackId: "analysis",
      levelId: "vertiefung",
      order: 2,
      topicArea: "Analysis",
      title: "Grenzwerte, Regel von L’Hospital & Taylorreihen",
      subtitle:
        "Unbestimmte Ausdrücke 0/0 und ∞/∞, lokale Polynom-Approximation und Konvergenzradien.",
      durationMinutes: 20,
      xpReward: 180,
      affectionMaxReward: 70,
      playable: false,
    },
    // Advanced (2 Platzhalter)
    {
      id: "analysis-advanced-dgl",
      trackId: "analysis",
      levelId: "advanced",
      order: 1,
      topicArea: "Analysis",
      title: "Differentialgleichungen",
      subtitle:
        "Trennung der Variablen, lineare DGL 1. und 2. Ordnung, charakteristisches Polynom und Anfangswertprobleme.",
      durationMinutes: 24,
      xpReward: 220,
      affectionMaxReward: 80,
      playable: false,
    },
    {
      id: "analysis-advanced-mehrdimensional",
      trackId: "analysis",
      levelId: "advanced",
      order: 2,
      topicArea: "Analysis",
      title: "Mehrdimensionale Analysis & Gradienten",
      subtitle:
        "Partielle Ableitungen, Gradient, Hesse-Matrix, Extrema mit Nebenbedingungen und Bereichsintegrale.",
      durationMinutes: 24,
      xpReward: 220,
      affectionMaxReward: 80,
      playable: false,
    },
  ],
  "lineare-algebra": [
    // Fortgeschritten
    {
      id: "linalg-fort-geraden-ebenen",
      trackId: "lineare-algebra",
      levelId: "fortgeschritten",
      order: 1,
      topicArea: "Lineare Algebra & Geometrie",
      title: "Vektoren, Geraden & Ebenen im Raum",
      subtitle:
        "Parameter-, Normalen- und Koordinatenform, Lagebeziehungen sowie Schnittpunkte und Schnittgeraden.",
      durationMinutes: 16,
      xpReward: 150,
      affectionMaxReward: 60,
      playable: false,
    },
    {
      id: "linalg-fort-abstaende-winkel",
      trackId: "lineare-algebra",
      levelId: "fortgeschritten",
      order: 2,
      topicArea: "Lineare Algebra & Geometrie",
      title: "Abstände, Winkel & Skalarprodukt",
      subtitle:
        "Hesse’sche Normalenform, Lotfußpunktverfahren, Orthogonalität, Skalar- und Kreuzprodukt im R³.",
      durationMinutes: 18,
      xpReward: 170,
      affectionMaxReward: 65,
      playable: false,
    },
    // Vertiefung
    {
      id: "linalg-vert-matrizen-gauss",
      trackId: "lineare-algebra",
      levelId: "vertiefung",
      order: 1,
      topicArea: "Lineare Algebra & Geometrie",
      title: "Matrizen, Gauß-Verfahren & Determinanten",
      subtitle:
        "Matrixmultiplikation, Rang, Zeilenstufenform, Inverse Matrizen und geometrische Deutung der Determinante.",
      durationMinutes: 18,
      xpReward: 180,
      affectionMaxReward: 70,
      playable: false,
    },
    {
      id: "linalg-vert-abbildungen",
      trackId: "lineare-algebra",
      levelId: "vertiefung",
      order: 2,
      topicArea: "Lineare Algebra & Geometrie",
      title: "Vektorräume, Basis & Lineare Abbildungen",
      subtitle:
        "Lineare Unabhängigkeit, Dimension, Kern, Bild und Dimensionsformel sauber visualisiert.",
      durationMinutes: 20,
      xpReward: 190,
      affectionMaxReward: 70,
      playable: false,
    },
    // Advanced
    {
      id: "linalg-adv-eigenwerte",
      trackId: "lineare-algebra",
      levelId: "advanced",
      order: 1,
      topicArea: "Lineare Algebra & Geometrie",
      title: "Eigenwerte, Eigenvektoren & Diagonalisierung",
      subtitle:
        "Charakteristisches Polynom, Eigenräume, Spektralsatz für symmetrische Matrizen und Potenzen A^k.",
      durationMinutes: 22,
      xpReward: 210,
      affectionMaxReward: 80,
      playable: false,
    },
    {
      id: "linalg-adv-svd",
      trackId: "lineare-algebra",
      levelId: "advanced",
      order: 2,
      topicArea: "Lineare Algebra & Geometrie",
      title: "Orthogonale Projektionen & Singulärwertzerlegung",
      subtitle:
        "Gram-Schmidt-Verfahren, Methode der kleinsten Quadrate und SVD für Daten- & Geometrie-Probleme.",
      durationMinutes: 24,
      xpReward: 220,
      affectionMaxReward: 80,
      playable: false,
    },
  ],
  stochastik: [
    // Fortgeschritten
    {
      id: "stochastik-fort-binomial",
      trackId: "stochastik",
      levelId: "fortgeschritten",
      order: 1,
      topicArea: "Stochastik",
      title: "Binomialverteilung & Hypothesentests",
      subtitle:
        "Bernoulli-Ketten, kumulierte Wahrscheinlichkeiten, Signifikanzniveau sowie Fehler 1. und 2. Art.",
      durationMinutes: 16,
      xpReward: 150,
      affectionMaxReward: 60,
      playable: false,
    },
    {
      id: "stochastik-fort-bayes",
      trackId: "stochastik",
      levelId: "fortgeschritten",
      order: 2,
      topicArea: "Stochastik",
      title: "Bedingte Wahrscheinlichkeit & Satz von Bayes",
      subtitle:
        "Vierfeldertafel, Baumdiagramme, stochastische Unabhängigkeit und Diagnostik-Fallen entlarven.",
      durationMinutes: 15,
      xpReward: 150,
      affectionMaxReward: 60,
      playable: false,
    },
    // Vertiefung
    {
      id: "stochastik-vert-normalverteilung",
      trackId: "stochastik",
      levelId: "vertiefung",
      order: 1,
      topicArea: "Stochastik",
      title: "Normalverteilung & Sigma-Umgebungen",
      subtitle:
        "Gauß’sche Glockenkurve, z-Standardisierung, stetige Dichtefunktionen und Zentraler Grenzwertsatz.",
      durationMinutes: 18,
      xpReward: 180,
      affectionMaxReward: 70,
      playable: false,
    },
    {
      id: "stochastik-vert-zufallsgroessen",
      trackId: "stochastik",
      levelId: "vertiefung",
      order: 2,
      topicArea: "Stochastik",
      title: "Erwartungswert, Varianz & Kovarianz",
      subtitle:
        "Linearität des Erwartungswerts, Varianz-Rechenregeln, Korrelation und Gesetz der großen Zahlen.",
      durationMinutes: 18,
      xpReward: 180,
      affectionMaxReward: 70,
      playable: false,
    },
    // Advanced
    {
      id: "stochastik-adv-markov",
      trackId: "stochastik",
      levelId: "advanced",
      order: 1,
      topicArea: "Stochastik",
      title: "Markov-Ketten & Stationäre Verteilungen",
      subtitle:
        "Stochastische Übergangsmatrizen, Fixvektoren, absorbierende Zustände und Langzeitverhalten.",
      durationMinutes: 22,
      xpReward: 210,
      affectionMaxReward: 80,
      playable: false,
    },
    {
      id: "stochastik-adv-inferenz",
      trackId: "stochastik",
      levelId: "advanced",
      order: 2,
      topicArea: "Stochastik",
      title: "Maximum-Likelihood & Bayessche Inferenz",
      subtitle:
        "Parameterschätzung, Prior- zu Posterior-Updates und Informationsentropie in modernen Modellen.",
      durationMinutes: 24,
      xpReward: 220,
      affectionMaxReward: 80,
      playable: false,
    },
  ],
  "angewandte-quanten": [
    // Vertiefung
    {
      id: "quanten-vert-komplexe-amplituden",
      trackId: "angewandte-quanten",
      levelId: "vertiefung",
      order: 1,
      topicArea: "Angewandte & Quanten-Mathe",
      title: "Komplexe Zahlen & Amplituden",
      subtitle:
        "Gauß’sche Zahlenebene, Euler-Formel e^(iφ), Konjugation, Betragsquadrat |ψ|² und Phasen-Interferenz.",
      durationMinutes: 18,
      xpReward: 190,
      affectionMaxReward: 70,
      playable: false,
    },
    {
      id: "quanten-vert-fourier",
      trackId: "angewandte-quanten",
      levelId: "vertiefung",
      order: 2,
      topicArea: "Angewandte & Quanten-Mathe",
      title: "Fourier-Analyse & Wellenspektren",
      subtitle:
        "Periodische Signale als Überlagerung von Sinus/Kosinus, komplexe Fourier-Reihen und Orts-/Impulsraum.",
      durationMinutes: 20,
      xpReward: 200,
      affectionMaxReward: 75,
      playable: false,
    },
    // Advanced
    {
      id: "quanten-adv-vektorraeume-qm",
      trackId: "angewandte-quanten",
      levelId: "advanced",
      order: 1,
      topicArea: "Angewandte & Quanten-Mathe",
      title: "Vektorräume in der Quantenmechanik",
      subtitle:
        "Komplexe Hilberträume, Dirac’sche Bra-Ket-Notation ⟨φ|ψ⟩, Normierung, Orthonormalbasen und Projektoren.",
      durationMinutes: 24,
      xpReward: 230,
      affectionMaxReward: 85,
      playable: false,
    },
    {
      id: "quanten-adv-operatoren-qubits",
      trackId: "angewandte-quanten",
      levelId: "advanced",
      order: 2,
      topicArea: "Angewandte & Quanten-Mathe",
      title: "Unitäre Operatoren, Pauli-Matrizen & Qubits",
      subtitle:
        "Hermitesche Observablen, Tensorprodukte, Verschränkung, Hadamard-/CNOT-Gatter und Bloch-Kugel.",
      durationMinutes: 24,
      xpReward: 240,
      affectionMaxReward: 85,
      playable: false,
    },
  ],
};

export function normalizeTrackId(raw: string): TrackId | null {
  const lower = raw.trim().toLowerCase();
  if (lower === "grundlagen" || lower === "basics") return "grundlagen";
  if (lower === "analysis" || lower === "mathe" || lower === "math") return "analysis";
  if (
    lower === "lineare-algebra" ||
    lower === "linalg" ||
    lower === "geometrie" ||
    lower === "lineare-algebra-geometrie"
  ) {
    return "lineare-algebra";
  }
  if (lower === "stochastik" || lower === "wahrscheinlichkeit") return "stochastik";
  if (
    lower === "angewandte-quanten" ||
    lower === "quanten" ||
    lower === "quanten-mathe" ||
    lower === "angewandte"
  ) {
    return "angewandte-quanten";
  }
  return null;
}

export function normalizeTrackLevelId(raw: string | undefined): TrackLevelId | null {
  if (!raw) return null;
  const lower = raw.trim().toLowerCase();
  if (lower === "fortgeschritten") return "fortgeschritten";
  if (lower === "vertiefung") return "vertiefung";
  if (lower === "advanced") return "advanced";
  return null;
}

export function getTrackLevelLabel(levelId: TrackLevelId | null): string | null {
  if (!levelId) return null;
  return TRACK_LEVEL_LABELS[levelId] ?? null;
}

export function getTrackHref(trackId: TrackId, levelId?: TrackLevelId | null): string {
  const track = TRACKS[trackId];
  if (!levelId || track.levels.length === 0) {
    return `/gebiet/${trackId}`;
  }
  return `/gebiet/${trackId}?level=${encodeURIComponent(levelId)}`;
}

/** Maps onboarding 1-click self-assessment to a non-locking start suggestion */
export function getRecommendedTargetForOnboarding(choice: OnboardingLevelChoice): {
  trackId: TrackId;
  levelId: TrackLevelId | null;
  label: string;
  href: string;
} {
  switch (choice) {
    case "grundlagen":
      return {
        trackId: "grundlagen",
        levelId: null,
        label: "Grundlagen (Basis-Wiederholung)",
        href: "/gebiet/grundlagen",
      };
    case "fortgeschritten":
      return {
        trackId: "analysis",
        levelId: "fortgeschritten",
        label: "Analysis · Fortgeschritten",
        href: "/gebiet/analysis?level=fortgeschritten",
      };
    case "vertiefung":
      return {
        trackId: "angewandte-quanten",
        levelId: "vertiefung",
        label: "Angewandte & Quanten-Mathe · Vertiefung",
        href: "/gebiet/angewandte-quanten?level=vertiefung",
      };
  }
}
