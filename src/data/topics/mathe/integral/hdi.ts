import { SORA_DEFAULT_DIALOGS } from "@/data/tutors";
import type { TopicData } from "@/types/learning";

export const MATHE_INT_HDI: TopicData = {
  id: "mathe-int-hdi",
  trackId: "analysis",
  levelId: "fortgeschritten",
  chapterId: "mathe-analysis-integral",
  order: 2,
  topicArea: "Analysis",
  title: "Einfache Integrale & HDI",
  subtitle:
    "Bestimmte Integrale, Hauptsatz F(b) − F(a), sichere Klammerung bei negativer Untergrenze und Rechenregeln.",
  playable: true,
  modulesMeta: {
    vn: { difficulty: "Einstieg", durationMinutes: 5, xpReward: 80 },
    quiz: { difficulty: "Basis", durationMinutes: 4, xpReward: 90 },
    calc: { difficulty: "Profi", durationMinutes: 7, xpReward: 130 },
    bughunt: { difficulty: "Anspruchsvoll", durationMinutes: 5, xpReward: 120 },
    drill: { difficulty: "Sprint 60s", durationMinutes: 1, xpReward: 100 },
  },
  storyMeta: {
    episodeTitle: "Der Hauptsatz & Soras berüchtigte Klammerfalle",
    intro:
      "Endlich echte Zahlenwerte statt + C! Sora zeigt dir, wie der HDI funktioniert, warum negative Untergrenzen heimtückisch sind und wie Symmetrie Sekunden spart.",
  },
  bond_level_dialogs: SORA_DEFAULT_DIALOGS,
  vnSteps: [
    {
      id: "mih-vn-1",
      emotion: "happy",
      dialogue:
        "Jetzt machen wir aus Stammfunktionen echte Zahlen! Der **Hauptsatz der Differential- und Integralrechnung (HDI)** ist der wahrscheinlich eleganteste Satz der Oberstufe: einfach **Obere Grenze minus Untere Grenze** – und das Beste? Dein $+C$ löst sich wie von Zauberhand in Luft auf!",
      boardTitle: "1. Hauptsatz (HDI) & eckige Klammern",
      clearBoard: true,
      boardContent: [
        {
          id: "mihb-1",
          kind: "formula",
          label: "Hauptsatz (HDI)",
          content: "\\int_a^b f(x)\\,dx = \\Big[ F(x) \\Big]_a^b = F(b) - F(a)",
          highlight: true,
        },
        {
          id: "mihb-2",
          kind: "step",
          label: "Der kleine + C-Zaubertrick",
          content:
            "$\\big(F(b) + C\\big) - \\big(F(a) + C\\big) = F(b) - F(a)$ – egal welches $C$ du wählst, es kürzt sich weg! Am entspanntesten nimmst du also einfach $C = 0$.",
        },
      ],
      choicePrompt: "Na, gute Nachrichten zum Einstieg?",
      choices: [
        {
          id: "mih-ch-1a",
          label: "Kein + C mehr bei bestimmten Integralen? Beste Nachricht des Tages!",
          toneTag: "Erleichtert",
          responseText:
            "Haha, ich wusste, dass dein Gesicht da sofort heller wird! Aber freu dich nicht zu früh – dafür lauert gleich meine Lieblings-Klammerfalle!",
          responseEmotion: "happy",
        },
        {
          id: "mih-ch-1b",
          label: "Obere minus untere Grenze – klingt verdächtig simpel. Wo ist der Haken?",
          toneTag: "Misstrauisch",
          responseText:
            "Oh, sehr gute Detektiv-Instinkte! Der Hauptsatz selbst ist wirklich super sauber – der Haken versteckt sich nur bei negativen Untergrenzen und bei $e^0 = 1$. Zeig ich dir gleich!",
          responseEmotion: "thinking",
        },
      ],
    },
    {
      id: "mih-vn-2",
      emotion: "neutral",
      dialogue:
        "Erst mal ein sauberes Warm-up ohne fiese Tricks! Rechne dieses bestimmte Integral direkt im Kopf oder kurz auf der Tafel aus.",
      boardContent: [
        {
          id: "mihb-2b",
          kind: "step",
          label: "HDI in 2 Schritten",
          content:
            "**1.** Stammfunktion $F(x)$ bilden · **2.** Obere Grenze $b$ einsetzen, dann untere Grenze $a$ abziehen: $F(b) - F(a)$.",
        },
      ],
      interaction: {
        kind: "input",
        badge: "Mini-Eingabe · Erster HDI-Check",
        prompt: "Berechne den genauen Wert von $\\int_0^2 3x^2\\,dx$.",
        placeholder: "z. B. 8",
        hint: "Eine Stammfunktion von $3x^2$ ist $F(x) = x^3$. Jetzt noch $F(2) - F(0)$ berechnen!",
        answerSpec: {
          expectedValue: 8,
          tolerance: 0.01,
          unitRequired: false,
        },
        displayAnswer: "$\\int_0^2 3x^2\\,dx = \\big[x^3\\big]_0^2 = 2^3 - 0^3 = 8$",
        correctDialogue:
          "Glatte $8$ – wie aus dem Lehrbuch! Okay, das war dein Warm-up… jetzt drehen wir ein winziges Stück an den Vorzeichen!",
        correctEmotion: "happy",
        nearMissDialogue:
          "Uhh, ganz knapp dran! Check kurz das Vorzeichen bzw. $2^3$ (nicht $2 \\cdot 3$) – du hast es gleich!",
        wrongDialogue:
          "Nicht ganz! Bilde zuerst $F(x) = x^3$ und setze dann die obere Grenze $2$ minus die untere Grenze $0$ ein.",
        wrongEmotion: "thinking",
      },
    },
    {
      id: "mih-vn-3",
      emotion: "strict",
      dialogue:
        "Jetzt kommt Vorzeichen-Falle Nr. 1 im Klausur-Alltag: Wenn die untere Grenze **negativ** ist (oder $F(x)$ mehrere Summanden hat), musst du um $F(a)$ zwingend eine **Klammer** setzen! Schau dir diese Tafelrechnung an – an welcher Zeile ist es schiefgegangen?",
      boardTitle: "2. Die Klammerfalle & Rechenregeln",
      clearBoard: true,
      boardContent: [
        {
          id: "mihb-3",
          kind: "merksatz",
          label: "Soras Klammer-Gesetz",
          content:
            "Bei $F(b) - \\big(F(a)\\big)$ dreht das Minuszeichen vor der Klammer **jedes** Vorzeichen in $F(a)$ um!",
        },
      ],
      interaction: {
        kind: "board_click",
        badge: "Tafel-Klick · Klammerfalle finden",
        prompt: "Hier sollte $\\int_{-1}^1 (2x + 3)\\,dx$ berechnet werden. Klick die fehlerhafte Zeile an!",
        lines: [
          {
            id: "mih-bc-1",
            lineNumber: 1,
            label: "Stammfunktion",
            content: "$F(x) = x^2 + 3x$",
            wrongDialogue:
              "Zeile 1 ist komplett fehlerfrei: $(x^2 + 3x)' = 2x + 3$. Der Saboteur sitzt weiter unten!",
            wrongEmotion: "thinking",
          },
          {
            id: "mih-bc-2",
            lineNumber: 2,
            label: "Obere Grenze",
            content: "$F(1) = 1^2 + 3 \\cdot 1 = 4$",
            wrongDialogue:
              "Auch Zeile 2 passt perfekt ($1 + 3 = 4$). Schau mal ganz genau auf das Minuszeichen in der letzten Zeile!",
            wrongEmotion: "thinking",
          },
          {
            id: "mih-bc-3",
            lineNumber: 3,
            label: "Differenz F(1) − F(−1)",
            content: "$4 - (-1)^2 + 3(-1) = 4 - 1 - 3 = 0$",
          },
        ],
        targetLineNumber: 3,
        correctionLabel: "Mit Klammer um F(-1)",
        correctionLatex: "F(1) - F(-1) = 4 - \\big((-1)^2 + 3(-1)\\big) = 4 - (-2) = 6",
        correctDialogue:
          "Bäm – direkt erwischt! Ohne Klammer wurde aus $+3(-1)$ nicht $-(-3)$, und das Ergebnis ist von $6$ auf $0$ abgestürzt. Dir passiert der Fehler in keiner Klausur mehr!",
        correctEmotion: "happy",
        wrongDialogue: "Diese Zeile stimmt noch – schau mal, wo beim Abziehen von $F(-1)$ die Klammer fehlt!",
        wrongEmotion: "thinking",
      },
    },
    {
      id: "mih-vn-4",
      emotion: "happy",
      dialogue:
        "Jetzt mein heimlicher Lieblings-Shortcut für faule Genies – ähem, für *effiziente* Mathematiker: Mit **Symmetrie** und **Grenzen-Regeln** löst du manche Pflichtteil-Aufgaben in exakt einer Sekunde ohne einen einzigen Strich Rechnung!",
      boardContent: [
        {
          id: "mihb-4",
          kind: "formula",
          label: "Grenzen & Additivität",
          content:
            "\\int_a^a f(x)\\,dx = 0, \\qquad \\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx, \\qquad \\int_a^c f + \\int_c^b f = \\int_a^b f",
        },
        {
          id: "mihb-5",
          kind: "sketch",
          label: "Symmetrie-Abkürzung",
          content:
            "Bei jeder **punktsymmetrischen** Funktion (ungerade Exponenten wie $x$, $x^3$ oder $\\sin x$) auf $[-a; a]$ heben sich linke und rechte Hälfte exakt auf!",
        },
      ],
      interaction: {
        kind: "quick_check",
        badge: "Tafel-Check · 1-Sekunden-Shortcut",
        prompt: "Ganz ohne Ausrechnen: Welchen Wert hat $\\int_{-5}^5 x^3\\,dx$?",
        options: [
          { id: "a", label: "A", text: "$0$" },
          {
            id: "b",
            label: "B",
            text: "$125$",
            wrongDialogue:
              "Stopp – leg den Taschenrechner weg! $x^3$ ist punktsymmetrisch auf $[-5; 5]$, links negativ und rechts genauso groß positiv!",
            wrongEmotion: "thinking",
          },
          {
            id: "c",
            label: "C",
            text: "$625$",
            wrongDialogue:
              "Hihi, zu viel Mühe! Bei punktsymmetrischen Funktionen auf $[-a; a]$ löschen sich beide Seiten komplett aus.",
            wrongEmotion: "thinking",
          },
          {
            id: "d",
            label: "D",
            text: "$-125$",
            wrongDialogue:
              "Fast ein kreativer Tipp – aber schau auf die Grenzen $-5$ und $+5$: Links und rechts sind perfekt spiegelbildlich mit umgekehrtem Vorzeichen!",
            wrongEmotion: "strict",
          },
        ],
        correctOptionId: "a",
        correctDialogue:
          "Boom – glatte $0$ in einer Sekunde! Siehst du, warum ich Mathe so mag? Faulheit mit Stil nennt man Eleganz.",
        correctEmotion: "happy",
      },
    },
    {
      id: "mih-vn-5",
      emotion: "thinking",
      dialogue:
        "Noch ein letzter Endgegner, bevor wir abschließen: **$e^x$ mit Untergrenze $0$** (und Parameter $k$ in der Grenze). Bitte schwör mir feierlich, dass du niemals $e^0 = 0$ schreibst – denn **$e^0 = 1$**!",
      boardTitle: "3. Parameter & die e^0 = 1-Falle",
      clearBoard: true,
      boardContent: [
        {
          id: "mihb-6",
          kind: "step",
          label: "Parameter in der Grenze",
          content:
            "$\\int_0^k 2x\\,dx = 16 \\;\\Longleftrightarrow\\; \\big[x^2\\big]_0^k = 16 \\;\\Longleftrightarrow\\; k^2 = 16 \\;\\Longrightarrow\\; k = 4$ (für $k > 0$).",
        },
      ],
      choicePrompt: "Wie stehst du zur berüchtigten e^0-Falle?",
      choices: [
        {
          id: "mih-ch-2a",
          label: "Ich schwöre feierlich auf e^0 = 1 – mich kriegt diese Falle nicht!",
          toneTag: "Selbstbewusst",
          responseText:
            "Haha, notiert und abgespeichert! Wenn du das im Quiz gleich beweist, bin ich offiziell beeindruckt – na ja, noch mehr als ohnehin schon.",
          responseEmotion: "happy",
        },
        {
          id: "mih-ch-2b",
          label: "Zeig mir sicherheitshalber noch kurz das Beispiel mit ln(2) an der Tafel!",
          toneTag: "Gründlich",
          responseText:
            "Aber sehr gerne! Schau mal, wie wunderbar sich $e^{\\ln(2)}$ zu $2$ auflöst – und dann minus $e^0 = 1$ ergibt eine blitzsaubere $1$!",
          responseEmotion: "happy",
          extraBoardBlock: {
            id: "mihb-6-extra",
            kind: "formula",
            label: "Klassiker mit e^0 = 1",
            content:
              "\\int_0^{\\ln(2)} e^x\\,dx = \\Big[e^x\\Big]_0^{\\ln(2)} = e^{\\ln(2)} - e^0 = 2 - 1 = 1",
          },
        },
      ],
    },
    {
      id: "mih-vn-6",
      emotion: "happy",
      dialogue:
        "Stark durchgezogen! Der Hauptsatz, die Klammer-Disziplin und $e^0 = 1$ sitzen wie angegossen – schauen wir uns dein Ergebnis an!",
      boardContent: [
        {
          id: "mihb-7",
          kind: "heading",
          content: "Hauptsatz gemeistert – bereit für das Quiz!",
        },
      ],
    },
  ],
  quizQuestions: [
    {
      id: "mih-q1",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt: "Welchen Wert besitzt das Integral $\\int_3^3 (x^5 - 2e^x)\\,dx$?",
      hint: "Vergleiche untere und obere Integrationsgrenze!",
      options: [
        { id: "a", label: "A", text: "$0$" },
        { id: "b", label: "B", text: "$3$" },
        { id: "c", label: "C", text: "$1$" },
        { id: "d", label: "D", text: "$243 - 2e^3$" },
      ],
      correctOptionId: "a",
      explanation: "Sind untere und obere Grenze identisch ($a = b$), gilt stets $F(3) - F(3) = 0$.",
    },
    {
      id: "mih-q2",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt: "Es gilt $\\int_1^4 f(x)\\,dx = 7$. Welchen Wert hat dann $\\int_4^1 f(x)\\,dx$?",
      hint: "Was passiert mit $F(b) - F(a)$, wenn du $a$ und $b$ vertauschst?",
      options: [
        { id: "a", label: "A", text: "$7$" },
        { id: "b", label: "B", text: "$-7$" },
        { id: "c", label: "C", text: "$\\frac{1}{7}$" },
        { id: "d", label: "D", text: "$0$" },
      ],
      correctOptionId: "b",
      explanation: "Vertauschen der Grenzen kehrt das Vorzeichen um: $F(1) - F(4) = -(F(4) - F(1)) = -7$.",
    },
    {
      id: "mih-q3",
      format: "true_false",
      difficulty: "Standard",
      prompt:
        "**Richtig oder Falsch?** Die Wahl der Integrationskonstante $C$ in $F(x) + C$ verändert den Wert des bestimmten Integrals $\\int_a^b f(x)\\,dx$.",
      hint: "Berechne $(F(b) + C) - (F(a) + C)$.",
      options: [
        { id: "a", label: "R", text: "Richtig – $C$ bleibt im Ergebnis stehen" },
        { id: "b", label: "F", text: "Falsch – $+C$ und $-C$ heben sich immer weg" },
      ],
      correctOptionId: "b",
      explanation: "$(F(b)+C) - (F(a)+C) = F(b) - F(a)$. Die Konstante $C$ kürzt sich immer exakt heraus.",
    },
    {
      id: "mih-q4",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt: "Berechne den exakten Wert von $\\int_0^{\\ln(3)} e^x\\,dx$.",
      hint: "Vergiss nicht: $e^0$ ist nicht $0$!",
      options: [
        { id: "a", label: "A", text: "$3$" },
        { id: "b", label: "B", text: "$2$" },
        { id: "c", label: "C", text: "$\\ln(3)$" },
        { id: "d", label: "D", text: "$e^3 - 1$" },
      ],
      correctOptionId: "b",
      explanation: "$\\big[e^x\\big]_0^{\\ln(3)} = e^{\\ln(3)} - e^0 = 3 - 1 = 2$.",
    },
    {
      id: "mih-q5",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt:
        "Gegeben sind $\\int_0^2 f(x)\\,dx = 5$ und $\\int_2^5 f(x)\\,dx = -2$. Welchen Wert hat $\\int_0^5 f(x)\\,dx$?",
      hint: "Nutze die Intervalladditivität: $\\int_0^2 f + \\int_2^5 f = \\int_0^5 f$.",
      options: [
        { id: "a", label: "A", text: "$7$" },
        { id: "b", label: "B", text: "$3$" },
        { id: "c", label: "C", text: "$-10$" },
        { id: "d", label: "D", text: "$-3$" },
      ],
      correctOptionId: "b",
      explanation: "Nach der Intervalladditivität addieren sich beide Teilintegrale: $5 + (-2) = 3$.",
    },
  ],
  calcTasks: [
    {
      id: "mih-c1",
      difficulty: "Basis",
      prompt: "Berechne das bestimmte Integral $\\int_0^2 3x^2\\,dx$.",
      placeholder: "z. B. 8",
      hint: "Stammfunktion $F(x) = x^3$, dann $F(2) - F(0)$.",
      expectedValue: 8,
      tolerance: 0.01,
      unitRequired: false,
      displayAnswer: "$8$",
      explanation: "$\\int_0^2 3x^2\\,dx = \\big[x^3\\big]_0^2 = 2^3 - 0^3 = 8$.",
    },
    {
      id: "mih-c2",
      difficulty: "Standard",
      prompt:
        "Berechne $\\int_{-1}^2 (3x^2 - 2x)\\,dx$. *(Achte auf die Klammer um $F(-1)$!)*",
      placeholder: "z. B. 6",
      hint: "Mit $F(x) = x^3 - x^2$ gilt $F(2) = 4$ und $F(-1) = -1 - 1 = -2$.",
      expectedValue: 6,
      tolerance: 0.01,
      unitRequired: false,
      displayAnswer: "$6$",
      explanation: "$\\big[x^3 - x^2\\big]_{-1}^2 = (8 - 4) - (-1 - 1) = 4 - (-2) = 6$.",
    },
    {
      id: "mih-c3",
      difficulty: "Basis",
      prompt:
        "Berechne $\\int_0^1 x\\,dx$ *(als Bruch `1/2` oder Dezimalzahl `0,5`)*.",
      placeholder: "z. B. 1/2 oder 0,5",
      hint: "$F(x) = \\frac{1}{2}x^2 \\Rightarrow F(1) - F(0)$.",
      expectedValue: 0.5,
      tolerance: 0.01,
      acceptedAnswers: ["1/2", "0.5", "0,5"],
      unitRequired: false,
      displayAnswer: "$\\frac{1}{2} = 0{,}5$",
      explanation: "$\\int_0^1 x\\,dx = \\big[\\frac{1}{2}x^2\\big]_0^1 = \\frac{1}{2} - 0 = 0{,}5$.",
    },
    {
      id: "mih-c4",
      difficulty: "Anspruchsvoll",
      prompt:
        "Bestimme die positive obere Grenze $k > 0$ so, dass $\\int_0^k 2x\\,dx = 16$ gilt.",
      placeholder: "z. B. 4",
      hint: "Bilde $[x^2]_0^k = k^2$ und setze gleich $16$.",
      expectedValue: 4,
      tolerance: 0.01,
      unitRequired: false,
      displayAnswer: "$k = 4$",
      explanation: "$\\big[x^2\\big]_0^k = k^2 - 0 = 16 \\Rightarrow k = 4$ (da $k > 0$).",
    },
  ],
  bugHuntItems: [
    {
      id: "mih-bh1",
      difficulty: "Standard",
      title: "Klammerfalle bei negativer Untergrenze",
      problemStatement: "Berechne $\\int_{-1}^1 (2x + 3)\\,dx$.",
      lines: [
        { lineNumber: 1, label: "Stammfunktion", content: "$F(x) = x^2 + 3x$" },
        { lineNumber: 2, label: "Obere Grenze", content: "$F(1) = 1^2 + 3 \\cdot 1 = 4$" },
        { lineNumber: 3, label: "Differenz F(1) - F(-1)", content: "$4 - (-1)^2 + 3(-1) = 4 - 1 - 3 = 0$" },
      ],
      buggyLineNumber: 3,
      hint: "Wurde das Minuszeichen vor $F(-1)$ wirklich auf BEIDE Summanden angewendet?",
      correctionFormula: "F(1) - F(-1) = 4 - \\big((-1)^2 + 3(-1)\\big) = 4 - (-2) = 6",
      explanation:
        "In Zeile 3 fehlte die Klammer um $F(-1)$! Deshalb wurde $+3(-1)$ nicht negiert – korrekt ist $4 - (-2) = 6$.",
    },
    {
      id: "mih-bh2",
      difficulty: "Basis",
      title: "Auswerten von e^x an der Untergrenze 0",
      problemStatement: "Berechne das bestimmte Integral $\\int_0^{\\ln(4)} e^x\\,dx$.",
      lines: [
        { lineNumber: 1, label: "Stammfunktion", content: "$F(x) = e^x$" },
        { lineNumber: 2, label: "Grenzen einsetzen", content: "$\\big[e^x\\big]_0^{\\ln(4)} = e^{\\ln(4)} - e^0$" },
        { lineNumber: 3, label: "Ausrechnen", content: "$e^{\\ln(4)} - e^0 = 4 - 0 = 4$" },
      ],
      buggyLineNumber: 3,
      hint: "Welchen Wert hat $e^0$?",
      correctionFormula: "e^{\\ln(4)} - e^0 = 4 - 1 = 3",
      explanation: "Jede Zahl (ungleich $0$) hoch $0$ ergibt $1$! Also ist $e^0 = 1$, und das Integral hat den Wert $4 - 1 = 3$.",
    },
    {
      id: "mih-bh3",
      difficulty: "Basis",
      title: "Reihenfolge der Grenzen im HDI",
      problemStatement: "Berechne $\\int_1^3 2x\\,dx$.",
      lines: [
        { lineNumber: 1, label: "Stammfunktion", content: "$F(x) = x^2$" },
        { lineNumber: 2, label: "HDI anwenden", content: "$\\big[x^2\\big]_1^3 = F(1) - F(3) = 1^2 - 3^2 = -8$" },
      ],
      buggyLineNumber: 2,
      hint: "Rechnet man im Hauptsatz „Untere minus Obere“ oder „Obere minus Untere“?",
      correctionFormula: "\\big[x^2\\big]_1^3 = F(3) - F(1) = 3^2 - 1^2 = 8",
      explanation: "Der Hauptsatz lautet stets $F(b) - F(a)$ (**Obere** minus **Untere** Grenze), also $9 - 1 = 8$.",
    },
  ],
  speedDrillItems: [
    {
      id: "mih-sd-1",
      prompt: "$\\int_5^5 x^3\\,dx = ?$",
      options: [
        { id: "a", text: "$0$" },
        { id: "b", text: "$5$" },
        { id: "c", text: "$125$" },
        { id: "d", text: "$1$" },
      ],
      correctOptionId: "a",
    },
    {
      id: "mih-sd-2",
      prompt: "$\\int_0^3 2\\,dx = ?$",
      options: [
        { id: "a", text: "$2$" },
        { id: "b", text: "$3$" },
        { id: "c", text: "$6$" },
        { id: "d", text: "$9$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mih-sd-3",
      prompt: "$\\int_0^1 2x\\,dx = ?$",
      options: [
        { id: "a", text: "$2$" },
        { id: "b", text: "$1$" },
        { id: "c", text: "$0{,}5$" },
        { id: "d", text: "$0$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mih-sd-4",
      prompt: "$\\int_1^2 2x\\,dx = ?$",
      options: [
        { id: "a", text: "$4$" },
        { id: "b", text: "$2$" },
        { id: "c", text: "$3$" },
        { id: "d", text: "$5$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mih-sd-5",
      prompt: "$\\int_0^2 3x^2\\,dx = ?$",
      options: [
        { id: "a", text: "$6$" },
        { id: "b", text: "$8$" },
        { id: "c", text: "$12$" },
        { id: "d", text: "$4$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mih-sd-6",
      prompt: "$\\int_2^0 3x^2\\,dx = ?$",
      options: [
        { id: "a", text: "$8$" },
        { id: "b", text: "$0$" },
        { id: "c", text: "$-8$" },
        { id: "d", text: "$-6$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mih-sd-7",
      prompt: "$\\int_0^{\\ln(2)} e^x\\,dx = ?$",
      options: [
        { id: "a", text: "$2$" },
        { id: "b", text: "$1$" },
        { id: "c", text: "$\\ln(2)$" },
        { id: "d", text: "$0$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mih-sd-8",
      prompt: "$\\int_0^\\pi \\sin(x)\\,dx = ?$",
      options: [
        { id: "a", text: "$0$" },
        { id: "b", text: "$1$" },
        { id: "c", text: "$2$" },
        { id: "d", text: "$-2$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mih-sd-9",
      prompt: "$\\int_{-2}^2 x^3\\,dx = ?$",
      options: [
        { id: "a", text: "$0$" },
        { id: "b", text: "$8$" },
        { id: "c", text: "$16$" },
        { id: "d", text: "$-8$" },
      ],
      correctOptionId: "a",
    },
    {
      id: "mih-sd-10",
      prompt: "$\\int_1^e \\frac{1}{x}\\,dx = ?$",
      options: [
        { id: "a", text: "$e$" },
        { id: "b", text: "$0$" },
        { id: "c", text: "$e - 1$" },
        { id: "d", text: "$1$" },
      ],
      correctOptionId: "d",
    },
  ],
};
