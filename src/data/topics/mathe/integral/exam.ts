import { SORA_DEFAULT_DIALOGS } from "@/data/tutors";
import { AFFECTION_EXAM_BONUS } from "@/lib/bond";
import type { ChapterData, ChapterExamData } from "@/types/learning";
import { MATHE_INT_FLAECHEN } from "./flaechen";
import { MATHE_INT_HDI } from "./hdi";
import { MATHE_INT_ROTATION } from "./rotation";
import { MATHE_INT_STAMMFUNKTIONEN } from "./stammfunktionen";

export const MATHE_INTEGRAL_EXAM: ChapterExamData = {
  id: "mathe-analysis-integral-exam",
  chapterId: "mathe-analysis-integral",
  trackId: "analysis",
  levelId: "fortgeschritten",
  title: "Abschlusstest: Integralrechnung",
  subtitle:
    "Gemischter Klausur-Check aus allen 4 Lektionen (Stammfunktionen, HDI, Flächen & Rotationskörper) mit +40 ♥ Abschluss-Bonus.",
  durationMinutes: 10,
  xpReward: 250,
  affectionBonus: AFFECTION_EXAM_BONUS,
  bond_level_dialogs: SORA_DEFAULT_DIALOGS,
  questions: [
    // Lektion 01 – Quiz
    {
      kind: "quiz",
      lessonTag: "01 Stammfunktionen",
      id: "miex-1",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt: "Welche Funktion ist eine Stammfunktion von $f(x) = \\cos(3x)$?",
      hint: "Aufleiten von $\\cos$ ergibt $+\\sin$, und denke an den Vorfaktor $\\frac{1}{3}$!",
      options: [
        { id: "a", label: "A", text: "$3\\sin(3x)$" },
        { id: "b", label: "B", text: "$-\\frac{1}{3}\\sin(3x)$" },
        { id: "c", label: "C", text: "$\\frac{1}{3}\\sin(3x)$" },
        { id: "d", label: "D", text: "$\\sin(3x)$" },
      ],
      correctOptionId: "c",
      explanation: "Probe: $\\left(\\frac{1}{3}\\sin(3x)\\right)' = \\frac{1}{3} \\cdot \\cos(3x) \\cdot 3 = \\cos(3x)$ ✓.",
    },
    // Lektion 01 – Calc
    {
      kind: "calc",
      lessonTag: "01 Stammfunktionen",
      id: "miex-2",
      difficulty: "Basis",
      prompt:
        "Gib eine Stammfunktion $F(x)$ (ohne $+C$) zu $f(x) = 6x^2 + 2$ an *(z. B. `2x^3+2x`)*.",
      placeholder: "z. B. 2x^3+2x",
      hint: "Integriere beide Summanden einzeln: $\\int 6x^2\\,dx = 2x^3$ und $\\int 2\\,dx = 2x$.",
      acceptedAnswers: ["2x^3+2x", "2*x^3+2*x", "2x+2x^3"],
      unitRequired: false,
      displayAnswer: "$F(x) = 2x^3 + 2x$",
      explanation: "$\\int (6x^2 + 2)\\,dx = \\frac{6}{3}x^3 + 2x + C = 2x^3 + 2x + C$.",
    },
    // Lektion 02 – Quiz
    {
      kind: "quiz",
      lessonTag: "02 Einfache Integrale & HDI",
      id: "miex-3",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt: "Berechne den exakten Wert des bestimmten Integrals $\\int_0^{\\ln(5)} e^x\\,dx$.",
      hint: "Wende den HDI an und vergiss $e^0 = 1$ nicht!",
      options: [
        { id: "a", label: "A", text: "$5$" },
        { id: "b", label: "B", text: "$4$" },
        { id: "c", label: "C", text: "$\\ln(5) - 1$" },
        { id: "d", label: "D", text: "$e^5 - 1$" },
      ],
      correctOptionId: "b",
      explanation: "$\\big[e^x\\big]_0^{\\ln(5)} = e^{\\ln(5)} - e^0 = 5 - 1 = 4$.",
    },
    // Lektion 02 – Calc
    {
      kind: "calc",
      lessonTag: "02 Einfache Integrale & HDI",
      id: "miex-4",
      difficulty: "Standard",
      prompt:
        "Berechne das bestimmte Integral $\\int_{-1}^2 (3x^2 - 2x)\\,dx$. *(Klammer um $F(-1)$ beachten!)*",
      placeholder: "z. B. 6",
      hint: "$F(x) = x^3 - x^2 \\Rightarrow (8 - 4) - ((-1)^3 - (-1)^2)$.",
      expectedValue: 6,
      tolerance: 0.01,
      unitRequired: false,
      displayAnswer: "$6$",
      explanation: "$F(2) - F(-1) = 4 - (-2) = 6$.",
    },
    // Lektion 03 – Quiz
    {
      kind: "quiz",
      lessonTag: "03 Flächeninhalt",
      id: "miex-5",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt:
        "Warum darfst du für den **echten Flächeninhalt** zwischen $f(x) = x^2 - 4$ und der $x$-Achse auf $[0; 3]$ nicht einfach $\\int_0^3 f(x)\\,dx$ rechnen?",
      hint: "Suche die Nullstellen von $f(x) = x^2 - 4$ im Intervall $[0; 3]$.",
      options: [
        { id: "a", label: "A", text: "Weil $f$ auf $[0; 3]$ nicht stetig ist" },
        { id: "b", label: "B", text: "Weil bei $x_0 = 2 \\in [0; 3]$ eine Nullstelle mit Vorzeichenwechsel liegt" },
        { id: "c", label: "C", text: "Weil man für Flächen immer mit $\\pi$ multiplizieren muss" },
        { id: "d", label: "D", text: "Weil $f$ auf $[0; 3]$ überall positiv ist" },
      ],
      correctOptionId: "b",
      explanation:
        "Auf $[0; 2]$ liegt der Graph unterhalb der $x$-Achse, auf $[2; 3]$ oberhalb – ohne Splitting an $x_0 = 2$ würden sich die Teilflächen teilweise aufheben!",
    },
    // Lektion 03 – Calc
    {
      kind: "calc",
      lessonTag: "03 Flächeninhalt",
      id: "miex-6",
      difficulty: "Anspruchsvoll",
      prompt:
        "Berechne den **echten Flächeninhalt** $A$ zwischen $f(x) = 2x - 2$ und der $x$-Achse auf $[0; 2]$ mit Einheit.",
      placeholder: "z. B. 2",
      hint: "Nullstelle bei $x_0 = 1$: addiere $\\left|\\int_0^1 (2x-2)\\,dx\\right| + \\left|\\int_1^2 (2x-2)\\,dx\\right|$.",
      expectedValue: 2,
      tolerance: 0.02,
      acceptedUnits: ["FE", "fe"],
      unitOptions: ["FE", "LE", "VE", "m"],
      unitRequired: true,
      displayAnswer: "$2\\,\\text{FE}$",
      explanation: "$|-1| + |+1| = 2\\,\\text{FE}$.",
    },
    // Lektion 04 – Quiz
    {
      kind: "quiz",
      lessonTag: "04 Rotationskörper & Mittelwerte",
      id: "miex-7",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt:
        "Welcher Ansatz berechnet korrekt das Volumen des Rotationskörpers für $f(x) = \\sqrt{x}$ auf $[0; 4]$ um die $x$-Achse?",
      hint: "Setze $f(x) = \\sqrt{x}$ in $V = \\pi \\int_a^b (f(x))^2\\,dx$ ein!",
      options: [
        { id: "a", label: "A", text: "$V = \\int_0^4 x\\,dx$" },
        { id: "b", label: "B", text: "$V = \\pi \\cdot \\int_0^4 x\\,dx$" },
        { id: "c", label: "C", text: "$V = \\pi \\cdot \\int_0^4 \\sqrt{x}\\,dx$" },
        { id: "d", label: "D", text: "$V = 2\\pi \\cdot \\int_0^4 x^2\\,dx$" },
      ],
      correctOptionId: "b",
      explanation: "Wegen $(\\sqrt{x})^2 = x$ ergibt sich $V = \\pi \\int_0^4 x\\,dx = 8\\pi\\,\\text{VE}$.",
    },
    // Lektion 04 – Calc
    {
      kind: "calc",
      lessonTag: "04 Rotationskörper & Mittelwerte",
      id: "miex-8",
      difficulty: "Standard",
      prompt:
        "Berechne den **Funktionsmittelwert** $\\bar{y}$ von $f(x) = 3x^2$ auf dem Intervall $[0; 2]$.",
      placeholder: "z. B. 4",
      hint: "Nutze $\\bar{y} = \\frac{1}{b-a} \\int_a^b f(x)\\,dx = \\frac{1}{2} \\cdot 8$.",
      expectedValue: 4,
      tolerance: 0.02,
      unitRequired: false,
      displayAnswer: "$\\bar{y} = 4$",
      explanation: "$\\bar{y} = \\frac{1}{2-0} \\big[x^3\\big]_0^2 = \\frac{8}{2} = 4$.",
    },
  ],
};

export const MATHE_INTEGRAL_CHAPTER: ChapterData = {
  id: "mathe-analysis-integral",
  trackId: "analysis",
  levelId: "fortgeschritten",
  order: 3,
  topicArea: "Analysis",
  title: "Integralrechnung",
  subtitle:
    "Von Stammfunktionen und dem Hauptsatz über Flächenberechnungen bis zu Rotationskörpern & Mittelwerten – inkl. Abschlusstest.",
  lessons: [
    MATHE_INT_STAMMFUNKTIONEN,
    MATHE_INT_HDI,
    MATHE_INT_FLAECHEN,
    MATHE_INT_ROTATION,
  ],
  finalExam: MATHE_INTEGRAL_EXAM,
};
