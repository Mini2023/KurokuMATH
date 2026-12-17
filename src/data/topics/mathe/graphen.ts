import { SORA_DEFAULT_DIALOGS } from "@/data/tutors";
import type { TopicData } from "@/types/learning";

export const MATHE_GRAPHEN_TOPIC: TopicData = {
  id: "mathe-analysis-graphen",
  trackId: "analysis",
  levelId: "fortgeschritten",
  order: 4,
  topicArea: "Analysis",
  title: "Funktionen und ihre Graphen",
  subtitle:
    "Transformationen, Linearfaktoren & mehrfache Nullstellen, trigonometrische Funktionen, Asymptoten und Funktionenscharen.",
  playable: true,
  modulesMeta: {
    vn: { difficulty: "Einstieg", durationMinutes: 6, xpReward: 80 },
    quiz: { difficulty: "Basis", durationMinutes: 4, xpReward: 90 },
    calc: { difficulty: "Profi", durationMinutes: 8, xpReward: 130 },
    bughunt: { difficulty: "Anspruchsvoll", durationMinutes: 6, xpReward: 120 },
    drill: { difficulty: "Sprint 60s", durationMinutes: 1, xpReward: 100 },
  },
  bond_level_dialogs: SORA_DEFAULT_DIALOGS,
  vnSteps: [
    {
      id: "mg-vn-1",
      emotion: "happy",
      dialogue:
        "Graphen-Superkraft gefällig? Wenn du Funktionen blitzschnell verschieben, strecken und an ihren Linearfaktoren ablesen kannst, erkennst du fast jede Kurve auf einen Blick! Lass uns mit der Universalformel starten:",
      boardTitle: "1. Strecken, Spiegeln & Verschieben",
      clearBoard: true,
      boardContent: [
        {
          id: "mgb-1",
          kind: "formula",
          label: "Allgemeine Transformation",
          content: "g(x) = a \\cdot f\\big(b(x - c)\\big) + d",
          highlight: true,
        },
        {
          id: "mgb-2",
          kind: "sketch",
          label: "Wirkung der Parameter",
          content:
            "**$a$:** Streckung in $y$-Richtung  |  **$b$:** Streckung in $x$-Richtung um $\\frac{1}{|b|}$  |  **$c$:** Verschiebung nach **rechts** (Vorsicht Minus!)  |  **$d$:** Verschiebung nach **oben**.",
        },
      ],
      interaction: {
        kind: "quick_check",
        badge: "Tafel-Check · Richtungs-Radar",
        prompt: "Wohin verschiebt $g(x) = f(x - 3) + 2$ den Graphen von $f$?",
        options: [
          {
            id: "a",
            label: "A",
            text: "$3$ nach links und $2$ nach oben",
            wrongDialogue:
              "Aha, klassischer Reflex! In der Klammer $(x - c)$ gilt das umgekehrte Vorzeichen: $(x - 3)$ schiebt nach **rechts**!",
            wrongEmotion: "strict",
          },
          { id: "b", label: "B", text: "$3$ nach rechts und $2$ nach oben" },
          {
            id: "c",
            label: "C",
            text: "$3$ nach rechts und $2$ nach unten",
            wrongDialogue: "Rechts stimmt schon – aber $+2$ außen schiebt den Graphen nach **oben**!",
            wrongEmotion: "thinking",
          },
        ],
        correctOptionId: "b",
        correctDialogue:
          "Sauber! Das Minus in $(x - 3)$ hat dich null verwirrt – $3$ nach rechts, $2$ nach oben!",
        correctEmotion: "happy",
      },
    },
    {
      id: "mg-vn-2",
      emotion: "thinking",
      dialogue:
        "Liegt ein Polynom in **Linearfaktordarstellung** vor, verraten die Exponenten sofort das Verhalten an der $x$-Achse: **ungerade schneidet**, **gerade berührt**! Und bei gebrochenrationalen Funktionen checkst du Nennernullstellen und Leitkoeffizienten.",
      boardTitle: "2. Linearfaktoren & Asymptoten",
      clearBoard: true,
      boardContent: [
        {
          id: "mgb-3",
          kind: "merksatz",
          label: "Nullstellen-Vielfachheit k",
          content:
            "**$k = 1$:** einfacher Schnitt (VZW) · **$k = 2$:** Berührpunkt (Extrempunkt, kein VZW) · **$k = 3$:** Sattelpunkt (waagerecht mit VZW)!",
        },
        {
          id: "mgb-7",
          kind: "formula",
          label: "Waagerechte Asymptote (gleiche Grade)",
          content:
            "\\lim_{x \\to \\pm\\infty} \\frac{6x + 1}{2x - 4} = \\frac{6}{2} = 3",
        },
      ],
      interaction: {
        kind: "input",
        badge: "Mini-Eingabe · Asymptote",
        prompt:
          "Welchen Wert $y$ hat die waagerechte Asymptote von $f(x) = \\frac{8x - 3}{2x + 5}$ für $x \\to \\infty$?",
        placeholder: "z. B. 4",
        hint: "Zähler- und Nennergrad sind gleich – teile einfach die Leitkoeffizienten $8$ und $2$ durcheinander!",
        answerSpec: {
          expectedValue: 4,
          tolerance: 0.01,
          unitRequired: false,
        },
        displayAnswer: "$y = \\frac{8}{2} = 4$",
        correctDialogue:
          "Boom – $y = 4$ in zwei Sekunden! Genau so spart man im Pflichtteil massig Zeit.",
        correctEmotion: "happy",
        wrongDialogue:
          "Teile den Koeffizienten vor dem größten $x$ im Zähler ($8$) durch den im Nenner ($2$)!",
        wrongEmotion: "thinking",
      },
    },
    {
      id: "mg-vn-3",
      emotion: "neutral",
      dialogue:
        "Noch ein letzter Boss für heute: **Funktionenscharen $f_a(x)$** und **Ortskurven**. Lass dich vom Extra-Buchstaben $a$ nicht einschüchtern – beim Ableiten nach $x$ tut $a$ einfach so, als wäre es eine ganz normale Zahl!",
      boardTitle: "3. Funktionenscharen & Ortskurven",
      clearBoard: true,
      boardContent: [
        {
          id: "mgb-8",
          kind: "step",
          label: "Ortskurve in 2 Schritten",
          content:
            "**1.** $x$-Koordinate des Extrempunkts nach dem Parameter $a$ auflösen · **2.** $a$ in die $y$-Koordinate einsetzen → fertige Ortskurve $y(x)$!",
        },
        {
          id: "mgb-9",
          kind: "merksatz",
          label: "Gemeinsame Punkte (Fixpunkte)",
          content:
            "Alle Graphen einer Schar laufen durch denselben Punkt, wenn $f_{a_1}(x) = f_{a_2}(x)$ (mit $a_1 \\neq a_2$) unabhängig von $a$ aufgeht!",
        },
      ],
      choicePrompt: "Wie stehst du zu Funktionenscharen?",
      choices: [
        {
          id: "mg-ch-2a",
          label: "Parameter a wie eine Zahl behandeln? Easy – ich bin bereit!",
          toneTag: "Selbstbewusst",
          responseText:
            "Genau die richtige Einstellung! Die meisten erschrecken nur vor dem extra Buchstaben – dabei steckt dahinter gar keine Zauberei.",
          responseEmotion: "happy",
        },
        {
          id: "mg-ch-2b",
          label: "Zeig mir kurz noch eine Mini-Ortskurve an der Tafel!",
          toneTag: "Gründlich",
          responseText:
            "Sehr gerne! Bei $f_a(x) = x^2 - 2ax$ sitzen die Tiefpunkte bei $T_a(a \\mid -a^2)$. Aus $x = a$ wird direkt die Ortskurve $y = -x^2$!",
          responseEmotion: "happy",
          extraBoardBlock: {
            id: "mgb-9-extra",
            kind: "formula",
            label: "Ortskurve der Tiefpunkte von f_a(x) = x² − 2ax",
            content:
              "T_a(a \\mid -a^2) \\;\\Longrightarrow\\; x = a \\;\\Longrightarrow\\; y_{\\text{Ort}}(x) = -x^2",
          },
        },
      ],
    },
    {
      id: "mg-vn-4",
      emotion: "happy",
      dialogue:
        "Richtig stark! Damit hast du den kompletten Analysis-Überblick im Gepäck – schauen wir auf dein Fazit!",
      boardContent: [
        {
          id: "mgb-10",
          kind: "heading",
          content: "Graphen, Asymptoten & Scharen – bereit fürs Quiz!",
        },
      ],
    },
  ],
  quizQuestions: [
    {
      id: "mg-q1",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt:
        "Wie entsteht der Graph von $g(x) = f(x - 3) + 2$ aus dem Graphen von $f$?",
      hint: "Achte auf das Minuszeichen in der Klammer $(x - c)$!",
      options: [
        { id: "a", label: "A", text: "Verschiebung um $3$ nach links und $2$ nach oben" },
        { id: "b", label: "B", text: "Verschiebung um $3$ nach rechts und $2$ nach oben" },
        { id: "c", label: "C", text: "Verschiebung um $3$ nach rechts und $2$ nach unten" },
        { id: "d", label: "D", text: "Streckung um Faktor $3$ und Verschiebung um $2$ nach oben" },
      ],
      correctOptionId: "b",
      explanation:
        "In $f(x - c) + d$ verschiebt $c = +3$ um $3$ Einheiten nach **rechts** und $d = +2$ um $2$ Einheiten nach **oben**.",
    },
    {
      id: "mg-q2",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt:
        "Gegeben ist $f(x) = (x + 1)^2 \\cdot (x - 4)$. Wie verhält sich der Graph an der Stelle $x = -1$?",
      hint: "Betrachte den Exponenten des Linearfaktors $(x + 1)^2$.",
      options: [
        { id: "a", label: "A", text: "Er schneidet die $x$-Achse mit Vorzeichenwechsel" },
        { id: "b", label: "B", text: "Er berührt die $x$-Achse ohne Vorzeichenwechsel" },
        { id: "c", label: "C", text: "Er besitzt dort eine senkrechte Asymptote" },
        { id: "d", label: "D", text: "Er hat dort einen Sattelpunkt mit Vorzeichenwechsel" },
      ],
      correctOptionId: "b",
      explanation:
        "Weil der Linearfaktor $(x + 1)^2$ den geraden Exponenten $k = 2$ besitzt, liegt bei $x = -1$ eine doppelte Nullstelle vor – der Graph **berührt** die $x$-Achse ohne VZW.",
    },
    {
      id: "mg-q3",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt: "Welche Periode $p$ besitzt die Funktion $f(x) = 3\\sin(2x) + 1$?",
      hint: "Nutze die Periodenformel $p = \\frac{2\\pi}{b}$ mit $b = 2$.",
      options: [
        { id: "a", label: "A", text: "$p = 4\\pi$" },
        { id: "b", label: "B", text: "$p = 2\\pi$" },
        { id: "c", label: "C", text: "$p = \\pi$" },
        { id: "d", label: "D", text: "$p = \\frac{2\\pi}{3}$" },
      ],
      correctOptionId: "c",
      explanation:
        "Der Parameter $b = 2$ staucht die Periode auf $p = \\frac{2\\pi}{2} = \\pi$. Amplitude ($3$) und Mittellinie ($+1$) beeinflussen die Periode nicht.",
    },
    {
      id: "mg-q4",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt:
        "Bestimme die senkrechte und waagerechte Asymptote der Funktion $f(x) = \\frac{1}{x - 5} + 2$.",
      hint: "Wann wird der Nenner $0$, und wohin strebt der Bruch für $x \\to \\pm\\infty$?",
      options: [
        { id: "a", label: "A", text: "Senkrecht: $x = 5$, waagerecht: $y = 2$" },
        { id: "b", label: "B", text: "Senkrecht: $x = -5$, waagerecht: $y = 2$" },
        { id: "c", label: "C", text: "Senkrecht: $x = 2$, waagerecht: $y = 5$" },
        { id: "d", label: "D", text: "Senkrecht: $x = 5$, waagerecht: $y = 0$" },
      ],
      correctOptionId: "a",
      explanation:
        "Der Nenner $x - 5$ wird bei $x = 5$ gleich Null (senkrechte Asymptote). Für $x \\to \\pm\\infty$ gilt $\\frac{1}{x-5} \\to 0$, also nähert sich $f(x)$ der Geraden $y = 2$.",
    },
    {
      id: "mg-q5",
      format: "true_false",
      difficulty: "Standard",
      prompt:
        "**Richtig oder Falsch?** Bei einer Funktionenschar $f_a(x) = x^2 - 2ax$ wird der Parameter $a$ beim Ableiten nach $x$ wie eine konstante Zahl behandelt.",
      hint: "Welche Variable ist bei $f_a'(x)$ die Ableitungsvariable?",
      options: [
        { id: "a", label: "R", text: "Richtig – es gilt $f_a'(x) = 2x - 2a$" },
        { id: "b", label: "F", text: "Falsch – $a$ muss ebenfalls nach $a$ abgeleitet werden" },
      ],
      correctOptionId: "a",
      explanation:
        "Abgeleitet wird ausschließlich nach der Variablen $x$; der Scharparameter $a$ bleibt dabei konstant ($f_a'(x) = 2x - 2a$).",
    },
  ],
  calcTasks: [
    {
      id: "mg-c1",
      difficulty: "Basis",
      prompt:
        "Bestimme die **Amplitude** der trigonometrischen Funktion $f(x) = -4\\sin(3x) + 2$.",
      placeholder: "z. B. 4",
      hint: "Die Amplitude ist der positive Betrag $|a|$ des Vorfaktors vor dem Sinus.",
      expectedValue: 4,
      tolerance: 0.01,
      unitRequired: false,
      displayAnswer: "Amplitude $= |-4| = 4$",
      explanation:
        "Das Minuszeichen bewirkt eine Spiegelung an der Mittellinie, die Amplitude ist stets der positive Abstand $|a| = |-4| = 4$.",
    },
    {
      id: "mg-c2",
      difficulty: "Standard",
      prompt:
        "Bestimme den $y$-Wert der **waagerechten Asymptote** von $f(x) = \\frac{6x + 1}{2x - 4}$ für $x \\to \\infty$.",
      placeholder: "z. B. 3",
      hint: "Bei gleichem Zähler- und Nennergrad teilst du die Leitkoeffizienten durcheinander.",
      expectedValue: 3,
      tolerance: 0.01,
      unitRequired: false,
      displayAnswer: "$y = 3$",
      explanation:
        "Kürzen mit $x$ liefert $\\frac{6 + 1/x}{2 - 4/x} \\xrightarrow{x \\to \\infty} \\frac{6}{2} = 3$.",
    },
    {
      id: "mg-c3",
      difficulty: "Standard",
      prompt:
        "An welcher Stelle $x$ besitzt $f(x) = \\frac{3}{2x - 5} + 1$ ihre **senkrechte Asymptote** (Polstelle)? *(Als Bruch `5/2` oder Dezimalzahl `2,5`)*",
      placeholder: "z. B. 5/2 oder 2,5",
      hint: "Setze den Nenner $2x - 5 = 0$ und löse nach $x$ auf.",
      expectedValue: 2.5,
      tolerance: 0.01,
      acceptedAnswers: ["5/2", "2.5", "2,5"],
      unitRequired: false,
      displayAnswer: "$x = \\frac{5}{2} = 2{,}5$",
      explanation: "Die Definitionslücke liegt bei $2x - 5 = 0 \\iff x = 2{,}5$ (der Zähler ist dort $3 \\neq 0$, also Polstelle).",
    },
    {
      id: "mg-c4",
      difficulty: "Anspruchsvoll",
      prompt:
        "Die Tiefpunkte der Funktionenschar $f_a(x) = x^2 - 2ax$ liegen bei $T_a(a \\mid -a^2)$. Gib den Funktionsterm der **Ortskurve** $y = \\dots$ an *(z. B. `-x^2`)*.",
      placeholder: "z. B. -x^2",
      hint: "Löse $x = a$ nach $a$ auf und setze in $y = -a^2$ ein.",
      acceptedAnswers: ["-x^2", "-1x^2", "-1*x^2"],
      unitRequired: false,
      displayAnswer: "$y = -x^2$",
      explanation: "Aus $x = a$ und $y = -a^2$ folgt durch Einsetzen direkt die Ortskurve $y = -x^2$.",
    },
  ],
  bugHuntItems: [
    {
      id: "mg-bh1",
      difficulty: "Basis",
      title: "Graph verschieben und spiegeln",
      problemStatement:
        "Der Graph von $f(x) = x^2$ soll zuerst um $3$ nach **rechts** verschoben und dann an der $x$-Achse gespiegelt werden.",
      lines: [
        { lineNumber: 1, label: "Ausgangsfunktion", content: "$f(x) = x^2$" },
        { lineNumber: 2, label: "Verschiebung rechts", content: "$h(x) = (x + 3)^2$" },
        { lineNumber: 3, label: "Spiegelung x-Achse", content: "$g(x) = -h(x)$" },
      ],
      buggyLineNumber: 2,
      hint: "In welche Richtung verschiebt $(x + 3)^2$ den Scheitelpunkt wirklich?",
      correctionFormula: "h(x) = f(x - 3) = (x - 3)^2 \\;\\Longrightarrow\\; g(x) = -(x - 3)^2",
      explanation:
        "In Zeile 2 wurde das Vorzeichen verwechselt: $(x + 3)^2$ verschiebt um $3$ nach **links**! Für $3$ nach rechts muss $x$ durch $(x - 3)$ ersetzt werden.",
    },
    {
      id: "mg-bh2",
      difficulty: "Standard",
      title: "Periode einer Sinusfunktion bestimmen",
      problemStatement: "Bestimme Amplitude und Periode von $f(x) = 2\\sin(4x)$.",
      lines: [
        { lineNumber: 1, label: "Parameter", content: "$a = 2$ und $b = 4$" },
        { lineNumber: 2, label: "Amplitude", content: "$|a| = 2$" },
        { lineNumber: 3, label: "Periode", content: "$p = 2\\pi \\cdot b = 2\\pi \\cdot 4 = 8\\pi$" },
      ],
      buggyLineNumber: 3,
      hint: "Wird die Schwingung bei $\\sin(4x)$ viermal schneller (kürzere Periode) oder viermal langsamer?",
      correctionFormula: "p = \\frac{2\\pi}{b} = \\frac{2\\pi}{4} = \\frac{\\pi}{2}",
      explanation:
        "Der Faktor $b = 4$ staucht die Sinuskurve in $x$-Richtung – die Periode wird durch $b$ **geteilt**, nicht multipliziert!",
    },
    {
      id: "mg-bh3",
      difficulty: "Anspruchsvoll",
      title: "Funktionenschar nach x ableiten",
      problemStatement: "Gesucht ist die Ableitung $f_a'(x)$ der Schar $f_a(x) = a x^2 + 3a$.",
      lines: [
        { lineNumber: 1, label: "Regel", content: "Parameter $a \\in \\mathbb{R}$ ist beim Ableiten nach $x$ konstant" },
        { lineNumber: 2, label: "Erster Summand", content: "$(a x^2)' = 2ax$" },
        { lineNumber: 3, label: "Zweiter Summand", content: "$(3a)' = 3$, also $f_a'(x) = 2ax + 3$" },
      ],
      buggyLineNumber: 3,
      hint: "Kommt im Term $3a$ überhaupt ein $x$ vor?",
      correctionFormula: "(3a)' = 0 \\;\\Longrightarrow\\; f_a'(x) = 2ax",
      explanation:
        "In Zeile 3 wurde $3a$ versehentlich nach $a$ statt nach $x$ abgeleitet! Da $3a$ kein $x$ enthält, ist es eine Konstante und fällt beim Ableiten weg.",
    },
  ],
  speedDrillItems: [
    {
      id: "mg-sd-1",
      prompt: "$f(x - 2)$ verschiebt den Graphen um $2$ nach:",
      options: [
        { id: "a", text: "links" },
        { id: "b", text: "rechts" },
        { id: "c", text: "oben" },
        { id: "d", text: "unten" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mg-sd-2",
      prompt: "$-f(x)$ spiegelt den Graphen an der:",
      options: [
        { id: "a", text: "$x$-Achse" },
        { id: "b", text: "$y$-Achse" },
        { id: "c", text: "Geraden $y = x$" },
        { id: "d", text: "Geraden $y = 1$" },
      ],
      correctOptionId: "a",
    },
    {
      id: "mg-sd-3",
      prompt: "$f(-x)$ spiegelt den Graphen an der:",
      options: [
        { id: "a", text: "$x$-Achse" },
        { id: "b", text: "$y$-Achse" },
        { id: "c", text: "Geraden $y = x$" },
        { id: "d", text: "nicht gespiegelt" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mg-sd-4",
      prompt: "Doppelte Nullstelle $(x - 3)^2$ bedeutet:",
      options: [
        { id: "a", text: "Polstelle" },
        { id: "b", text: "Schnittpunkt mit VZW" },
        { id: "c", text: "Berührpunkt ohne VZW" },
        { id: "d", text: "Sattelpunkt" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mg-sd-5",
      prompt: "Periode $p$ von $f(x) = \\sin(2x)$?",
      options: [
        { id: "a", text: "$4\\pi$" },
        { id: "b", text: "$2\\pi$" },
        { id: "c", text: "$\\pi$" },
        { id: "d", text: "$\\frac{\\pi}{2}$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mg-sd-6",
      prompt: "Waagerechte Asymptote von $f(x) = \\frac{1}{x} - 5$:",
      options: [
        { id: "a", text: "$y = -5$" },
        { id: "b", text: "$y = 5$" },
        { id: "c", text: "$y = 0$" },
        { id: "d", text: "$x = -5$" },
      ],
      correctOptionId: "a",
    },
    {
      id: "mg-sd-7",
      prompt: "Senkrechte Asymptote von $f(x) = \\frac{1}{x + 4}$:",
      options: [
        { id: "a", text: "$x = 4$" },
        { id: "b", text: "$x = -4$" },
        { id: "c", text: "$y = 4$" },
        { id: "d", text: "$x = 0$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mg-sd-8",
      prompt: "Amplitude von $f(x) = 3\\cos(x) + 1$?",
      options: [
        { id: "a", text: "$1$" },
        { id: "b", text: "$4$" },
        { id: "c", text: "$3$" },
        { id: "d", text: "$2$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mg-sd-9",
      prompt: "Ableitung von $f_a(x) = ax + a^2$ nach $x$:",
      options: [
        { id: "a", text: "$a + 2a$" },
        { id: "b", text: "$x + 2a$" },
        { id: "c", text: "$a$" },
        { id: "d", text: "$0$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mg-sd-10",
      prompt: "Symmetrie von $f(x) = x^4 - 2x^2$?",
      options: [
        { id: "a", text: "Punktsymmetrisch zum Ursprung" },
        { id: "b", text: "Achsensymmetrisch zur $y$-Achse" },
        { id: "c", text: "Keine Standardsymmetrie" },
        { id: "d", text: "Achsensymmetrisch zur $x$-Achse" },
      ],
      correctOptionId: "b",
    },
  ],
};
