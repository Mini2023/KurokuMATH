import { SORA_DEFAULT_DIALOGS } from "@/data/tutors";
import type { TopicData } from "@/types/learning";

export const MATHE_INT_ROTATION: TopicData = {
  id: "mathe-int-rotation",
  trackId: "analysis",
  levelId: "fortgeschritten",
  chapterId: "mathe-analysis-integral",
  order: 4,
  topicArea: "Analysis",
  title: "Rotationskörper & Mittelwerte",
  subtitle:
    "Rotationsvolumen um die x-Achse (π·∫(f(x))²dx), Funktionsmittelwert ȳ und Idee uneigentlicher Integrale.",
  playable: true,
  modulesMeta: {
    vn: { difficulty: "Einstieg", durationMinutes: 5, xpReward: 80 },
    quiz: { difficulty: "Standard", durationMinutes: 4, xpReward: 90 },
    calc: { difficulty: "Profi", durationMinutes: 8, xpReward: 130 },
    bughunt: { difficulty: "Anspruchsvoll", durationMinutes: 6, xpReward: 120 },
    drill: { difficulty: "Sprint 60s", durationMinutes: 1, xpReward: 100 },
  },
  storyMeta: {
    episodeTitle: "Mathe auf der Töpferscheibe & bis ins Unendliche",
    intro:
      "Aus 2D-Graphen werden 3D-Körper, Kurven werden glattgebügelt zum Mittelwert – und Sora zeigt, wie unendliche Flächen endlich bleiben.",
  },
  bond_level_dialogs: SORA_DEFAULT_DIALOGS,
  vnSteps: [
    {
      id: "mir-vn-1",
      emotion: "happy",
      dialogue:
        "Willkommen in der dritten Dimension! Wenn du einen Graphen um die **$x$-Achse drehst**, entsteht wie auf einer Töpferscheibe ein 3D-Körper – Kegel, Vase oder Parabolschüssel. Und weil wir ihn in unendlich dünne **Kreisscheiben** der Fläche $\\pi r^2 = \\pi (f(x))^2$ schneiden, ergibt sich diese wunderbare Volumenformel!",
      boardTitle: "1. Rotationsvolumen – Mathe auf der Töpferscheibe",
      clearBoard: true,
      boardContent: [
        {
          id: "mirb-1",
          kind: "formula",
          label: "Volumenformel für Rotationskörper",
          content: "V = \\pi \\cdot \\int_a^b \\big(f(x)\\big)^2\\,dx \\quad (\\text{in } \\text{VE})",
          highlight: true,
        },
        {
          id: "mirb-2",
          kind: "step",
          label: "Beispiel: Paraboloid mit f(x) = √x auf [0; 4]",
          content:
            "Erst quadrieren: $(f(x))^2 = (\\sqrt{x})^2 = x$ (herrlich, die Wurzel verschwindet!). Dann integrieren: $V = \\pi \\int_0^4 x\\,dx = \\pi\\big[\\frac{1}{2}x^2\\big]_0^4 = 8\\pi\\,\\text{VE}$.",
        },
      ],
      choicePrompt: "Wie findest du die 3D-Idee dahinter?",
      choices: [
        {
          id: "mir-ch-1a",
          label: "Aus 2D mach 3D mit Kreisscheiben – ehrlich ziemlich genial!",
          toneTag: "Begeistert",
          responseText:
            "Oder?! Ich liebe es jedes Mal, wenn aus einer simplen Wurzelkurve plötzlich eine perfekte Schüssel wird – und die Wurzel sich beim Quadrieren einfach wegzaubert!",
          responseEmotion: "happy",
        },
        {
          id: "mir-ch-1b",
          label: "Warte kurz – warum steht das Quadrat IM Integral und nicht draußen?",
          toneTag: "Neugierig",
          responseText:
            "Mega wichtige Frage! Jede einzelne Scheibe hat die Fläche $\\pi (f(x))^2$ – deshalb muss **zuerst quadriert** und **danach aufsummiert** werden. Würdest du erst integrieren und dann quadrieren, kommt ein komplett falscher Wert raus!",
          responseEmotion: "thinking",
          extraBoardBlock: {
            id: "mirb-2-extra",
            kind: "merksatz",
            label: "Wichtige Warnung",
            content:
              "$\\pi \\int_a^b (f(x))^2\\,dx \\;\\neq\\; \\pi \\left(\\int_a^b f(x)\\,dx\\right)^2$ – **immer zuerst den Funktionsterm quadrieren**!",
          },
        },
      ],
    },
    {
      id: "mir-vn-2",
      emotion: "strict",
      dialogue:
        "Apropos typische Stolperfallen beim Rotieren: Schau dir diese Tafel-Rechnung für einen Kegel an. Eine Zeile schummelt – klick sie direkt an!",
      boardContent: [],
      interaction: {
        kind: "board_click",
        badge: "Tafel-Klick · Rotations-Check",
        prompt:
          "Die Gerade $f(x) = x$ rotiert auf $[0; 2]$ um die $x$-Achse. Welche Zeile enthält den Denkfehler?",
        lines: [
          {
            id: "mir-bc-1",
            lineNumber: 1,
            label: "Fläche unter f",
            content: "$\\int_0^2 x\\,dx = \\big[\\frac{1}{2}x^2\\big]_0^2 = 2$",
            wrongDialogue:
              "Rechnerisch stimmt Zeile 1 sogar – die Fläche ist wirklich $2$. Schau mal, was Zeile 2 mit dieser $2$ anstellt!",
            wrongEmotion: "thinking",
          },
          {
            id: "mir-bc-2",
            lineNumber: 2,
            label: "Volumen",
            content: "$V = \\pi \\cdot 2^2 = 4\\pi\\,\\text{VE}$",
          },
          {
            id: "mir-bc-3",
            lineNumber: 3,
            label: "Geometrie-Notiz",
            content: "Der Rotationskörper ist ein Kegel mit Radius $r = 2$ und Höhe $h = 2$.",
            wrongDialogue:
              "Zeile 3 ist sogar der perfekte Hinweis: Ein Kegel hat Volumen $\\frac{1}{3}\\pi r^2 h = \\frac{8}{3}\\pi$, niemals $4\\pi$!",
            wrongEmotion: "thinking",
          },
        ],
        targetLineNumber: 2,
        correctionLabel: "Erst quadrieren, dann integrieren",
        correctionLatex:
          "V = \\pi \\int_0^2 x^2\\,dx = \\pi\\left[\\frac{1}{3}x^3\\right]_0^2 = \\frac{8}{3}\\pi\\,\\text{VE}",
        correctDialogue:
          "Treffer versenkt! Das Quadrat gehört ins Integral ($x^2$), nicht außen ans fertige Integral – und siehe da, $\\frac{8}{3}\\pi$ stimmt sogar exakt mit der Kegelformel überein!",
        correctEmotion: "happy",
        wrongDialogue: "Diese Zeile stimmt – prüf mal, wo das Quadrat fälschlich außerhalb des Integrals gelandet ist!",
        wrongEmotion: "thinking",
      },
    },
    {
      id: "mir-vn-3",
      emotion: "neutral",
      dialogue:
        "Zweite Lieblingsszene im Leistungsfach: der **Mittelwert $\\bar{y}$** einer Funktion auf $[a; b]$. Stell dir vor, du drückst die Fläche unter dem Graphen glatt zu einem gleich großen Rechteck – dessen Höhe ist genau $\\bar{y}$! Rechne das Mini-Beispiel direkt aus:",
      boardTitle: "2. Funktionsmittelwert & Uneigentliche Integrale",
      clearBoard: true,
      boardContent: [
        {
          id: "mirb-3",
          kind: "formula",
          label: "Mittelwert einer Funktion auf [a; b]",
          content: "\\bar{y} = \\frac{1}{b - a} \\cdot \\int_a^b f(x)\\,dx",
          highlight: true,
        },
      ],
      interaction: {
        kind: "input",
        badge: "Mini-Eingabe · Mittelwert",
        prompt:
          "Bekannt ist $\\int_1^5 f(x)\\,dx = 24$. Wie groß ist der Funktionsmittelwert $\\bar{y}$ auf dem Intervall $[1; 5]$?",
        placeholder: "z. B. 6",
        hint: "Teile den Integralwert $24$ durch die Intervalllänge $b - a = 5 - 1 = 4$ (nicht durch $5$!).",
        answerSpec: {
          expectedValue: 6,
          tolerance: 0.01,
          unitRequired: false,
        },
        displayAnswer: "$\\bar{y} = \\frac{1}{5 - 1} \\cdot 24 = \\frac{24}{4} = 6$",
        correctDialogue:
          "Blitzschnell und goldrichtig! Durch $b - a = 4$ geteilt, nicht durch $5$ – du lässt echt keine einzige Falle aus!",
        correctEmotion: "happy",
        nearMissDialogue:
          "Ganz nah dran! Prüfe noch einmal die Intervallbreite $b - a = 5 - 1$.",
        wrongDialogue:
          "Schau kurz auf den Vorfaktor $\\frac{1}{b - a}$: Das Intervall $[1; 5]$ ist $5 - 1 = 4$ breit – wie viel ist $24 : 4$?",
        wrongEmotion: "thinking",
      },
    },
    {
      id: "mir-vn-4",
      emotion: "thinking",
      dialogue:
        "Und zum krönenden Finale etwas richtig Philosophisches: **Uneigentliche Integrale**! Kann eine Fläche, die bis $+\\infty$ unendlich lang ist, trotzdem einen *endlichen* Inhalt haben? Schau an die Tafel – wir ersetzen $\\infty$ durch eine Hilfsgrenze $z$ und lassen danach $z \\to \\infty$ laufen!",
      boardContent: [
        {
          id: "mirb-5",
          kind: "formula",
          label: "Uneigentliches Integral mit Hilfsgrenze z",
          content:
            "\\int_0^{\\infty} e^{-x}\\,dx = \\lim_{z \\to \\infty} \\int_0^z e^{-x}\\,dx = \\lim_{z \\to \\infty} \\big[-e^{-x}\\big]_0^z = \\lim_{z \\to \\infty} \\big(-e^{-z} + e^0\\big)",
        },
      ],
      interaction: {
        kind: "quick_check",
        badge: "Tafel-Check · Grenzwert z → ∞",
        prompt: "Was kommt bei $\\lim_{z \\to \\infty} \\big(-e^{-z} + e^0\\big)$ am Ende raus?",
        options: [
          {
            id: "a",
            label: "A",
            text: "$0$",
            wrongDialogue:
              "Stopp – da winkt wieder unser alter Bekannter $e^0$! $-e^{-z}$ geht gegen $0$, aber $e^0$ bleibt $1$!",
            wrongEmotion: "strict",
          },
          { id: "b", label: "B", text: "$1$" },
          {
            id: "c",
            label: "C",
            text: "$\\infty$ (unendlich groß)",
            wrongDialogue:
              "Überraschung: Weil $e^{-z}$ rasend schnell gegen $0$ fällt, bleibt der Flächeninhalt tatsächlich endlich!",
            wrongEmotion: "thinking",
          },
        ],
        correctOptionId: "b",
        correctDialogue:
          "Exakt $1\\,\\text{FE}$! Eine unendlich lange Kurve, die exakt in ein $1 \\times 1$-Quadrat passt – sag bloß nicht, dass das nicht ein bisschen magisch ist!",
        correctEmotion: "happy",
        explanationBlock: {
          id: "mirb-5-solved",
          kind: "step",
          content:
            "Da $e^{-z} \\to 0$ für $z \\to \\infty$ und $e^0 = 1$, konvergiert das uneigentliche Integral gegen exakt $1\\,\\text{FE}$!",
        },
      },
    },
    {
      id: "mir-vn-5",
      emotion: "happy",
      dialogue:
        "Damit hast du alle vier Bausteine der Integralrechnung bis zum Leistungsfach-Niveau im Kasten – von Stammfunktionen bis in die Unendlichkeit!",
      boardTitle: "3. Bereit für das Finale der Integralrechnung",
      clearBoard: true,
      boardContent: [
        {
          id: "mirb-6",
          kind: "heading",
          content: "Rotationskörper, Mittelwerte & uneigentliche Integrale gesichert!",
        },
      ],
      choicePrompt: "Wie ist die Stimmung nach dem 3D- & Unendlichkeits-Finale?",
      choices: [
        {
          id: "mir-ch-2a",
          label: "Unendliche Kurve, endliche Fläche – mein Kopf explodiert leicht, aber ich feier's!",
          toneTag: "Fasziniert",
          responseText:
            "Haha, genau so muss sich gute Analysis anfühlen! Wenn Mathe dich kurz staunen lässt, vergisst du den Trick garantiert nie wieder.",
          responseEmotion: "happy",
        },
        {
          id: "mir-ch-2b",
          label: "Bring mir das Quiz und den Abschlusstest – ich bin sowas von ready!",
          toneTag: "Selbstbewusst",
          responseText:
            "Oho, kampflustig! Na dann halt ich dich nicht länger auf – zeig mir, was du draufhast, mein Lieblings-Analysis-Profi… ähem, ich meinte natürlich Schüler!",
          responseEmotion: "happy",
        },
      ],
    },
  ],
  quizQuestions: [
    {
      id: "mir-q1",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt:
        "Welche Formel berechnet das Volumen eines **Rotationskörpers** bei Rotation von $f$ über $[a; b]$ um die $x$-Achse?",
      hint: "Jede Querschnittsscheibe ist ein Kreis mit Radius $r = f(x)$ und Fläche $\\pi r^2$.",
      options: [
        { id: "a", label: "A", text: "$V = \\int_a^b (f(x))^2\\,dx$" },
        { id: "b", label: "B", text: "$V = \\pi \\cdot \\int_a^b \\big(f(x)\\big)^2\\,dx$" },
        { id: "c", label: "C", text: "$V = 2\\pi \\cdot \\int_a^b f(x)\\,dx$" },
        { id: "d", label: "D", text: "$V = \\pi \\cdot \\left(\\int_a^b f(x)\\,dx\\right)^2$" },
      ],
      correctOptionId: "b",
      explanation: "Die Volumenformel lautet $V = \\pi \\int_a^b (f(x))^2\\,dx$ – mit $\\pi$ vor dem Integral und Quadrat im Integranden.",
    },
    {
      id: "mir-q2",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt: "Berechne den **Mittelwert** $\\bar{y}$ von $f(x) = 3x^2$ auf dem Intervall $[0; 2]$.",
      hint: "Berechne $\\int_0^2 3x^2\\,dx = 8$ und teile durch die Intervalllänge $b - a = 2$.",
      options: [
        { id: "a", label: "A", text: "$8$" },
        { id: "b", label: "B", text: "$4$" },
        { id: "c", label: "C", text: "$2$" },
        { id: "d", label: "D", text: "$6$" },
      ],
      correctOptionId: "b",
      explanation: "$\\bar{y} = \\frac{1}{2-0} \\int_0^2 3x^2\\,dx = \\frac{1}{2} \\cdot 8 = 4$.",
    },
    {
      id: "mir-q3",
      format: "true_false",
      difficulty: "Standard",
      prompt:
        "**Richtig oder Falsch?** Für das Rotationsvolumen darf man das Quadrat aus dem Integral herausziehen: $V = \\pi \\cdot \\left(\\int_a^b f(x)\\,dx\\right)^2$.",
      hint: "Prüfe kurz mit $f(x) = 1$ auf $[0; 2]$: links $2\\pi$, rechts $4\\pi$!",
      options: [
        { id: "a", label: "R", text: "Richtig – beide Ausdrücke sind gleich" },
        { id: "b", label: "F", text: "Falsch – $(f(x))^2$ muss zwingend im Integral stehen" },
      ],
      correctOptionId: "b",
      explanation: "Erst quadrieren, dann integrieren! Herausziehen des Quadrats liefert ein falsches Ergebnis.",
    },
    {
      id: "mir-q4",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt: "Welchen endlichen Wert besitzt das uneigentliche Integral $\\int_0^\\infty e^{-x}\\,dx$?",
      hint: "Bilde $\\lim_{z \\to \\infty} [-e^{-x}]_0^z = \\lim_{z \\to \\infty} (-e^{-z} + e^0)$.",
      options: [
        { id: "a", label: "A", text: "$0$" },
        { id: "b", label: "B", text: "$1$" },
        { id: "c", label: "C", text: "$e$" },
        { id: "d", label: "D", text: "$\\infty$ (divergiert)" },
      ],
      correctOptionId: "b",
      explanation: "Da $e^{-z} \\to 0$ für $z \\to \\infty$ und $e^0 = 1$ gilt, beträgt der Grenzwert exakt $1$.",
    },
    {
      id: "mir-q5",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt:
        "Welcher geometrische Körper entsteht, wenn die konstante Funktion $f(x) = r$ auf $[0; h]$ um die $x$-Achse rotiert?",
      hint: "Setze $f(x) = r$ in $V = \\pi \\int_0^h r^2\\,dx$ ein!",
      options: [
        { id: "a", label: "A", text: "Eine Kugel" },
        { id: "b", label: "B", text: "Ein Kegel" },
        { id: "c", label: "C", text: "Ein Zylinder mit $V = \\pi r^2 h$" },
        { id: "d", label: "D", text: "Eine Pyramide" },
      ],
      correctOptionId: "c",
      explanation: "$V = \\pi \\int_0^h r^2\\,dx = \\pi r^2 h$ – exakt die Volumenformel eines Kreiszylinders!",
    },
  ],
  calcTasks: [
    {
      id: "mir-c1",
      difficulty: "Basis",
      prompt:
        "Berechne den **Funktionsmittelwert** $\\bar{y}$ von $f(x) = 2x$ auf dem Intervall $[1; 5]$.",
      placeholder: "z. B. 6",
      hint: "Berechne $\\int_1^5 2x\\,dx = [x^2]_1^5 = 24$ und teile durch $5 - 1 = 4$.",
      expectedValue: 6,
      tolerance: 0.02,
      unitRequired: false,
      displayAnswer: "$\\bar{y} = 6$",
      explanation: "$\\bar{y} = \\frac{1}{5 - 1}\\big[x^2\\big]_1^5 = \\frac{25 - 1}{4} = \\frac{24}{4} = 6$.",
    },
    {
      id: "mir-c2",
      difficulty: "Standard",
      prompt:
        "Der Graph von $f(x) = \\sqrt{x}$ rotiert auf $[0; 4]$ um die $x$-Achse. Berechne das Volumen $V$ *(als `8*pi` / `8pi` oder gerundet `25,13`)* mit Einheit.",
      placeholder: "z. B. 8*pi oder 25,13",
      hint: "Quadriere zuerst: $(\\sqrt{x})^2 = x$. Integriere von $0$ bis $4$ und multipliziere mit $\\pi$.",
      expectedValue: 25.1327,
      tolerance: 0.05,
      acceptedAnswers: ["8*pi", "8pi", "25.13", "25,13"],
      acceptedUnits: ["VE", "ve"],
      unitOptions: ["VE", "FE", "LE", "m"],
      unitRequired: true,
      displayAnswer: "$8\\pi\\,\\text{VE} \\approx 25{,}13\\,\\text{VE}$",
      explanation: "$V = \\pi \\int_0^4 x\\,dx = \\pi \\big[\\frac{1}{2}x^2\\big]_0^4 = 8\\pi\\,\\text{VE} \\approx 25{,}13\\,\\text{VE}$.",
    },
    {
      id: "mir-c3",
      difficulty: "Standard",
      prompt:
        "Die Gerade $f(x) = x$ rotiert auf $[0; 3]$ um die $x$-Achse (Kegel). Berechne das Volumen $V$ *(als `9*pi` / `9pi` oder gerundet `28,27`)* mit Einheit.",
      placeholder: "z. B. 9*pi oder 28,27",
      hint: "Berechne $V = \\pi \\int_0^3 x^2\\,dx = \\pi \\big[\\frac{1}{3}x^3\\big]_0^3$.",
      expectedValue: 28.2743,
      tolerance: 0.05,
      acceptedAnswers: ["9*pi", "9pi", "28.27", "28,27"],
      acceptedUnits: ["VE", "ve"],
      unitOptions: ["VE", "FE", "LE", "m"],
      unitRequired: true,
      displayAnswer: "$9\\pi\\,\\text{VE} \\approx 28{,}27\\,\\text{VE}$",
      explanation: "$V = \\pi \\big[\\frac{1}{3}x^3\\big]_0^3 = \\pi \\cdot 9 = 9\\pi\\,\\text{VE} \\approx 28{,}27\\,\\text{VE}$.",
    },
    {
      id: "mir-c4",
      difficulty: "Anspruchsvoll",
      prompt:
        "Berechne den endlichen Wert des uneigentlichen Integrals $\\int_1^\\infty \\frac{1}{x^2}\\,dx$ mit passender Einheit.",
      placeholder: "z. B. 1",
      hint: "Mit $F(x) = -\\frac{1}{x}$ gilt $\\lim_{z \\to \\infty} \\left(-\\frac{1}{z} - (-\\frac{1}{1})\\right)$.",
      expectedValue: 1,
      tolerance: 0.01,
      acceptedUnits: ["FE", "fe"],
      unitOptions: ["FE", "VE", "LE", "m"],
      unitRequired: true,
      displayAnswer: "$1\\,\\text{FE}$",
      explanation: "$\\lim_{z \\to \\infty} \\left[-\\frac{1}{x}\\right]_1^z = \\lim_{z \\to \\infty} \\left(-\\frac{1}{z} + 1\\right) = 1\\,\\text{FE}$.",
    },
  ],
  bugHuntItems: [
    {
      id: "mir-bh1",
      difficulty: "Basis",
      title: "Rotationsvolumen eines Zylinders",
      problemStatement:
        "Die konstante Funktion $f(x) = 2$ rotiert auf $[0; 3]$ um die $x$-Achse. Berechne das Volumen.",
      lines: [
        { lineNumber: 1, label: "Quadrieren", content: "$(f(x))^2 = 2^2 = 4$" },
        { lineNumber: 2, label: "Volumen-Integral", content: "$V = \\int_0^3 4\\,dx = \\big[4x\\big]_0^3 = 12\\,\\text{VE}$" },
      ],
      buggyLineNumber: 2,
      hint: "Welcher berühmte Kreisfaktor gehört vor das Rotationsintegral?",
      correctionFormula: "V = \\pi \\int_0^3 4\\,dx = 12\\pi\\,\\text{VE} \\approx 37{,}70\\,\\text{VE}",
      explanation: "In Zeile 2 wurde der Faktor $\\pi$ aus $V = \\pi \\int_a^b (f(x))^2\\,dx$ vergessen!",
    },
    {
      id: "mir-bh2",
      difficulty: "Standard",
      title: "Falscher Nenner beim Mittelwert",
      problemStatement:
        "Bekannt ist $\\int_2^6 f(x)\\,dx = 20$. Gesucht ist der Mittelwert $\\bar{y}$ auf dem Intervall $[2; 6]$.",
      lines: [
        { lineNumber: 1, label: "Integralwert", content: "$\\int_2^6 f(x)\\,dx = 20$" },
        { lineNumber: 2, label: "Mittelwert", content: "$\\bar{y} = \\frac{1}{6} \\cdot 20 = \\frac{10}{3}$" },
      ],
      buggyLineNumber: 2,
      hint: "Wie breit ist das Intervall $[2; 6]$ wirklich ($b - a$)?",
      correctionFormula: "\\bar{y} = \\frac{1}{6 - 2} \\cdot 20 = \\frac{20}{4} = 5",
      explanation: "Es muss durch die Intervalllänge $b - a = 6 - 2 = 4$ geteilt werden, nicht durch $b = 6$!",
    },
    {
      id: "mir-bh3",
      difficulty: "Anspruchsvoll",
      title: "Quadrat außen statt innen",
      problemStatement:
        "Berechne das Rotationsvolumen für $f(x) = x$ auf $[0; 2]$ um die $x$-Achse.",
      lines: [
        { lineNumber: 1, label: "Integral von f", content: "$\\int_0^2 x\\,dx = \\big[\\frac{1}{2}x^2\\big]_0^2 = 2$" },
        { lineNumber: 2, label: "Volumen", content: "$V = \\pi \\cdot 2^2 = 4\\pi\\,\\text{VE}$" },
      ],
      buggyLineNumber: 2,
      hint: "Darf man erst integrieren und dann quadrieren, oder muss $(f(x))^2$ im Integral stehen?",
      correctionFormula: "V = \\pi \\int_0^2 x^2\\,dx = \\pi\\left[\\frac{1}{3}x^3\\right]_0^2 = \\frac{8}{3}\\pi\\,\\text{VE}",
      explanation: "Es muss $x^2$ integriert werden ($\\frac{8}{3}\\pi\\,\\text{VE}$), nicht das fertige Integral quadriert!",
    },
  ],
  speedDrillItems: [
    {
      id: "mir-sd-1",
      prompt: "Welcher Faktor steht immer vor dem Rotationsintegral?",
      options: [
        { id: "a", text: "$2$" },
        { id: "b", text: "$\\pi$" },
        { id: "c", text: "$2\\pi$" },
        { id: "d", text: "$\\frac{1}{2}$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mir-sd-2",
      prompt: "Faktor vor dem Integral beim Mittelwert auf $[a; b]$?",
      options: [
        { id: "a", text: "$\\frac{1}{b - a}$" },
        { id: "b", text: "$b - a$" },
        { id: "c", text: "$\\frac{1}{b}$" },
        { id: "d", text: "$\\frac{1}{a + b}$" },
      ],
      correctOptionId: "a",
    },
    {
      id: "mir-sd-3",
      prompt: "$(f(x))^2$ für $f(x) = \\sqrt{2x}$ ist:",
      options: [
        { id: "a", text: "$4x$" },
        { id: "b", text: "$2x^2$" },
        { id: "c", text: "$2x$" },
        { id: "d", text: "$\\sqrt{4x}$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mir-sd-4",
      prompt: "Mittelwert der Konstanten $f(x) = 5$ auf $[1; 9]$?",
      options: [
        { id: "a", text: "$40$" },
        { id: "b", text: "$5$" },
        { id: "c", text: "$8$" },
        { id: "d", text: "$\\frac{5}{8}$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mir-sd-5",
      prompt: "$\\int_0^\\infty e^{-x}\\,dx = ?$",
      options: [
        { id: "a", text: "$0$" },
        { id: "b", text: "$e$" },
        { id: "c", text: "$1$" },
        { id: "d", text: "$\\infty$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mir-sd-6",
      prompt: "Typische Einheit für ein Rotationsvolumen:",
      options: [
        { id: "a", text: "$\\text{LE}$" },
        { id: "b", text: "$\\text{FE}$" },
        { id: "c", text: "$\\text{VE}$" },
        { id: "d", text: "$\\text{m/s}$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mir-sd-7",
      prompt: "$\\lim_{z \\to \\infty} \\left(-\\frac{1}{z} + 1\\right) = ?$",
      options: [
        { id: "a", text: "$0$" },
        { id: "b", text: "$1$" },
        { id: "c", text: "$-1$" },
        { id: "d", text: "$\\infty$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mir-sd-8",
      prompt: "Rotation von $f(x) = x$ auf $[0; h]$ um die $x$-Achse ergibt einen:",
      options: [
        { id: "a", text: "Zylinder" },
        { id: "b", text: "Würfel" },
        { id: "c", text: "Kegel" },
        { id: "d", text: "Torus" },
      ],
      correctOptionId: "c",
    },
  ],
};
