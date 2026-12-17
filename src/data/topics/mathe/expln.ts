import { SORA_DEFAULT_DIALOGS } from "@/data/tutors";
import type { TopicData } from "@/types/learning";

export const MATHE_EXPLN_TOPIC: TopicData = {
  id: "mathe-analysis-expln",
  trackId: "analysis",
  levelId: "fortgeschritten",
  order: 2,
  topicArea: "Analysis",
  title: "Exponential- & Logarithmusfunktionen",
  subtitle:
    "Eulersche Zahl e, Ableitung von e^(g(x)), Exponentialgleichungen mit ln, Parameter & Ableitung des natürlichen Logarithmus.",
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
      id: "me-vn-1",
      emotion: "happy",
      dialogue:
        "Bühne frei für den unangefochtenen VIP der Analysis: **$f(x) = e^x$**! Mein Lieblings-Mathewitz dazu? ‚$e^x$ geht auf eine Party, steht aber nur in der Ecke – selbst wenn man sie ableitet, ändert sich nichts!‘ Okay, ich weiß, super nerdig – aber genau diese Eigenschaft rettet uns heute!",
      boardTitle: "1. Die Eulersche Zahl e & f(x) = e^x",
      clearBoard: true,
      boardContent: [
        {
          id: "meb-1",
          kind: "formula",
          label: "Eigenschaften von e^x",
          content:
            "e \\approx 2{,}71828, \\qquad (e^x)' = e^x, \\qquad e^x > 0 \\;\\text{ für alle } x \\in \\mathbb{R}",
          highlight: true,
        },
        {
          id: "meb-2",
          kind: "step",
          label: "Wichtige Graph-Merkmale",
          content:
            "Schnittpunkt mit der $y$-Achse bei $(0 \\mid 1)$, streng monoton steigend und **keine Nullstellen** ($y=0$ ist waagerechte Asymptote für $x \\to -\\infty$).",
        },
      ],
      choicePrompt: "Hand aufs Herz: Wie war der Mathe-Witz?",
      choices: [
        {
          id: "me-ch-0a",
          label: "Ehrlich? So trocken, dass er schon wieder gut war!",
          toneTag: "Charmant",
          responseText:
            "Ha! Endlich jemand mit Geschmack für feinen Analysis-Humor! Zur Belohnung gibt's jetzt den besten Trick beim Ableiten von $e^{g(x)}$.",
          responseEmotion: "happy",
        },
        {
          id: "me-ch-0b",
          label: "Bleib lieber beim Erklären, Sora – Stand-up wird eng!",
          toneTag: "Frech",
          responseText:
            "Pff, harter Kritiker! Na warte, mal sehen ob du beim nächsten Tafel-Check genauso schlagfertig bist!",
          responseEmotion: "strict",
        },
      ],
    },
    {
      id: "me-vn-2",
      emotion: "thinking",
      dialogue:
        "In Klausuren steckt fast immer ein Term im Exponenten – also $e^{g(x)}$. Der $e$-Term bleibt komplett erhalten, nur die innere Ableitung $g'(x)$ hüpft nach vorn. Und nach der Produktregel gilt meine goldene Regel: **immer sofort $e^{g(x)}$ ausklammern**!",
      boardContent: [
        {
          id: "meb-3",
          kind: "formula",
          label: "Kettenregel & Produktregel bei e-Funktionen",
          content:
            "\\big(e^{g(x)}\\big)' = g'(x) \\cdot e^{g(x)} \\qquad \\big(x \\cdot e^{kx}\\big)' = (1 + kx)\\cdot e^{kx}",
          highlight: true,
        },
      ],
      interaction: {
        kind: "quick_check",
        badge: "Tafel-Check · Satz vom Nullprodukt",
        prompt:
          "Gesucht ist die Nullstelle von $f'(x) = (1 + 2x) \\cdot e^{2x} = 0$. Welche Lösung stimmt?",
        options: [
          { id: "a", label: "A", text: "$x = -\\frac{1}{2}$" },
          {
            id: "b",
            label: "B",
            text: "$x = 0$ und $x = -\\frac{1}{2}$",
            wrongDialogue:
              "Stopp – setz mal $x = 0$ in $e^{2x}$ ein! $e^0 = 1$, niemals $0$ – der $e$-Term liefert keine Nullstelle!",
            wrongEmotion: "strict",
          },
          {
            id: "c",
            label: "C",
            text: "Gar keine Nullstelle",
            wrongDialogue:
              "Doch! $e^{2x}$ wird nie $0$, aber die kleine Klammer $(1 + 2x)$ davor kann sehr wohl $0$ werden!",
            wrongEmotion: "thinking",
          },
        ],
        correctOptionId: "a",
        correctDialogue:
          "Genau! Da $e^{2x} > 0$ niemals $0$ wird, bleibt nur $1 + 2x = 0 \\Rightarrow x = -\\frac{1}{2}$. Herrlich kurz!",
        correctEmotion: "happy",
      },
    },
    {
      id: "me-vn-3",
      emotion: "neutral",
      dialogue:
        "Um ein $x$ aus dem Exponenten herunterzuholen, rufen wir den **natürlichen Logarithmus $\\ln$** zur Hilfe. Kurz selbst testen direkt an der Tafel!",
      boardTitle: "2. Exponentialgleichungen & Umkehrfunktion ln(x)",
      clearBoard: true,
      boardContent: [
        {
          id: "meb-5",
          kind: "formula",
          label: "Auflösen & Rechenregeln",
          content:
            "e^x = b \\;\\Longleftrightarrow\\; x = \\ln(b) \\;\\;(b > 0), \\qquad \\ln(e^x) = x, \\qquad e^{\\ln(x)} = x",
          highlight: true,
        },
      ],
      interaction: {
        kind: "input",
        badge: "Mini-Eingabe · Gleichung lösen",
        prompt: "Löse $e^{2x} = e^6$ nach $x$ auf.",
        placeholder: "z. B. 3",
        hint: "Wende auf beiden Seiten $\\ln$ an: $2x = 6$!",
        answerSpec: {
          expectedValue: 3,
          tolerance: 0.01,
          unitRequired: false,
        },
        displayAnswer: "$x = 3$",
        correctDialogue:
          "Blitzsauber – $2x = 6 \\Rightarrow x = 3$! Wenn $e$ und $\\ln$ sich gegenseitig wegkürzen, fühlt sich das einfach gut an, oder?",
        correctEmotion: "happy",
        wrongDialogue:
          "Vergleiche einfach die Exponenten: $2x = 6$ – wie groß muss $x$ dann sein?",
        wrongEmotion: "thinking",
      },
    },
    {
      id: "me-vn-4",
      emotion: "thinking",
      dialogue:
        "Zum Schluss noch die Ableitung von $\\ln(g(x))$ selbst: **Ableitung oben, Klammer unten** – also $\\frac{g'(x)}{g(x)}$! Und denk an die Dominanz: $e^x$ schlägt im Unendlichen jede Potenz $x^n$.",
      boardContent: [
        {
          id: "meb-8",
          kind: "formula",
          label: "Natürlicher Logarithmus & Dominanz",
          content:
            "(\\ln x)' = \\frac{1}{x}, \\qquad \\big(\\ln(g(x))\\big)' = \\frac{g'(x)}{g(x)}, \\qquad \\lim_{x \\to \\infty} x^2 e^{-x} = 0",
          highlight: true,
        },
      ],
      choicePrompt: "Noch ein kurzes Beispiel vor dem Abschluss?",
      choices: [
        {
          id: "me-ch-2a",
          label: "„Ableitung oben, Klammer unten“ sitzt – her mit dem Quiz!",
          toneTag: "Ready",
          responseText:
            "Liebe dieses Tempo! Mit dem Spruch vergisst du die $\\ln$-Kettenregel garantiert nicht mehr.",
          responseEmotion: "happy",
        },
        {
          id: "me-ch-2b",
          label: "Zeig mir kurz noch ln(3x + 1) abgeleitet an der Tafel!",
          toneTag: "Gründlich",
          responseText:
            "Klar! Innen steht $3x + 1$, Ableitung ist $3$ – also steht da in einer einzigen Zeile $\\frac{3}{3x + 1}$!",
          responseEmotion: "happy",
          extraBoardBlock: {
            id: "meb-9-extra",
            kind: "formula",
            label: "Kurzbeispiel Kettenregel bei ln",
            content:
              "\\big(\\ln(3x + 1)\\big)' = \\frac{3}{3x + 1} \\quad \\left(x > -\\frac{1}{3}\\right)",
          },
        },
      ],
    },
    {
      id: "me-vn-5",
      emotion: "happy",
      dialogue:
        "Stark gemacht! $e^{g(x)}$ und $\\ln(x)$ gehören jetzt offiziell dir – schauen wir kurz aufs Fazit!",
      boardContent: [
        {
          id: "meb-10",
          kind: "heading",
          content: "e- und ln-Regeln gesichert – auf ins Quiz!",
        },
      ],
    },
  ],
  quizQuestions: [
    {
      id: "me-q1",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt: "Wie lautet die erste Ableitung $f'(x)$ der Funktion $f(x) = e^{-3x}$?",
      hint: "Wende $(e^{g(x)})' = g'(x) \\cdot e^{g(x)}$ mit $g(x) = -3x$ an.",
      options: [
        { id: "a", label: "A", text: "$e^{-3x}$" },
        { id: "b", label: "B", text: "$-3e^{-3x}$" },
        { id: "c", label: "C", text: "$-3x \\cdot e^{-3x}$" },
        { id: "d", label: "D", text: "$3e^{-3x}$" },
      ],
      correctOptionId: "b",
      explanation:
        "Die innere Ableitung von $g(x) = -3x$ ist $g'(x) = -3$. Also folgt $f'(x) = -3e^{-3x}$.",
    },
    {
      id: "me-q2",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt:
        "Leite $f(x) = x \\cdot e^x$ mit der Produktregel ab und klammere $e^x$ aus.",
      hint: "Setze $u(x) = x$ und $v(x) = e^x$ in $u'v + uv'$ ein.",
      options: [
        { id: "a", label: "A", text: "$f'(x) = e^x$" },
        { id: "b", label: "B", text: "$f'(x) = x \\cdot e^x$" },
        { id: "c", label: "C", text: "$f'(x) = (1 + x) \\cdot e^x$" },
        { id: "d", label: "D", text: "$f'(x) = (1 - x) \\cdot e^x$" },
      ],
      correctOptionId: "c",
      explanation:
        "$f'(x) = 1 \\cdot e^x + x \\cdot e^x = (1 + x)e^x$. Durch das Ausklammern lässt sich die Extremstelle $x = -1$ sofort ablesen!",
    },
    {
      id: "me-q3",
      format: "true_false",
      difficulty: "Basis",
      prompt:
        "**Richtig oder Falsch?** Die Exponentialgleichung $e^{2x} = -4$ besitzt genau eine reelle Lösung.",
      hint: "Welches Vorzeichen hat $e^{2x}$ für jede reelle Zahl $x$?",
      options: [
        { id: "a", label: "R", text: "Richtig – $x = \\frac{\\ln(-4)}{2}$" },
        { id: "b", label: "F", text: "Falsch – die Gleichung hat keine reelle Lösung" },
      ],
      correctOptionId: "b",
      explanation:
        "Da $e^{2x} > 0$ für alle $x \\in \\mathbb{R}$ gilt, kann $e^{2x}$ niemals negativ sein ($\\ln(-4)$ existiert in $\\mathbb{R}$ nicht).",
    },
    {
      id: "me-q4",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt:
        "Welche Aussage über die Funktion $f(x) = 3e^{-x} + 2$ ist für $x \\to +\\infty$ korrekt?",
      hint: "Überlege zuerst, wohin $e^{-x} = \\frac{1}{e^x}$ für große positive $x$ strebt.",
      options: [
        { id: "a", label: "A", text: "$f(x) \\to +\\infty$" },
        { id: "b", label: "B", text: "$f(x) \\to 0$" },
        { id: "c", label: "C", text: "$f(x) \\to 2$ (waagerechte Asymptote $y = 2$)" },
        { id: "d", label: "D", text: "$f(x) \\to 5$" },
      ],
      correctOptionId: "c",
      explanation:
        "Für $x \\to +\\infty$ geht $e^{-x} \\to 0$, also strebt $3e^{-x} + 2 \\to 3 \\cdot 0 + 2 = 2$.",
    },
    {
      id: "me-q5",
      format: "multiple_choice",
      difficulty: "Anspruchsvoll",
      prompt: "Wie lautet die Ableitung von $f(x) = \\ln(x^2 + 1)$?",
      hint: "Nutze $(\\ln(g(x)))' = \\frac{g'(x)}{g(x)}$ mit $g(x) = x^2 + 1$.",
      options: [
        { id: "a", label: "A", text: "$\\frac{1}{x^2 + 1}$" },
        { id: "b", label: "B", text: "$\\frac{2x}{x^2 + 1}$" },
        { id: "c", label: "C", text: "$\\frac{1}{2x}$" },
        { id: "d", label: "D", text: "$2x \\cdot \\ln(x^2 + 1)$" },
      ],
      correctOptionId: "b",
      explanation:
        "Die innere Funktion ist $g(x) = x^2 + 1$ mit $g'(x) = 2x$. Damit gilt $f'(x) = \\frac{g'(x)}{g(x)} = \\frac{2x}{x^2 + 1}$.",
    },
  ],
  calcTasks: [
    {
      id: "me-c1",
      difficulty: "Basis",
      prompt:
        "Bilde die Ableitung $f'(x)$ der Funktion $f(x) = e^{2x}$. *(Schreibweisen wie `2e^(2x)` oder `2e^2x` werden automatisch erkannt.)*",
      placeholder: "z. B. 2e^(2x)",
      hint: "Innere Ableitung $2$ vor den unveränderten Term $e^{2x}$ ziehen.",
      acceptedAnswers: ["2e^(2x)", "2e^2x", "2*e^(2x)", "2*e^2x"],
      unitRequired: false,
      displayAnswer: "$f'(x) = 2e^{2x}$",
      explanation: "Mit der Kettenregel ergibt sich $(e^{2x})' = 2 \\cdot e^{2x}$.",
    },
    {
      id: "me-c2",
      difficulty: "Basis",
      prompt: "Löse die Exponentialgleichung $e^{2x} = e^6$ nach $x$ auf.",
      placeholder: "z. B. 3",
      hint: "Wende $\\ln$ auf beide Seiten an (oder vergleiche direkt die Exponenten).",
      expectedValue: 3,
      tolerance: 0.01,
      unitRequired: false,
      displayAnswer: "$x = 3$",
      explanation: "Durch Exponentenvergleich (bzw. $\\ln$ auf beiden Seiten) gilt $2x = 6 \\Rightarrow x = 3$.",
    },
    {
      id: "me-c3",
      difficulty: "Standard",
      prompt:
        "Löse die Gleichung $2e^x - 10 = 0$ nach $x$ auf *(exakt als `ln(5)` oder auf 2 Nachkommastellen gerundet)*.",
      placeholder: "z. B. ln(5) oder 1,61",
      hint: "Addiere $10$, teile durch $2$ und wende anschließend $\\ln$ an.",
      expectedValue: 1.609438,
      tolerance: 0.02,
      acceptedAnswers: ["ln(5)", "ln5"],
      unitRequired: false,
      displayAnswer: "$x = \\ln(5) \\approx 1{,}61$",
      explanation: "$2e^x = 10 \\Rightarrow e^x = 5 \\Rightarrow x = \\ln(5) \\approx 1{,}61$.",
    },
    {
      id: "me-c4",
      difficulty: "Standard",
      prompt:
        "Berechne die Steigung $f'(2)$ der Funktion $f(x) = \\ln(x)$ an der Stelle $x = 2$ *(als Bruch `1/2` oder Dezimalzahl `0,5`)*.",
      placeholder: "z. B. 1/2 oder 0,5",
      hint: "Nutze $(\\ln(x))' = \\frac{1}{x}$ und setze $x = 2$ ein.",
      expectedValue: 0.5,
      tolerance: 0.01,
      acceptedAnswers: ["1/2", "0.5", "0,5"],
      unitRequired: false,
      displayAnswer: "$f'(2) = \\frac{1}{2} = 0{,}5$",
      explanation: "Da $f'(x) = \\frac{1}{x}$ gilt, beträgt die Steigung bei $x = 2$ genau $f'(2) = \\frac{1}{2} = 0{,}5$.",
    },
  ],
  bugHuntItems: [
    {
      id: "me-bh1",
      difficulty: "Basis",
      title: "Ableitung von e^(x²)",
      problemStatement: "Gesucht ist die erste Ableitung von $f(x) = e^{x^2}$.",
      lines: [
        { lineNumber: 1, label: "Innere Funktion", content: "Exponent als innere Funktion: $g(x) = x^2$" },
        { lineNumber: 2, label: "Innere Ableitung", content: "$g'(x) = 2x$" },
        { lineNumber: 3, label: "Ableitung f'(x)", content: "$f'(x) = e^{2x}$" },
      ],
      buggyLineNumber: 3,
      hint: "Bleibt der ursprüngliche Exponent $x^2$ beim Ableiten von $e^{g(x)}$ stehen?",
      correctionFormula: "f'(x) = g'(x) \\cdot e^{g(x)} = 2x \\cdot e^{x^2}",
      explanation:
        "In Zeile 3 wurde der Exponent einfach durch $g'(x)$ ersetzt! Bei $(e^{g(x)})'$ bleibt $e^{g(x)}$ unverändert stehen und $g'(x)$ kommt als Faktor davor.",
    },
    {
      id: "me-bh2",
      difficulty: "Standard",
      title: "Nullstellen mit Satz vom Nullprodukt",
      problemStatement: "Bestimme alle Nullstellen von $f(x) = (x - 3) \\cdot e^{2x}$.",
      lines: [
        { lineNumber: 1, label: "Ansatz", content: "$(x - 3) \\cdot e^{2x} = 0$" },
        { lineNumber: 2, label: "Nullprodukt", content: "$x - 3 = 0 \\quad \\text{oder} \\quad e^{2x} = 0$" },
        { lineNumber: 3, label: "2. Faktor", content: "$e^{2x} = 0 \\;\\Longrightarrow\\; x_2 = 0$" },
        { lineNumber: 4, label: "1. Faktor", content: "$x - 3 = 0 \\;\\Longrightarrow\\; x_1 = 3$" },
      ],
      buggyLineNumber: 3,
      hint: "Prüfe Zeile 3 durch Einsetzen: Welchen Wert hat $e^{2 \\cdot 0} = e^0$?",
      correctionFormula: "e^{2x} > 0 \\text{ für alle } x \\in \\mathbb{R} \\;\\Longrightarrow\\; \\text{einzige Nullstelle } x = 3",
      explanation:
        "$e^0 = 1 \\neq 0$! Der Faktor $e^{2x}$ ist stets echt positiv und liefert niemals eine Nullstelle.",
    },
    {
      id: "me-bh3",
      difficulty: "Standard",
      title: "Exponentialgleichung auflösen",
      problemStatement: "Löse die Gleichung $e^x + e^x = 10$ nach $x$ auf.",
      lines: [
        { lineNumber: 1, label: "Zusammenfassen", content: "$2 \\cdot e^x = 10$" },
        { lineNumber: 2, label: "Isolieren", content: "$e^x = 5$" },
        { lineNumber: 3, label: "Nach x auflösen", content: "$x = \\frac{5}{e} \\approx 1{,}84$" },
      ],
      buggyLineNumber: 3,
      hint: "Steht $x$ als Faktor neben $e$ oder im Exponenten?",
      correctionFormula: "e^x = 5 \\;\\xrightarrow{\\ln}\\; x = \\ln(5) \\approx 1{,}61",
      explanation:
        "In Zeile 3 wurde durch $e$ geteilt, als stünde dort $e \\cdot x = 5$. Um $x$ aus dem Exponenten zu lösen, muss der natürliche Logarithmus $\\ln$ angewendet werden!",
    },
  ],
  speedDrillItems: [
    {
      id: "me-sd-1",
      prompt: "$\\ln(e^5) = ?$",
      options: [
        { id: "a", text: "$5$" },
        { id: "b", text: "$e^5$" },
        { id: "c", text: "$5e$" },
        { id: "d", text: "$1$" },
      ],
      correctOptionId: "a",
    },
    {
      id: "me-sd-2",
      prompt: "$\\ln(1) = ?$",
      options: [
        { id: "a", text: "$1$" },
        { id: "b", text: "$0$" },
        { id: "c", text: "$e$" },
        { id: "d", text: "nicht definiert" },
      ],
      correctOptionId: "b",
    },
    {
      id: "me-sd-3",
      prompt: "$e^0 = ?$",
      options: [
        { id: "a", text: "$0$" },
        { id: "b", text: "$e$" },
        { id: "c", text: "$1$" },
        { id: "d", text: "$-1$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "me-sd-4",
      prompt: "$(e^{4x})' = ?$",
      options: [
        { id: "a", text: "$e^{4x}$" },
        { id: "b", text: "$4e^{4x}$" },
        { id: "c", text: "$4e^{3x}$" },
        { id: "d", text: "$\\frac{1}{4}e^{4x}$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "me-sd-5",
      prompt: "$(\\ln(x))' = ?$",
      options: [
        { id: "a", text: "$\\frac{1}{x}$" },
        { id: "b", text: "$e^x$" },
        { id: "c", text: "$x$" },
        { id: "d", text: "$-\\frac{1}{x^2}$" },
      ],
      correctOptionId: "a",
    },
    {
      id: "me-sd-6",
      prompt: "$e^{\\ln(7)} = ?$",
      options: [
        { id: "a", text: "$\\ln(7)$" },
        { id: "b", text: "$e^7$" },
        { id: "c", text: "$7$" },
        { id: "d", text: "$1$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "me-sd-7",
      prompt: "$\\ln(e) = ?$",
      options: [
        { id: "a", text: "$0$" },
        { id: "b", text: "$e$" },
        { id: "c", text: "$2{,}72$" },
        { id: "d", text: "$1$" },
      ],
      correctOptionId: "d",
    },
    {
      id: "me-sd-8",
      prompt: "Wie viele Nullstellen hat $f(x) = e^x + 1$?",
      options: [
        { id: "a", text: "$0$" },
        { id: "b", text: "$1$" },
        { id: "c", text: "$2$" },
        { id: "d", text: "unendlich viele" },
      ],
      correctOptionId: "a",
    },
    {
      id: "me-sd-9",
      prompt: "$\\lim_{x \\to -\\infty} e^x = ?$",
      options: [
        { id: "a", text: "$-\\infty$" },
        { id: "b", text: "$1$" },
        { id: "c", text: "$0$" },
        { id: "d", text: "$+\\infty$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "me-sd-10",
      prompt: "$(\\ln(2x))' = ?$",
      options: [
        { id: "a", text: "$\\frac{2}{x}$" },
        { id: "b", text: "$\\frac{1}{2x}$" },
        { id: "c", text: "$\\frac{1}{x}$" },
        { id: "d", text: "$2\\ln(x)$" },
      ],
      correctOptionId: "c",
    },
  ],
};
