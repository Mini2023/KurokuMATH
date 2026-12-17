import { SORA_DEFAULT_DIALOGS } from "@/data/tutors";
import type { TopicData } from "@/types/learning";

export const MATHE_INT_FLAECHEN: TopicData = {
  id: "mathe-int-flaechen",
  trackId: "analysis",
  levelId: "fortgeschritten",
  chapterId: "mathe-analysis-integral",
  order: 3,
  topicArea: "Analysis",
  title: "Flächeninhalt & Orientierte Flächen",
  subtitle:
    "Integralwert vs. echter Flächeninhalt, Nullstellen-Splitting mit Beträgen und Fläche zwischen zwei Graphen.",
  playable: true,
  modulesMeta: {
    vn: { difficulty: "Einstieg", durationMinutes: 5, xpReward: 80 },
    quiz: { difficulty: "Basis", durationMinutes: 4, xpReward: 90 },
    calc: { difficulty: "Profi", durationMinutes: 8, xpReward: 130 },
    bughunt: { difficulty: "Anspruchsvoll", durationMinutes: 6, xpReward: 120 },
    drill: { difficulty: "Sprint 60s", durationMinutes: 1, xpReward: 100 },
  },
  storyMeta: {
    episodeTitle: "Wenn Flächen plötzlich Null ergeben",
    intro:
      "Warum lügt ein einfaches Integral bei Nullstellen im Intervall? Gemeinsam mit Sora trennst du orientierte Bilanz von echtem Flächeninhalt und Differenzfunktionen.",
  },
  bond_level_dialogs: SORA_DEFAULT_DIALOGS,
  vnSteps: [
    {
      id: "mif-vn-1",
      emotion: "strict",
      dialogue:
        "Achtung – jetzt kommt der Plot-Twist der Integralrechnung! Ein normales bestimmtes Integral rechnet nur die **orientierte Bilanz**: Alles unterhalb der $x$-Achse zählt negativ. Bei $f(x) = 2x - 2$ auf $[0; 2]$ heben sich $-1$ und $+1$ glatt zu $0$ weg – obwohl du eindeutig zwei Dreiecke siehst!",
      boardTitle: "1. Orientierte Bilanz vs. Echter Flächeninhalt",
      clearBoard: true,
      boardContent: [
        {
          id: "mifb-1",
          kind: "sketch",
          label: "Geometrische Bedeutung des Vorzeichens",
          content:
            "$f(x) > 0$ (oberhalb $x$-Achse): **positiver** Beitrag $(+)$  |  $f(x) < 0$ (unterhalb $x$-Achse): **negativer** Beitrag $(-)$  →  $\\int_0^2 (2x-2)\\,dx = -1 + 1 = 0$, aber echter Flächeninhalt $A = |-1| + |+1| = 2\\,\\text{FE}$!",
        },
      ],
      choicePrompt: "Kurzer Realitäts-Check:",
      choices: [
        {
          id: "mif-ch-1a",
          label: "Klassische Klausur-Falle – gut, dass du mir den Trick direkt verrätst!",
          toneTag: "Aufmerksam",
          responseText:
            "Haha, genau deshalb sitzen wir ja hier! Einmal gesehen, nie wieder drauf reingefallen – versprochen!",
          responseEmotion: "happy",
        },
        {
          id: "mif-ch-1b",
          label: "Moment – wie kann ein Integral null sein, wenn da offensichtlich Fläche ist?!",
          toneTag: "Ehrlich",
          responseText:
            "Super Frage! Denk an ein Konto: Erst $1\\,\\text{Euro}$ abheben ($-1$), dann $1\\,\\text{Euro}$ einzahlen ($+1$) – Bilanz ist $0$, aber bewegt hast du insgesamt $2\\,\\text{Euro}$. Genau das ist der Unterschied zwischen Integralwert und echtem Flächeninhalt!",
          responseEmotion: "happy",
        },
      ],
    },
    {
      id: "mif-vn-2",
      emotion: "thinking",
      dialogue:
        "Wenn nach dem **echten Flächeninhalt** gefragt ist, darfst du niemals blind über eine Nullstelle drüberintegrieren! Erst Nullstellen suchen, dann splitten, dann Beträge addieren. Teste dein Auge gleich mal am nächsten Intervall!",
      boardContent: [
        {
          id: "mifb-2",
          kind: "formula",
          label: "Flächeninhalt mit Nullstelle x_0 ∈ (a; b)",
          content:
            "A = \\left|\\int_a^{x_0} f(x)\\,dx\\right| + \\left|\\int_{x_0}^b f(x)\\,dx\\right|",
          highlight: true,
        },
        {
          id: "mifb-3",
          kind: "merksatz",
          label: "3-Schritte-Rezept",
          content:
            "**1.** Nullstellen $f(x)=0$ im Intervall $[a; b]$ suchen → **2.** Intervall an jeder Nullstelle teilen → **3.** Teilintegrale einzeln berechnen & **Beträge addieren**!",
        },
      ],
      interaction: {
        kind: "quick_check",
        badge: "Tafel-Check · Nullstellen-Radar",
        prompt:
          "Gesucht ist der echte Flächeninhalt von $f(x) = x^2 - 1$ auf $[0; 2]$. Wo musst du das Intervall splitten?",
        options: [
          {
            id: "a",
            label: "A",
            text: "Gar nicht – kein Vorzeichenwechsel",
            wrongDialogue:
              "Oha, schau kurz auf $f(0) = -1$ und $f(2) = 3$: Der Graph klettert mitten im Intervall über die $x$-Achse!",
            wrongEmotion: "strict",
          },
          { id: "b", label: "B", text: "Bei $x_0 = 1$" },
          {
            id: "c",
            label: "C",
            text: "Bei $x_0 = -1$ und $x_0 = 1$",
            wrongDialogue:
              "Gute Rechnung, aber schau aufs Intervall $[0; 2]$: $x_0 = -1$ liegt links draußen und interessiert uns hier gar nicht!",
            wrongEmotion: "thinking",
          },
        ],
        correctOptionId: "b",
        correctDialogue:
          "Adlerauge! Nur $x_0 = 1$ liegt im Inneren von $[0; 2]$ – du lässt dich nicht einmal von der überflüssigen Nullstelle $-1$ ködern!",
        correctEmotion: "happy",
      },
    },
    {
      id: "mif-vn-3",
      emotion: "strict",
      dialogue:
        "Jetzt ein echter Klassiker aus Klausuren, über den ich immer leicht schmunzeln muss: Finde den Fehler in dieser Flächenberechnung an der Tafel!",
      boardTitle: "2. Fehlerjagd & Fläche zwischen zwei Graphen",
      clearBoard: true,
      boardContent: [],
      interaction: {
        kind: "board_click",
        badge: "Tafel-Klick · Mini-Bug-Hunt",
        prompt:
          "Berechne den echten Flächeninhalt zwischen $f(x) = -2x$ und der $x$-Achse auf $[0; 3]$. Klick die faule Zeile an!",
        lines: [
          {
            id: "mif-bc-1",
            lineNumber: 1,
            label: "Nullstellen-Check",
            content: "$f(x) = -2x = 0 \\Rightarrow x_0 = 0$ (liegt am Rand, nicht im Inneren von $(0; 3)$)",
            wrongDialogue:
              "Zeile 1 ist tipptopp! Da $x_0 = 0$ nur der linke Rand ist, müssen wir gar nicht splitten.",
            wrongEmotion: "thinking",
          },
          {
            id: "mif-bc-2",
            lineNumber: 2,
            label: "Bestimmtes Integral",
            content: "$\\int_0^3 (-2x)\\,dx = \\big[-x^2\\big]_0^3 = -9 - 0 = -9$",
            wrongDialogue:
              "Der reine Integralwert $-9$ stimmt sogar! Schau mal eine Zeile tiefer, was da als *Flächeninhalt* verkauft wird…",
            wrongEmotion: "thinking",
          },
          {
            id: "mif-bc-3",
            lineNumber: 3,
            label: "Antwort",
            content: "Der eingeschlossene Flächeninhalt beträgt $A = -9\\,\\text{FE}$.",
          },
        ],
        targetLineNumber: 3,
        correctionLabel: "Mit Betragsstrichen",
        correctionLatex: "A = \\left|\\int_0^3 (-2x)\\,dx\\right| = |-9| = 9\\,\\text{FE}",
        correctDialogue:
          "Ha, sofort geschnappt! Ein Zimmer mit $-9\\,\\text{m}^2$ wäre zwar cool für Science-Fiction, aber in der Analysis retten immer die Betragsstriche: $A = 9\\,\\text{FE}$!",
        correctEmotion: "happy",
        wrongDialogue: "Diese Zeile ist noch okay – prüf mal, ob ein geometrischer Flächeninhalt negativ sein darf!",
        wrongEmotion: "thinking",
      },
    },
    {
      id: "mif-vn-4",
      emotion: "happy",
      dialogue:
        "Und jetzt mein Favorit: die **Fläche zwischen zwei Graphen** $f$ und $g$! Statt zwei Integrale getrennt zu rechnen, ziehst du sie direkt zusammen zur **Differenzfunktion** $d(x) = f(x) - g(x)$. Ihre Nullstellen sind exakt die Schnittstellen – probier's für Parabel und Gerade!",
      boardContent: [
        {
          id: "mifb-4",
          kind: "formula",
          label: "Differenzfunktion & Schnittstellen",
          content:
            "f(x) = g(x) \\;\\Longrightarrow\\; x_1, x_2, \\qquad A = \\left|\\int_{x_1}^{x_2} \\big(f(x) - g(x)\\big)\\,dx\\right|",
          highlight: true,
        },
      ],
      interaction: {
        kind: "input",
        badge: "Mini-Eingabe · Schnittstelle finden",
        prompt:
          "Die Parabel $f(x) = x^2$ und die Gerade $g(x) = 2x$ schneiden sich bei $x_1 = 0$ und einer zweiten Stelle $x_2 > 0$. Wie groß ist $x_2$?",
        placeholder: "z. B. 2",
        hint: "Setze $x^2 = 2x$, bringe alles auf eine Seite ($x^2 - 2x = 0$) und klammere $x$ aus: $x(x - 2) = 0$.",
        answerSpec: {
          expectedValue: 2,
          tolerance: 0.01,
          unitRequired: false,
        },
        displayAnswer: "$x_2 = 2$ (und damit $A = \\left|\\int_0^2 (2x - x^2)\\,dx\\right| = \\frac{4}{3}\\,\\text{FE}$)",
        correctDialogue:
          "Punktlandung auf $x_2 = 2$! Und zwischen $0$ und $2$ spuckt die Differenzfunktion sauber $\\frac{4}{3}\\,\\text{FE}$ aus.",
        correctEmotion: "happy",
        wrongDialogue:
          "Noch nicht ganz – löse $x^2 - 2x = 0$ durch Ausklammern von $x$! Welcher positive Wert macht $x - 2 = 0$?",
        wrongEmotion: "thinking",
      },
    },
    {
      id: "mif-vn-5",
      emotion: "neutral",
      dialogue:
        "Ein letzter Geheimtrick, bevor wir ins Quiz hüpfen: Viele grübeln ewig, ob oben nun $f(x)$ oder $g(x)$ liegt – dabei gibt es ein herrlich entspanntes Sicherheitsnetz!",
      boardTitle: "3. Das Betrags-Sicherheitsnetz",
      clearBoard: true,
      boardContent: [
        {
          id: "mifb-6",
          kind: "formula",
          label: "Beispiel komplett gerechnet",
          content:
            "A = \\left|\\int_0^2 (2x - x^2)\\,dx\\right| = \\left|\\Big[x^2 - \\frac{1}{3}x^3\\Big]_0^2\\right| = \\frac{4}{3}\\,\\text{FE}",
        },
      ],
      choicePrompt: "Wie gehst du mit f − g vs. g − f um?",
      choices: [
        {
          id: "mif-ch-2a",
          label: "Easy – solange Betragsstriche drum sind, ist die Reihenfolge egal!",
          toneTag: "Profi-Vibe",
          responseText:
            "Warte mal… hast du gerade meinen eigenen Merksatz vorweggenommen?! Okay, ich bin minimal sprachlos – exakt richtig!",
          responseEmotion: "happy",
          extraBoardBlock: {
            id: "mifb-6-extra-a",
            kind: "merksatz",
            label: "Betragsstriche = Sicherheitsnetz",
            content:
              "Zwischen zwei benachbarten Schnittstellen gilt immer $\\left|\\int_{x_1}^{x_2} (f-g)\\,dx\\right| = \\left|\\int_{x_1}^{x_2} (g-f)\\,dx\\right|$!",
          },
        },
        {
          id: "mif-ch-2b",
          label: "Hilf mir kurz: Was passiert, wenn ich f − g statt g − f rechne?",
          toneTag: "Neugierig",
          responseText:
            "Absolut nichts Schlimmes! Du kriegst einfach $-\\frac{4}{3}$ statt $+\\frac{4}{3}$ – und deine Betragsstriche bügeln das Vorzeichen sofort glatt zu $\\frac{4}{3}\\,\\text{FE}$!",
          responseEmotion: "happy",
          extraBoardBlock: {
            id: "mifb-6-extra-b",
            kind: "merksatz",
            label: "Betragsstriche = Sicherheitsnetz",
            content:
              "Zwischen zwei benachbarten Schnittstellen ist die Reihenfolge dank Betragsstrichen egal – nur bei **mehr als 2 Schnittstellen** musst du dazwischen wieder splitten!",
          },
        },
      ],
    },
    {
      id: "mif-vn-6",
      emotion: "happy",
      dialogue:
        "Boom! Orientierte Bilanz, Nullstellen-Splitting und Differenzfunktion sitzen – schauen wir uns dein Fazit an!",
      boardContent: [
        {
          id: "mifb-7",
          kind: "heading",
          content: "Flächenberechnung im Griff – auf ins Quiz!",
        },
      ],
    },
  ],
  quizQuestions: [
    {
      id: "mif-q1",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt: "Welchen Wert hat die **orientierte Flächenbilanz** $\\int_{-2}^2 x\\,dx$?",
      hint: "Vergleiche das Dreieck links ($x < 0$) mit dem Dreieck rechts ($x > 0$).",
      options: [
        { id: "a", label: "A", text: "$4$" },
        { id: "b", label: "B", text: "$2$" },
        { id: "c", label: "C", text: "$0$" },
        { id: "d", label: "D", text: "$-4$" },
      ],
      correctOptionId: "c",
      explanation: "Die negative Teilfläche ($-2$) und positive Teilfläche ($+2$) heben sich zu $0$ auf.",
    },
    {
      id: "mif-q2",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt:
        "Welchen **echten Flächeninhalt** schließt $f(x) = x$ mit der $x$-Achse auf $[-2; 2]$ ein?",
      hint: "Teile an der Nullstelle $x_0 = 0$ auf und addiere die Beträge!",
      options: [
        { id: "a", label: "A", text: "$0\\,\\text{FE}$" },
        { id: "b", label: "B", text: "$2\\,\\text{FE}$" },
        { id: "c", label: "C", text: "$4\\,\\text{FE}$" },
        { id: "d", label: "D", text: "$8\\,\\text{FE}$" },
      ],
      correctOptionId: "c",
      explanation: "$A = \\left|\\int_{-2}^0 x\\,dx\\right| + \\left|\\int_0^2 x\\,dx\\right| = |-2| + |+2| = 4\\,\\text{FE}$.",
    },
    {
      id: "mif-q3",
      format: "true_false",
      difficulty: "Basis",
      prompt:
        "**Richtig oder Falsch?** Um die vollständig eingeschlossene Fläche zwischen zwei Graphen $f$ und $g$ zu bestimmen, sucht man zuerst die Schnittstellen durch $f(x) = g(x)$.",
      hint: "Was bilden die Schnittstellen für das Integral der Differenzfunktion?",
      options: [
        { id: "a", label: "R", text: "Richtig – sie liefern die Integrationsgrenzen" },
        { id: "b", label: "F", text: "Falsch – man nimmt immer die Nullstellen von $f$" },
      ],
      correctOptionId: "a",
      explanation: "Die Schnittstellen $f(x) = g(x)$ sind die Nullstellen von $d(x) = f(x) - g(x)$ und bilden die Grenzen.",
    },
    {
      id: "mif-q4",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt:
        "Für den echten Flächeninhalt zwischen $f(x) = x^2 - 1$ und der $x$-Achse auf $[0; 2]$: An welcher Stelle muss das Intervall aufgeteilt werden?",
      hint: "Löse $x^2 - 1 = 0$ und prüfe, welche Lösung in $(0; 2)$ liegt.",
      options: [
        { id: "a", label: "A", text: "Gar nicht – $f$ hat keine Nullstelle in $[0; 2]$" },
        { id: "b", label: "B", text: "Bei $x_0 = 1$" },
        { id: "c", label: "C", text: "Bei $x_0 = -1$ und $x_0 = 1$" },
        { id: "d", label: "D", text: "Bei $x_0 = 0$" },
      ],
      correctOptionId: "b",
      explanation: "Nur die Nullstelle $x_0 = 1$ liegt im Inneren von $[0; 2]$ ($x = -1$ liegt außerhalb).",
    },
    {
      id: "mif-q5",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt:
        "Zwei Graphen $f$ und $g$ schneiden sich nur bei $x = 0$ und $x = 3$. Welcher Ansatz berechnet die eingeschlossene Fläche zuverlässig?",
      hint: "Betragsstriche sichern das positive Vorzeichen unabhängig davon, welcher Graph oben liegt.",
      options: [
        { id: "a", label: "A", text: "$A = \\int_0^3 f(x)\\,dx + \\int_0^3 g(x)\\,dx$" },
        { id: "b", label: "B", text: "$A = \\left|\\int_0^3 \\big(f(x) - g(x)\\big)\\,dx\\right|$" },
        { id: "c", label: "C", text: "$A = \\int_0^3 f(x) \\cdot g(x)\\,dx$" },
        { id: "d", label: "D", text: "$A = f(3) - g(0)$" },
      ],
      correctOptionId: "b",
      explanation: "Da zwischen $0$ und $3$ keine weitere Schnittstelle liegt, ergibt $\\left|\\int_0^3 (f(x)-g(x))\\,dx\\right|$ direkt die Fläche.",
    },
  ],
  calcTasks: [
    {
      id: "mif-c1",
      difficulty: "Basis",
      prompt:
        "Berechne den **echten Flächeninhalt** $A$ zwischen $f(x) = 2x - 2$ und der $x$-Achse auf $[0; 2]$ mit Einheit.",
      placeholder: "z. B. 2",
      hint: "Nullstelle bei $x_0 = 1$: Bilde $\\left|\\int_0^1 (2x-2)\\,dx\\right| + \\left|\\int_1^2 (2x-2)\\,dx\\right|$.",
      expectedValue: 2,
      tolerance: 0.02,
      acceptedUnits: ["FE", "fe"],
      unitOptions: ["FE", "LE", "VE", "m"],
      unitRequired: true,
      displayAnswer: "$2\\,\\text{FE}$",
      explanation: "$|-1| + |+1| = 2\\,\\text{FE}$.",
    },
    {
      id: "mif-c2",
      difficulty: "Basis",
      prompt:
        "Berechne den **echten Flächeninhalt** zwischen $f(x) = x$ und der $x$-Achse auf dem Intervall $[-2; 2]$ mit Einheit.",
      placeholder: "z. B. 4",
      hint: "Nullstelle $x_0 = 0$: addiere beide Dreiecksflächen links und rechts.",
      expectedValue: 4,
      tolerance: 0.02,
      acceptedUnits: ["FE", "fe"],
      unitOptions: ["FE", "LE", "VE", "m"],
      unitRequired: true,
      displayAnswer: "$4\\,\\text{FE}$",
      explanation: "$\\left|\\int_{-2}^0 x\\,dx\\right| + \\left|\\int_0^2 x\\,dx\\right| = |-2| + |+2| = 4\\,\\text{FE}$.",
    },
    {
      id: "mif-c3",
      difficulty: "Standard",
      prompt:
        "Die Graphen von $f(x) = x^2$ und $g(x) = 2x$ schließen eine Fläche ein. Berechne ihren Flächeninhalt $A$ *(als Bruch `4/3` oder gerundet `1,33`)* mit Einheit.",
      placeholder: "z. B. 4/3 oder 1,33",
      hint: "Schnittstellen $x_1 = 0$ und $x_2 = 2$; integriere $2x - x^2$ von $0$ bis $2$.",
      expectedValue: 1.3333,
      tolerance: 0.02,
      acceptedAnswers: ["4/3", "1.33", "1,33"],
      acceptedUnits: ["FE", "fe"],
      unitOptions: ["FE", "LE", "VE", "m²"],
      unitRequired: true,
      displayAnswer: "$\\frac{4}{3}\\,\\text{FE} \\approx 1{,}33\\,\\text{FE}$",
      explanation: "$\\int_0^2 (2x - x^2)\\,dx = \\big[x^2 - \\frac{1}{3}x^3\\big]_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}\\,\\text{FE}$.",
    },
    {
      id: "mif-c4",
      difficulty: "Anspruchsvoll",
      prompt:
        "Berechne die von der Parabel $f(x) = -x^2 + 4$ und der $x$-Achse vollständig eingeschlossene Fläche $A$ *(als Bruch `32/3` oder gerundet `10,67`)* mit Einheit.",
      placeholder: "z. B. 32/3 oder 10,67",
      hint: "Nullstellen $x_1 = -2$ und $x_2 = 2$; integriere $-x^2 + 4$ auf $[-2; 2]$.",
      expectedValue: 10.6667,
      tolerance: 0.03,
      acceptedAnswers: ["32/3", "10.67", "10,67"],
      acceptedUnits: ["FE", "fe"],
      unitOptions: ["FE", "LE", "VE", "m²"],
      unitRequired: true,
      displayAnswer: "$\\frac{32}{3}\\,\\text{FE} \\approx 10{,}67\\,\\text{FE}$",
      explanation:
        "$\\int_{-2}^2 (-x^2 + 4)\\,dx = \\big[-\\frac{1}{3}x^3 + 4x\\big]_{-2}^2 = \\frac{16}{3} - (-\\frac{16}{3}) = \\frac{32}{3}\\,\\text{FE}$.",
    },
  ],
  bugHuntItems: [
    {
      id: "mif-bh1",
      difficulty: "Anspruchsvoll",
      title: "Nullstelle im Intervall übersehen",
      problemStatement:
        "Berechne den **echten Flächeninhalt** zwischen $f(x) = x^2 - 1$ und der $x$-Achse auf $[0; 2]$.",
      lines: [
        { lineNumber: 1, label: "Aufgabe", content: "Flächeninhalt von $f(x) = x^2 - 1$ auf $[0; 2]$ bestimmen" },
        { lineNumber: 2, label: "Integration", content: "$A = \\left|\\int_0^2 (x^2 - 1)\\,dx\\right| = \\left|\\big[\\frac{1}{3}x^3 - x\\big]_0^2\\right| = \\frac{2}{3}\\,\\text{FE}$" },
        { lineNumber: 3, label: "Antwort", content: "Flächeninhalt beträgt $\\frac{2}{3}\\,\\text{FE}$" },
      ],
      buggyLineNumber: 2,
      hint: "Wechselt $f(x) = x^2 - 1$ innerhalb von $[0; 2]$ das Vorzeichen?",
      correctionFormula:
        "A = \\left|\\int_0^1 (x^2-1)\\,dx\\right| + \\left|\\int_1^2 (x^2-1)\\,dx\\right| = \\left|-\\frac{2}{3}\\right| + \\left|\\frac{4}{3}\\right| = 2\\,\\text{FE}",
      explanation:
        "In Zeile 2 wurde über die Nullstelle $x_0 = 1$ hinweg integriert! Durch Splitten an $x_0 = 1$ erhält man korrekt $2\\,\\text{FE}$.",
    },
    {
      id: "mif-bh2",
      difficulty: "Standard",
      title: "Klammerfehler bei der Differenzfunktion",
      problemStatement:
        "Bilde die Differenzfunktion $d(x) = f(x) - g(x)$ für $f(x) = 3x$ und $g(x) = x^2 + 2$.",
      lines: [
        { lineNumber: 1, label: "Ansatz", content: "$d(x) = f(x) - g(x)$" },
        { lineNumber: 2, label: "Einsetzen", content: "$d(x) = 3x - x^2 + 2$" },
        { lineNumber: 3, label: "Nächster Schritt", content: "Schnittstellen über $d(x) = 0$ bestimmen" },
      ],
      buggyLineNumber: 2,
      hint: "Wurde beim Abziehen von $g(x) = x^2 + 2$ eine Klammer gesetzt?",
      correctionFormula: "d(x) = 3x - (x^2 + 2) = -x^2 + 3x - 2",
      explanation: "In Zeile 2 fehlte die Klammer um $g(x)$: Minus vor $(x^2 + 2)$ macht aus $+2$ ein $-2$!",
    },
    {
      id: "mif-bh3",
      difficulty: "Basis",
      title: "Negativer Flächeninhalt stehen gelassen",
      problemStatement:
        "Berechne den Flächeninhalt zwischen $f(x) = -2x$ und der $x$-Achse auf $[0; 3]$.",
      lines: [
        { lineNumber: 1, label: "Nullstellen-Check", content: "Keine Nullstelle im Inneren von $(0; 3)$" },
        { lineNumber: 2, label: "Bestimmtes Integral", content: "$\\int_0^3 (-2x)\\,dx = \\big[-x^2\\big]_0^3 = -9$" },
        { lineNumber: 3, label: "Ergebnis", content: "Der eingeschlossene Flächeninhalt beträgt $A = -9\\,\\text{FE}$." },
      ],
      buggyLineNumber: 3,
      hint: "Kann ein geometrischer Flächeninhalt negativ sein?",
      correctionFormula: "A = \\left|\\int_0^3 (-2x)\\,dx\\right| = |-9| = 9\\,\\text{FE}",
      explanation: "Ein Flächeninhalt ist niemals negativ – in Zeile 3 fehlen die Betragsstriche ($A = 9\\,\\text{FE}$).",
    },
  ],
  speedDrillItems: [
    {
      id: "mif-sd-1",
      prompt: "Orientierter Wert $\\int_{-1}^1 x\\,dx = ?$",
      options: [
        { id: "a", text: "$0$" },
        { id: "b", text: "$1$" },
        { id: "c", text: "$2$" },
        { id: "d", text: "$-1$" },
      ],
      correctOptionId: "a",
    },
    {
      id: "mif-sd-2",
      prompt: "Echter Flächeninhalt von $f(x) = x$ auf $[-1; 1]$?",
      options: [
        { id: "a", text: "$0\\,\\text{FE}$" },
        { id: "b", text: "$1\\,\\text{FE}$" },
        { id: "c", text: "$2\\,\\text{FE}$" },
        { id: "d", text: "$0{,}5\\,\\text{FE}$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mif-sd-3",
      prompt: "Grenzen für die Fläche zwischen $f$ und $g$ findet man über:",
      options: [
        { id: "a", text: "$f'(x) = 0$" },
        { id: "b", text: "$f(x) = g(x)$" },
        { id: "c", text: "$f(x) + g(x) = 0$" },
        { id: "d", text: "$f''(x) = g''(x)$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mif-sd-4",
      prompt: "Wann ist ein bestimmtes Integral $\\int_a^b f(x)\\,dx$ negativ?",
      options: [
        { id: "a", text: "Fläche unterhalb der $x$-Achse überwiegt" },
        { id: "b", text: "$f$ ist streng monoton steigend" },
        { id: "c", text: "Fläche oberhalb der $x$-Achse überwiegt" },
        { id: "d", text: "Nie" },
      ],
      correctOptionId: "a",
    },
    {
      id: "mif-sd-5",
      prompt: "Kann ein echter Flächeninhalt negativ sein?",
      options: [
        { id: "a", text: "Ja, unterhalb der $x$-Achse" },
        { id: "b", text: "Nein, immer $\\ge 0$" },
        { id: "c", text: "Nur bei Parabeln" },
        { id: "d", text: "Nur bei negativen Grenzen" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mif-sd-6",
      prompt: "Nullstelle von $f(x) = 2x - 6$ im Intervall $[0; 5]$?",
      options: [
        { id: "a", text: "$x_0 = 2$" },
        { id: "b", text: "$x_0 = 6$" },
        { id: "c", text: "$x_0 = 3$" },
        { id: "d", text: "keine" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mif-sd-7",
      prompt: "Differenzfunktion $f(x) - g(x)$ für $f(x) = x + 2$, $g(x) = x^2 - 1$:",
      options: [
        { id: "a", text: "$-x^2 + x + 1$" },
        { id: "b", text: "$-x^2 + x + 3$" },
        { id: "c", text: "$x^2 + x + 3$" },
        { id: "d", text: "$x^2 - x - 3$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mif-sd-8",
      prompt: "$\\left|\\int_0^2 (-3)\\,dx\\right| = ?$",
      options: [
        { id: "a", text: "$-6$" },
        { id: "b", text: "$3$" },
        { id: "c", text: "$6$" },
        { id: "d", text: "$0$" },
      ],
      correctOptionId: "c",
    },
  ],
};
