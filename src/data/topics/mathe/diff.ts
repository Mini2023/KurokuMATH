import { SORA_DEFAULT_DIALOGS } from "@/data/tutors";
import type { TopicData } from "@/types/learning";

export const MATHE_DIFF_TOPIC: TopicData = {
  id: "mathe-analysis-diff",
  trackId: "analysis",
  levelId: "fortgeschritten",
  order: 1,
  topicArea: "Analysis",
  title: "Grundlagen der Differenzialrechnung",
  subtitle:
    "Ableitungsregeln, Produkt- & Kettenregel, Monotonie, Extrem- & Wendepunkte, Tangente/Normale sowie Extremwertprobleme.",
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
      id: "md-vn-1",
      emotion: "happy",
      dialogue:
        "Hey! Willkommen zum Auftakt unserer Analysis-Runde! Ohne sattelfeste Ableitungen wackelt die ganze Kurvendiskussion – legen wir die Grundregeln fix an der Tafel fest und wärmen dein Mathe-Gehirn direkt auf!",
      boardTitle: "1. Basis-Ableitungsregeln",
      clearBoard: true,
      boardContent: [
        {
          id: "mdb-1",
          kind: "heading",
          content: "Potenz-, Faktor-, Summen- und Winkelfunktionen",
        },
        {
          id: "mdb-2",
          kind: "formula",
          label: "Grundableitungen",
          content:
            "(x^n)' = n\\,x^{n-1}, \\qquad (\\sin x)' = \\cos x, \\qquad (\\cos x)' = -\\sin x",
          highlight: true,
        },
        {
          id: "mdb-3",
          kind: "step",
          label: "Schnell-Beispiel",
          content:
            "Konstante Faktoren bleiben stehen, konstante Summanden fallen weg: $(3x^4 - 5x + 7)' = 12x^3 - 5$.",
        },
      ],
      interaction: {
        kind: "input",
        badge: "Mini-Eingabe · Warm-up",
        prompt: "Kurzer Aufwärm-Check: Wie lautet die Ableitung $f'(x)$ von $f(x) = 2x^3 + 7$?",
        placeholder: "z. B. 6x^2",
        hint: "Exponent $3$ nach vorne ziehen ($2 \\cdot 3 = 6$), Exponenten um $1$ senken – und die $+7$ verschwindet!",
        answerSpec: {
          acceptedAnswers: ["6x^2", "6*x^2"],
          unitRequired: false,
        },
        displayAnswer: "$f'(x) = 6x^2$",
        correctDialogue:
          "Zack – glatte $6x^2$! Okay, ich seh schon, wir brauchen heute gar nicht im Schneckentempo starten!",
        correctEmotion: "happy",
        wrongDialogue:
          "Fast! Zieh den Exponenten $3$ vor das $2x$ ($2 \\cdot 3 = 6$), reduziere den Exponenten auf $2$ und streich die Konstante $+7$.",
        wrongEmotion: "thinking",
      },
    },
    {
      id: "md-vn-2",
      emotion: "thinking",
      dialogue:
        "Sobald zwei $x$-Terme multipliziert oder ineinander verschachtelt sind, betreten **Produktregel** und **Kettenregel** die Bühne – mein Lieblings-Duo! Und natürlich hab ich einen kleinen Fehler an der Tafel versteckt…",
      boardContent: [
        {
          id: "mdb-4",
          kind: "formula",
          label: "Produktregel & Kettenregel",
          content:
            "(u \\cdot v)' = u' \\cdot v + u \\cdot v' \\qquad \\big(u(v(x))\\big)' = u'\\big(v(x)\\big) \\cdot v'(x)",
          highlight: true,
        },
      ],
      interaction: {
        kind: "board_click",
        badge: "Tafel-Klick · Kettenregel-Check",
        prompt: "Gesucht ist die Ableitung von $f(x) = (2x + 1)^3$. Klick die fehlerhafte Zeile an!",
        lines: [
          {
            id: "md-bc-1",
            lineNumber: 1,
            label: "Struktur erkennen",
            content: "Äußere Funktion $(\\cdot)^3$, innere Funktion $v(x) = 2x + 1$",
            wrongDialogue: "Zeile 1 ist sauber – äußere und innere Funktion passen perfekt!",
            wrongEmotion: "thinking",
          },
          {
            id: "md-bc-2",
            lineNumber: 2,
            label: "Ableitung",
            content: "$f'(x) = 3(2x + 1)^2$",
          },
          {
            id: "md-bc-3",
            lineNumber: 3,
            label: "Merksatz",
            content: "Kettenregel: äußere Ableitung **mal innere Ableitung**",
            wrongDialogue:
              "Haha, Zeile 3 verrät das Geheimnis ja schon selbst – wurde die innere Ableitung in Zeile 2 wirklich dranmultipliziert?",
            wrongEmotion: "thinking",
          },
        ],
        targetLineNumber: 2,
        correctionLabel: "Mit innerer Ableitung v'(x) = 2",
        correctionLatex: "f'(x) = 3(2x + 1)^2 \\cdot 2 = 6(2x + 1)^2",
        correctDialogue:
          "Erwischt! Die innere Ableitung $\\cdot 2$ fehlte in Zeile 2 – du hast echt scharfe Augen!",
        correctEmotion: "happy",
        wrongDialogue: "Schau nochmal nach, wo die innere Ableitung vergessen wurde!",
        wrongEmotion: "thinking",
      },
    },
    {
      id: "md-vn-3",
      emotion: "neutral",
      dialogue:
        "Jetzt übersetzen wir $f'$, $f''$ und $f'''$ in die Geometrie des Graphen: $f'$ sagt dir, ob's bergauf oder bergab geht, und $f''$ verrät die Krümmung – kurzer Schnell-Check auf der Tafel!",
      boardTitle: "2. Monotonie, Extrem- & Wendepunkte",
      clearBoard: true,
      boardContent: [
        {
          id: "mdb-6",
          kind: "formula",
          label: "Extrempunkte & Wendepunkte",
          content:
            "\\text{HP/TP: } f'(x_0)=0 \\;\\land\\; f''(x_0) \\lessgtr 0 \\qquad \\text{WP: } f''(x_0)=0 \\;\\land\\; f'''(x_0) \\neq 0",
          highlight: true,
        },
        {
          id: "mdb-7",
          kind: "sketch",
          label: "Vorzeichen-Übersicht",
          content:
            "$f'(x) > 0$: steigend  |  $f'(x) < 0$: fallend  |  $f''(x) > 0$: linksgekrümmt (Smiley ⌣)  |  $f''(x) < 0$: rechtsgekrümmt (Traurig ⌢).",
        },
      ],
      interaction: {
        kind: "quick_check",
        badge: "Tafel-Check · Hoch oder Tief?",
        prompt: "Es gilt $f'(2) = 0$ und $f''(2) = -4 < 0$. Was liegt bei $x = 2$ vor?",
        options: [
          { id: "a", label: "A", text: "Ein Hochpunkt (lokales Maximum)" },
          {
            id: "b",
            label: "B",
            text: "Ein Tiefpunkt (lokales Minimum)",
            wrongDialogue:
              "Achtung, genau andersrum! Bei $f''(2) < 0$ ist der Graph rechtsgekrümmt wie ein umgedrehtes U – da sitzt oben der Gipfel!",
            wrongEmotion: "strict",
          },
          {
            id: "c",
            label: "C",
            text: "Ein Wendepunkt",
            wrongDialogue:
              "Für einen Wendepunkt müsste $f''(2) = 0$ gelten – hier ist $f''(2) = -4 \\neq 0$!",
            wrongEmotion: "thinking",
          },
        ],
        correctOptionId: "a",
        correctDialogue:
          "Jawoll – Hochpunkt! Ich merk mir's heimlich immer mit dem Smiley: $f'' < 0$ zieht Mundwinkel runter → Bergspitze oben!",
        correctEmotion: "happy",
      },
    },
    {
      id: "md-vn-4",
      emotion: "thinking",
      dialogue:
        "Noch zwei echte Analysis-Klassiker zum Mitnehmen: **Tangente & Normale** (Steigungen erfüllen $m_t \\cdot m_n = -1$) und das entspannte **4-Schritte-Schema für Extremwertprobleme**.",
      boardTitle: "3. Tangente, Normale & Extremwertprobleme",
      clearBoard: true,
      boardContent: [
        {
          id: "mdb-8",
          kind: "formula",
          label: "Tangenten- & Normalengleichung",
          content:
            "t(x) = f'(x_0)\\cdot(x - x_0) + f(x_0), \\qquad m_n = -\\frac{1}{f'(x_0)}",
        },
        {
          id: "mdb-10",
          kind: "step",
          label: "4-Schritte-Plan für Extremwertprobleme",
          content:
            "**1.** Hauptbedingung → **2.** Nebenbedingung umstellen → **3.** Zielfunktion $Z(x)$ → **4.** $Z'(x)=0$, $Z''(x)$ & **Randwerte** prüfen!",
        },
      ],
      choicePrompt: "Wie fühlst du dich nach dem Differenzial-Sprint?",
      choices: [
        {
          id: "md-ch-2a",
          label: "Easy, ich bin eben ein Naturtalent – auf ins Quiz!",
          toneTag: "Frech",
          responseText:
            "Haha, diese Selbstsicherheit liebe ich ja! Aber warte ab – im Quiz prüfe ich gnadenlos, ob dein Naturtalent auch bei Produkt- und Kettenregel hält!",
          responseEmotion: "happy",
        },
        {
          id: "md-ch-2b",
          label: "Zeig mir kurz noch das Zaun-Rechteck als Mini-Beispiel!",
          toneTag: "Gründlich",
          responseText:
            "Kommt sofort! Bei Umfang $U = 20\\,\\text{m}$ gilt $b = 10 - a$, eingesetzt ergibt das $A(a) = 10a - a^2$ – Maximum genau beim Quadrat $5 \\times 5\\,\\text{m}$!",
          responseEmotion: "happy",
          extraBoardBlock: {
            id: "mdb-11-extra",
            kind: "formula",
            label: "Klassiker: Maximaler Flächeninhalt bei U = 20 m",
            content:
              "A(a) = a(10-a) = 10a - a^2 \\;\\Rightarrow\\; A'(a) = 10 - 2a = 0 \\;\\Rightarrow\\; a = 5\\,\\text{m},\\; A_{\\max} = 25\\,\\text{m}^2",
          },
        },
      ],
    },
    {
      id: "md-vn-5",
      emotion: "happy",
      dialogue:
        "Super Runde an der Tafel! Alles zur Differenzialrechnung ist verpackt – schauen wir uns dein Abschluss-Fazit an!",
      boardContent: [
        {
          id: "mdb-12",
          kind: "heading",
          content: "Differenzialrechnung sitzt – bereit für das Quiz!",
        },
      ],
    },
  ],
  quizQuestions: [
    {
      id: "md-q1",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt: "Bestimme die erste Ableitung $f'(x)$ der verketteten Funktion $f(x) = (2x + 1)^3$.",
      hint: "Wende die Kettenregel an: äußere Ableitung $3(\\dots)^2$ mal innere Ableitung von $(2x+1)$.",
      options: [
        { id: "a", label: "A", text: "$3(2x + 1)^2$" },
        { id: "b", label: "B", text: "$6(2x + 1)^2$" },
        { id: "c", label: "C", text: "$2(2x + 1)^2$" },
        { id: "d", label: "D", text: "$6(2x + 1)^3$" },
      ],
      correctOptionId: "b",
      explanation:
        "Nach der Kettenregel gilt $f'(x) = 3(2x+1)^2 \\cdot 2 = 6(2x+1)^2$. Die innere Ableitung $2$ darf nicht vergessen werden!",
    },
    {
      id: "md-q2",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt: "Wie lautet die Ableitung von $f(x) = x \\cdot \\sin(x)$ nach der Produktregel?",
      hint: "Setze $u(x) = x$ und $v(x) = \\sin(x)$ in $u'v + uv'$ ein.",
      options: [
        { id: "a", label: "A", text: "$\\cos(x)$" },
        { id: "b", label: "B", text: "$\\sin(x) - x\\cos(x)$" },
        { id: "c", label: "C", text: "$\\sin(x) + x\\cos(x)$" },
        { id: "d", label: "D", text: "$x\\sin(x) + \\cos(x)$" },
      ],
      correctOptionId: "c",
      explanation:
        "Mit $u(x)=x \\Rightarrow u'(x)=1$ und $v(x)=\\sin(x) \\Rightarrow v'(x)=\\cos(x)$ folgt $f'(x) = 1\\cdot\\sin(x) + x\\cdot\\cos(x)$.",
    },
    {
      id: "md-q3",
      format: "true_false",
      difficulty: "Standard",
      prompt:
        "**Richtig oder Falsch?** Wenn $f'(x_0) = 0$ gilt, besitzt der Graph von $f$ an der Stelle $x_0$ immer einen Hoch- oder Tiefpunkt.",
      hint: "Denke an die Funktion $f(x) = x^3$ an der Stelle $x_0 = 0$!",
      options: [
        { id: "a", label: "R", text: "Richtig – $f'(x_0)=0$ genügt immer" },
        { id: "b", label: "F", text: "Falsch – es kann auch ein Sattelpunkt vorliegen" },
      ],
      correctOptionId: "b",
      explanation:
        "$f'(x_0)=0$ ist nur die **notwendige** Bedingung. Ohne Vorzeichenwechsel von $f'$ (wie bei $f(x)=x^3$ an $x_0=0$) liegt ein Sattelpunkt statt eines Extrempunkts vor.",
    },
    {
      id: "md-q4",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt:
        "Die Tangente an den Graphen von $f$ im Punkt $P(1 \\mid 3)$ hat die Steigung $m_t = 2$. Welche Steigung $m_n$ besitzt die **Normale** in $P$?",
      hint: "Die Normale steht orthogonal zur Tangente: $m_t \\cdot m_n = -1$.",
      options: [
        { id: "a", label: "A", text: "$m_n = -2$" },
        { id: "b", label: "B", text: "$m_n = \\frac{1}{2}$" },
        { id: "c", label: "C", text: "$m_n = -\\frac{1}{2}$" },
        { id: "d", label: "D", text: "$m_n = 2$" },
      ],
      correctOptionId: "c",
      explanation:
        "Aus der Orthogonalitätsbedingung $m_t \\cdot m_n = -1$ folgt unmittelbar $m_n = -\\frac{1}{m_t} = -\\frac{1}{2}$.",
    },
    {
      id: "md-q5",
      format: "multiple_choice",
      difficulty: "Anspruchsvoll",
      prompt:
        "Welche Bedingung ist **hinreichend** dafür, dass der Graph einer dreimal differenzierbaren Funktion $f$ bei $x_0$ einen **Wendepunkt** besitzt?",
      hint: "Am Wendepunkt ändert sich das Krümmungsverhalten – welche Ableitung muss dort Null sein?",
      options: [
        { id: "a", label: "A", text: "$f'(x_0) = 0$ und $f''(x_0) \\neq 0$" },
        { id: "b", label: "B", text: "$f''(x_0) = 0$ und $f'''(x_0) \\neq 0$" },
        { id: "c", label: "C", text: "$f''(x_0) > 0$ und $f'(x_0) = 0$" },
        { id: "d", label: "D", text: "$f(x_0) = 0$ und $f''(x_0) = 0$" },
      ],
      correctOptionId: "b",
      explanation:
        "Für einen Wendepunkt muss die Krümmung verschwinden ($f''(x_0)=0$) und ihr Vorzeichen wechseln – hinreichend dafür ist $f'''(x_0) \\neq 0$.",
    },
  ],
  calcTasks: [
    {
      id: "md-c1",
      difficulty: "Basis",
      prompt:
        "Bilde die erste Ableitung $f'(x)$ zur Funktion $f(x) = 2x^3 + 4x$. *(Gib den Term z. B. als `6x^2+4` ein.)*",
      placeholder: "z. B. 6x^2+4",
      hint: "Wende die Potenz- und Summenregel an: $(2x^3)' = 6x^2$ und $(4x)' = 4$.",
      acceptedAnswers: ["6x^2+4", "6*x^2+4", "4+6x^2", "4+6*x^2"],
      unitRequired: false,
      displayAnswer: "$f'(x) = 6x^2 + 4$",
      explanation: "Mit $(x^3)'=3x^2$ und $(x)'=1$ ergibt sich $f'(x) = 2\\cdot 3x^2 + 4 = 6x^2 + 4$.",
    },
    {
      id: "md-c2",
      difficulty: "Standard",
      prompt:
        "Berechne die Steigung $f'(0)$ der verketteten Funktion $f(x) = (2x + 1)^3$ an der Stelle $x = 0$.",
      placeholder: "z. B. 6",
      hint: "Leite zuerst mit der Kettenregel ab: $f'(x) = 3(2x+1)^2 \\cdot 2$, und setze dann $x = 0$ ein.",
      expectedValue: 6,
      tolerance: 0.01,
      unitRequired: false,
      displayAnswer: "$f'(0) = 6$",
      explanation: "$f'(x) = 6(2x+1)^2 \\Rightarrow f'(0) = 6 \\cdot 1^2 = 6$.",
    },
    {
      id: "md-c3",
      difficulty: "Standard",
      prompt:
        "Gegeben ist $f(x) = x^2$. Berechne die Steigung $m_n$ der **Normalen** im Punkt $P(2 \\mid 4)$ *(als Bruch wie `-1/4` oder Dezimalzahl `-0,25`)*. ",
      placeholder: "z. B. -1/4 oder -0,25",
      hint: "Bestimme zuerst die Tangentensteigung $m_t = f'(2) = 4$ und berechne dann $m_n = -\\frac{1}{m_t}$.",
      expectedValue: -0.25,
      tolerance: 0.01,
      acceptedAnswers: ["-1/4", "-0.25", "-0,25"],
      unitRequired: false,
      displayAnswer: "$m_n = -\\frac{1}{4} = -0{,}25$",
      explanation:
        "Aus $f'(x) = 2x$ folgt $m_t = f'(2) = 4$. Damit gilt für die Normale $m_n = -\\frac{1}{4} = -0{,}25$.",
    },
    {
      id: "md-c4",
      difficulty: "Anspruchsvoll",
      prompt:
        "**Extremwertproblem:** Ein rechteckiges Beet hat den festen Umfang $U = 20\\,\\text{m}$. Berechne den **maximal möglichen Flächeninhalt** $A_{\\max}$ mit passender Einheit.",
      placeholder: "z. B. 25",
      hint: "Aus $2a+2b=20$ folgt $b=10-a$, also $A(a) = 10a - a^2$. Suche das Maximum mit $A'(a)=0$.",
      expectedValue: 25,
      tolerance: 0.05,
      acceptedUnits: ["m²", "m^2"],
      unitOptions: ["m²", "m", "m³", "FE"],
      unitRequired: true,
      displayAnswer: "$25\\,\\text{m}^2$",
      explanation:
        "$A'(a) = 10 - 2a = 0 \\Rightarrow a = 5\\,\\text{m}$ (mit $A''(5) = -2 < 0$ liegt ein Maximum vor). Mit $b = 5\\,\\text{m}$ folgt $A_{\\max} = 25\\,\\text{m}^2$.",
    },
  ],
  bugHuntItems: [
    {
      id: "md-bh1",
      difficulty: "Basis",
      title: "Kettenregel bei einer Potenzklammer",
      problemStatement: "Gesucht ist die Ableitung $f'(x)$ der Funktion $f(x) = (4x - 1)^3$.",
      lines: [
        { lineNumber: 1, label: "Zerlegung", content: "Äußere Funktion $u(v) = v^3$, innere Funktion $v(x) = 4x - 1$" },
        { lineNumber: 2, label: "Einzelableitungen", content: "$u'(v) = 3v^2$ und $v'(x) = 4$" },
        { lineNumber: 3, label: "Zusammensetzen", content: "$f'(x) = 3(4x - 1)^2$" },
        { lineNumber: 4, label: "Wert bei x = 1", content: "Einsetzen von $x = 1$ in die hergeleitete Ableitung" },
      ],
      buggyLineNumber: 3,
      hint: "Vergleiche Zeile 2 und Zeile 3 – wurde wirklich mit der inneren Ableitung multipliziert?",
      correctionFormula: "f'(x) = 3(4x - 1)^2 \\cdot 4 = 12(4x - 1)^2",
      explanation:
        "In Zeile 3 wurde die **innere Ableitung** $v'(x) = 4$ beim Zusammensetzen der Kettenregel weggelassen!",
    },
    {
      id: "md-bh2",
      difficulty: "Standard",
      title: "Ableitung eines Produkts",
      problemStatement: "Gesucht ist die erste Ableitung von $f(x) = x^2 \\cdot \\sin(x)$.",
      lines: [
        { lineNumber: 1, label: "Faktoren", content: "$u(x) = x^2$ und $v(x) = \\sin(x)$" },
        { lineNumber: 2, label: "Einzelableitungen", content: "$u'(x) = 2x$ und $v'(x) = \\cos(x)$" },
        { lineNumber: 3, label: "Produktableitung", content: "$f'(x) = u'(x) \\cdot v'(x) = 2x \\cdot \\cos(x)$" },
      ],
      buggyLineNumber: 3,
      hint: "Darf man bei einem Produkt einfach beide Faktoren einzeln ableiten und multiplizieren?",
      correctionFormula: "f'(x) = u'(x)v(x) + u(x)v'(x) = 2x\\sin(x) + x^2\\cos(x)",
      explanation:
        "Faktorweise Ableiten ($u' \\cdot v'$) ist falsch! Die Produktregel verlangt die Summe $u'v + uv'$.",
    },
    {
      id: "md-bh3",
      difficulty: "Anspruchsvoll",
      title: "Art des Extrempunkts bestimmen",
      problemStatement: "Bestimme die Art des Extrempunkts von $f(x) = -x^2 + 4x$.",
      lines: [
        { lineNumber: 1, label: "1. Ableitung", content: "$f'(x) = -2x + 4$" },
        { lineNumber: 2, label: "Notwendige Bed.", content: "$f'(x) = 0 \\iff -2x + 4 = 0 \\iff x = 2$" },
        { lineNumber: 3, label: "2. Ableitung", content: "$f''(x) = -2$, also $f''(2) = -2 < 0$" },
        { lineNumber: 4, label: "Schlussfolgerung", content: "Da $f''(2) < 0$ gilt, liegt bei $x = 2$ ein **Tiefpunkt** vor." },
      ],
      buggyLineNumber: 4,
      hint: "Welche Krümmung bedeutet $f''(2) < 0$ – Rechtskurve (Berg/Hochpunkt) oder Linkskurve (Tal/Tiefpunkt)?",
      correctionFormula: "f''(2) = -2 < 0 \\;\\Longrightarrow\\; \\text{Hochpunkt } H(2 \\mid 4)",
      explanation:
        "$f''(x_0) < 0$ bedeutet Rechtskrümmung (ein „Berg“), also liegt bei $x = 2$ ein **Hochpunkt** und kein Tiefpunkt vor!",
    },
  ],
  speedDrillItems: [
    {
      id: "md-sd-1",
      prompt: "$(x^4)' = ?$",
      options: [
        { id: "a", text: "$4x^3$" },
        { id: "b", text: "$4x^4$" },
        { id: "c", text: "$x^3$" },
        { id: "d", text: "$3x^4$" },
      ],
      correctOptionId: "a",
    },
    {
      id: "md-sd-2",
      prompt: "$(\\cos(x))' = ?$",
      options: [
        { id: "a", text: "$\\sin(x)$" },
        { id: "b", text: "$-\\sin(x)$" },
        { id: "c", text: "$-\\cos(x)$" },
        { id: "d", text: "$\\tan(x)$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "md-sd-3",
      prompt: "$(\\sin(2x))' = ?$",
      options: [
        { id: "a", text: "$\\cos(2x)$" },
        { id: "b", text: "$-2\\cos(2x)$" },
        { id: "c", text: "$2\\cos(2x)$" },
        { id: "d", text: "$2\\sin(2x)$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "md-sd-4",
      prompt: "$f'(x) > 0$ auf einem Intervall bedeutet:",
      options: [
        { id: "a", text: "$f$ fällt streng monoton" },
        { id: "b", text: "$f$ ist konstant" },
        { id: "c", text: "$f$ ist linksgekrümmt" },
        { id: "d", text: "$f$ steigt streng monoton" },
      ],
      correctOptionId: "d",
    },
    {
      id: "md-sd-5",
      prompt: "$f'(x_0) = 0$ und $f''(x_0) = -3$ ergibt:",
      options: [
        { id: "a", text: "Hochpunkt" },
        { id: "b", text: "Tiefpunkt" },
        { id: "c", text: "Wendepunkt" },
        { id: "d", text: "Polstelle" },
      ],
      correctOptionId: "a",
    },
    {
      id: "md-sd-6",
      prompt: "Tangentensteigung $m_t = 4$ → Normalensteigung $m_n = ?$",
      options: [
        { id: "a", text: "$-4$" },
        { id: "b", text: "$\\frac{1}{4}$" },
        { id: "c", text: "$-\\frac{1}{4}$" },
        { id: "d", text: "$4$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "md-sd-7",
      prompt: "$(7)' = ?$",
      options: [
        { id: "a", text: "$7$" },
        { id: "b", text: "$1$" },
        { id: "c", text: "$0$" },
        { id: "d", text: "$7x$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "md-sd-8",
      prompt: "$(\\sqrt{x})' = ?$",
      options: [
        { id: "a", text: "$\\frac{1}{\\sqrt{x}}$" },
        { id: "b", text: "$\\frac{1}{2\\sqrt{x}}$" },
        { id: "c", text: "$2\\sqrt{x}$" },
        { id: "d", text: "$\\frac{1}{2}x$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "md-sd-9",
      prompt: "$f''(x) > 0$ bedeutet, der Graph ist:",
      options: [
        { id: "a", text: "rechtsgekrümmt" },
        { id: "b", text: "linksgekrümmt" },
        { id: "c", text: "fallend" },
        { id: "d", text: "achsensymmetrisch" },
      ],
      correctOptionId: "b",
    },
    {
      id: "md-sd-10",
      prompt: "$(3x^2 - x)' = ?$",
      options: [
        { id: "a", text: "$6x$" },
        { id: "b", text: "$6x - 1$" },
        { id: "c", text: "$3x - 1$" },
        { id: "d", text: "$6x^2 - 1$" },
      ],
      correctOptionId: "b",
    },
  ],
};
