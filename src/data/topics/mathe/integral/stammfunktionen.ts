import { SORA_DEFAULT_DIALOGS } from "@/data/tutors";
import { STAMMFUNKTIONEN_STORY_GRAPH } from "@/data/stories/mathe/stammfunktionenGraph";
import type { TopicData } from "@/types/learning";

export const MATHE_INT_STAMMFUNKTIONEN: TopicData = {
  id: "mathe-int-stammfunktionen",
  trackId: "analysis",
  levelId: "fortgeschritten",
  chapterId: "mathe-analysis-integral",
  order: 1,
  topicArea: "Analysis",
  title: "Stammfunktionen bilden",
  subtitle:
    "Potenzregel rückwärts, Faktor- & Summenregel, lineare Verkettung (e^(ax+b), sin/cos) sowie Integrationskonstante + C.",
  playable: true,
  modulesMeta: {
    vn: { difficulty: "Einstieg", durationMinutes: 6, xpReward: 80 },
    quiz: { difficulty: "Basis", durationMinutes: 4, xpReward: 90 },
    calc: { difficulty: "Profi", durationMinutes: 7, xpReward: 130 },
    bughunt: { difficulty: "Anspruchsvoll", durationMinutes: 5, xpReward: 120 },
    drill: { difficulty: "Sprint 60s", durationMinutes: 1, xpReward: 100 },
  },
  storyMeta: {
    episodeTitle: STAMMFUNKTIONEN_STORY_GRAPH.episodeTitle,
    intro: STAMMFUNKTIONEN_STORY_GRAPH.intro,
  },
  storyGraph: STAMMFUNKTIONEN_STORY_GRAPH,
  bond_level_dialogs: SORA_DEFAULT_DIALOGS,
  vnSteps: [
    {
      id: "mis-vn-1",
      emotion: "happy",
      dialogue:
        "Willkommen in meinem absoluten Lieblingskapitel: **Integralrechnung**! Stell dir eine **Stammfunktion $F$** einfach wie Zeit zurückspulen vor – statt abzuleiten, suchst du die Funktion, deren Ableitung wieder genau $f$ ist. Und ja… das berühmte **$+C$** schleicht sich immer mit aufs Foto!",
      boardTitle: "1. Rückwärts ableiten & das legendäre + C",
      clearBoard: true,
      boardContent: [
        {
          id: "misb-1",
          kind: "formula",
          label: "Definition Stammfunktion",
          content: "F'(x) = f(x) \\quad \\Longleftrightarrow \\quad \\int f(x)\\,dx = F(x) + C",
          highlight: true,
        },
        {
          id: "misb-2",
          kind: "step",
          label: "Warum schmuggelt sich + C rein?",
          content:
            "Konstanten verschwinden beim Ableiten spurlos: $(x^3 + 5)' = 3x^2$ und $(x^3 - 42)' = 3x^2$. Alle Stammfunktionen unterscheiden sich also nur durch eine vertikale Verschiebung $+C$.",
        },
      ],
      choicePrompt: "Wie fühlst du dich zum Start in die Integralrechnung?",
      choices: [
        {
          id: "mis-ch-1a",
          label: "Easy, Rückwärts-Ableiten klingt nach meinem Ding – Naturtalent halt!",
          toneTag: "Selbstbewusst",
          responseText:
            "Oho, große Ansage schon auf Folie eins! Gefällt mir – dann schauen wir mal, ob dein Naturtalent gleich den ersten Tafel-Check überlebt.",
          responseEmotion: "happy",
        },
        {
          id: "mis-ch-1b",
          label: "Hilf mir, ich bin bei Stammfunktionen noch komplett lost…",
          toneTag: "Ehrlich",
          responseText:
            "Hey, null Panik! Dafür steh ich ja hier mit Kreide bewaffnet. Merk dir für den Anfang nur einen Sicherheits-Trick: Leite dein Ergebnis einfach 2 Sekunden im Kopf ab – stimmt's, bist du unbesiegbar!",
          responseEmotion: "thinking",
        },
      ],
    },
    {
      id: "mis-vn-2",
      emotion: "thinking",
      dialogue:
        "Für Potenzen gilt das gemütlichste Rezept der ganzen Analysis: **Exponent um $1$ erhöhen und durch den neuen Exponenten teilen**. Faktoren bleiben brav stehen, Summen gehen Stück für Stück. Probier's direkt selbst an der Tafel!",
      boardContent: [
        {
          id: "misb-3",
          kind: "formula",
          label: "Potenz-, Faktor- & Summenregel",
          content:
            "\\int x^n\\,dx = \\frac{1}{n+1}\\,x^{n+1} + C \\;(n \\neq -1), \\qquad \\int c\\,dx = c\\,x + C",
          highlight: true,
        },
        {
          id: "misb-4",
          kind: "step",
          label: "Kurzes Tafel-Beispiel",
          content:
            "$f(x) = 4x^3 - 2x + 5 \\;\\longrightarrow\\; F(x) = x^4 - x^2 + 5x + C$ (Probe: $F'(x) = 4x^3 - 2x + 5$ ✓)",
        },
      ],
      interaction: {
        kind: "input",
        badge: "Mini-Eingabe · Warm-up",
        prompt: "Dein Zug an der Tafel: Gib eine Stammfunktion $F(x)$ (ohne $+C$) zu $f(x) = 3x^2$ ein.",
        placeholder: "z. B. x^3",
        hint: "Exponent $2$ um $1$ erhöhen ergibt $3$, und $\\frac{3}{3}$ kürzt sich wunderbar zu $1$ weg!",
        answerSpec: {
          acceptedAnswers: ["x^3", "1x^3", "1*x^3", "3/3x^3"],
          unitRequired: false,
        },
        displayAnswer: "$F(x) = x^3$",
        correctDialogue:
          "Zack – genau $x^3$! Siehst du, wie elegant sich die $3$ wegkürzt? Ähm… ich grinse natürlich nur wegen der sauberen Potenzregel!",
        correctEmotion: "happy",
        wrongDialogue:
          "Noch nicht ganz! Erhöhe den Exponenten von $x^2$ auf $x^3$ und teile den Vorfaktor $3$ durch den neuen Exponenten $3$.",
        wrongEmotion: "thinking",
      },
    },
    {
      id: "mis-vn-3",
      emotion: "neutral",
      dialogue:
        "Jetzt kommt die offizielle Lieblingsfalle aller Mathelehrer: **Sinus und Kosinus**! Beim Ableiten dreht das **Vorzeichen-Karussell** vorwärts – beim Aufleiten fährst du exakt rückwärts. Schneller Reflex-Check direkt auf der Tafel!",
      boardTitle: "2. Vorzeichen-Karussell & Lineare Verkettung",
      clearBoard: true,
      boardContent: [
        {
          id: "misb-5",
          kind: "sketch",
          label: "Vorzeichen-Karussell",
          content:
            "**Ableiten →:** $\\sin(x) \\to \\cos(x) \\to -\\sin(x) \\to -\\cos(x) \\to \\sin(x)$  |  **Aufleiten ←:** einfach gegen die Pfeile zurück!",
        },
      ],
      interaction: {
        kind: "quick_check",
        badge: "Tafel-Check · Vorzeichen",
        prompt: "Welches unbestimmte Integral stimmt für $\\int \\sin(x)\\,dx$?",
        options: [
          {
            id: "a",
            label: "A",
            text: "$\\cos(x) + C$",
            wrongDialogue:
              "Halt! Leite $\\cos(x)$ mal schnell im Kopf ab – das ergibt $-\\sin(x)$, also genau das falsche Vorzeichen!",
            wrongEmotion: "strict",
          },
          {
            id: "b",
            label: "B",
            text: "$-\\cos(x) + C$",
          },
          {
            id: "c",
            label: "C",
            text: "$-\\sin(x) + C$",
            wrongDialogue:
              "Fast, aber Sinus bleibt beim Aufleiten nicht Sinus – schau einen Schritt rückwärts im Karussell!",
            wrongEmotion: "thinking",
          },
        ],
        correctOptionId: "b",
        correctDialogue:
          "Volltreffer! $(-\\cos(x))' = -(-\\sin(x)) = +\\sin(x)$. Nicht in die Minus-Falle getappt – ziemlich stark!",
        correctEmotion: "happy",
        explanationBlock: {
          id: "misb-5-check",
          kind: "formula",
          label: "Trigonometrische Grundintegrale",
          content:
            "\\int \\cos(x)\\,dx = \\sin(x) + C, \\qquad \\int \\sin(x)\\,dx = -\\cos(x) + C",
        },
      },
    },
    {
      id: "mis-vn-4",
      emotion: "strict",
      dialogue:
        "Jetzt der Analysis-Klassiker: **Lineare Verkettung** $f(ax + b)$! Weil beim Ableiten der Faktor $a$ herausspringt, stellen wir beim Aufleiten den Kehrwert $\\frac{1}{a}$ davor. Aber Achtung – ich hab an der Tafel absichtlich einen fiesen Fehler eingebaut. Findest du die falsche Zeile?",
      boardContent: [
        {
          id: "misb-6",
          kind: "formula",
          label: "Lineare Verkettung (Vorfaktor 1/a)",
          content:
            "\\int f(ax + b)\\,dx = \\frac{1}{a}\\,F(ax + b) + C \\quad (a \\neq 0)",
          highlight: true,
        },
      ],
      interaction: {
        kind: "board_click",
        badge: "Tafel-Klick · Mini-Bug-Hunt",
        prompt: "Gesucht ist eine Stammfunktion von $f(x) = e^{3x}$. Klicke die fehlerhafte Zeile direkt auf der Tafel an!",
        lines: [
          {
            id: "mis-bc-1",
            lineNumber: 1,
            label: "Innerer Term",
            content: "Linearer Exponent $3x$ mit innerem Faktor $a = 3$",
            wrongDialogue:
              "Zeile 1 ist völlig unschuldig! Der innere Term ist tatsächlich linear mit $a = 3$ – such weiter unten!",
            wrongEmotion: "thinking",
          },
          {
            id: "mis-bc-2",
            lineNumber: 2,
            label: "Stammfunktion",
            content: "$F(x) = 3e^{3x} + C$",
          },
          {
            id: "mis-bc-3",
            lineNumber: 3,
            label: "Kontroll-Idee",
            content: "Probe: Ableitung $F'(x)$ muss wieder $e^{3x}$ ergeben",
            wrongDialogue:
              "Die Idee in Zeile 3 ist sogar Gold wert – genau diese Probe entlarvt nämlich die Zeile darüber!",
            wrongEmotion: "thinking",
          },
        ],
        targetLineNumber: 2,
        correctionLabel: "Saubere Stammfunktion mit 1/a",
        correctionLatex:
          "F(x) = \\frac{1}{3}e^{3x} + C \\quad \\Big(\\text{Probe: } \\frac{1}{3} \\cdot 3e^{3x} = e^{3x}\\Big)",
        correctDialogue:
          "Ha, eiskalt enttarnt! $(3e^{3x})'$ wäre $9e^{3x}$ gewesen – du hast dich von meinem Köder nicht mal kurz täuschen lassen!",
        correctEmotion: "happy",
        wrongDialogue: "Die Zeile ist sauber – schau mal, wo beim Aufleiten multipliziert statt geteilt wurde!",
        wrongEmotion: "thinking",
      },
    },
    {
      id: "mis-vn-5",
      emotion: "thinking",
      dialogue:
        "Noch ein letztes kleines Highlight für deine Formelsammlung: Was passiert eigentlich im Sonderfall $n = -1$, also bei $\\frac{1}{x}$? Da würde die Potenzregel durch $0$ teilen – zum Glück rettet uns $(\\ln x)' = \\frac{1}{x}$!",
      boardTitle: "3. Sonderfall 1/x & Dein Zwischenfazit",
      clearBoard: true,
      boardContent: [
        {
          id: "misb-7",
          kind: "formula",
          label: "Sonderfall n = -1",
          content: "\\int \\frac{1}{x}\\,dx = \\ln|x| + C \\quad (x \\neq 0)",
          highlight: true,
        },
        {
          id: "misb-8",
          kind: "merksatz",
          label: "Grenze der 1/a-Regel",
          content:
            "Der Trick $\\frac{1}{a}F(ax+b)$ klappt **nur für lineare** innere Terme (wie $3x-1$ oder $-2x$) – niemals für $e^{x^2}$!",
        },
      ],
      choicePrompt: "Kurzer Stimmungs-Check vor dem Abschluss:",
      choices: [
        {
          id: "mis-ch-2a",
          label: "Alles klar, ich könnte die Tafel gerade selbst übernehmen!",
          toneTag: "Frech",
          responseText:
            "Äh, warte mal – erst meine Fangfragen knacken und jetzt auch noch meinen Job wollen?! …Okay, du hast dir das Grinsen heute ehrlich verdient.",
          responseEmotion: "happy",
        },
        {
          id: "mis-ch-2b",
          label: "Die 3-Sekunden-Probe rettet mich – gib mir noch einen letzten Spick-Tipp!",
          toneTag: "Clever",
          responseText:
            "Sehr smarte Taktik! Hier mein absoluter Favorit für jede Klausur: Schau vor jedem Aufleiten kurz nach einem Faktor im Exponenten oder Argument – dann vergisst du $\\frac{1}{a}$ nie wieder!",
          responseEmotion: "happy",
          extraBoardBlock: {
            id: "misb-8-extra",
            kind: "step",
            label: "Soras 2-Sekunden-Checkliste",
            content:
              "**1.** Innerer linearer Faktor $a$? → $\\frac{1}{a}$ davor · **2.** $\\sin$/$\\cos$? → Vorzeichen-Probe · **3.** Unbestimmtes Integral? → $+C$ nicht vergessen!",
          },
        },
      ],
    },
    {
      id: "mis-vn-6",
      emotion: "happy",
      dialogue:
        "Richtig starke Runde an der Tafel! Alle Stammfunktions-Werkzeuge sitzen – lass uns kurz Bilanz ziehen, und dann schnappst du dir direkt das Quiz!",
      boardContent: [
        {
          id: "misb-9",
          kind: "heading",
          content: "Stammfunktionen gesichert – bereit für den Praxistest!",
        },
      ],
    },
  ],
  quizQuestions: [
    {
      id: "mis-q1",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt: "Welche Funktion $F$ ist eine Stammfunktion von $f(x) = 4x^3$?",
      hint: "Erhöhe den Exponenten $3$ um $1$ und teile den Vorfaktor $4$ durch $4$.",
      options: [
        { id: "a", label: "A", text: "$F(x) = 12x^2$" },
        { id: "b", label: "B", text: "$F(x) = x^4$" },
        { id: "c", label: "C", text: "$F(x) = 4x^4$" },
        { id: "d", label: "D", text: "$F(x) = \\frac{1}{4}x^4$" },
      ],
      correctOptionId: "b",
      explanation: "$\\int 4x^3\\,dx = \\frac{4}{4}x^4 + C = x^4 + C$. Probe: $(x^4)' = 4x^3$.",
    },
    {
      id: "mis-q2",
      format: "multiple_choice",
      difficulty: "Basis",
      prompt: "Bestimme das unbestimmte Integral $\\int e^{5x}\\,dx$.",
      hint: "Lineare Verkettung mit $a = 5$: Welcher Vorfaktor steht vor $e^{5x}$?",
      options: [
        { id: "a", label: "A", text: "$5e^{5x} + C$" },
        { id: "b", label: "B", text: "$e^{5x} + C$" },
        { id: "c", label: "C", text: "$\\frac{1}{5}e^{5x} + C$" },
        { id: "d", label: "D", text: "$\\frac{1}{5}e^{6x} + C$" },
      ],
      correctOptionId: "c",
      explanation:
        "Durch den Vorfaktor $\\frac{1}{5}$ kürzt sich die innere Ableitung $5$ bei der Probe weg: $\\left(\\frac{1}{5}e^{5x}\\right)' = e^{5x}$.",
    },
    {
      id: "mis-q3",
      format: "true_false",
      difficulty: "Standard",
      prompt:
        "**Richtig oder Falsch?** Die Funktion $F(x) = \\cos(x)$ ist eine Stammfunktion von $f(x) = \\sin(x)$.",
      hint: "Mache die 2-Sekunden-Probe: Was ist $(\\cos(x))'$?",
      options: [
        { id: "a", label: "R", text: "Richtig – $(\\cos(x))' = \\sin(x)$" },
        { id: "b", label: "F", text: "Falsch – richtig ist $F(x) = -\\cos(x)$" },
      ],
      correctOptionId: "b",
      explanation:
        "Da $(\\cos(x))' = -\\sin(x)$ gilt, benötigt die Stammfunktion von $\\sin(x)$ ein Minuszeichen: $(-\\cos(x))' = \\sin(x)$.",
    },
    {
      id: "mis-q4",
      format: "multiple_choice",
      difficulty: "Standard",
      prompt:
        "Gesucht ist jene Stammfunktion $F$ von $f(x) = 2x$, deren Graph durch den Punkt $P(0 \\mid 3)$ verläuft.",
      hint: "Bilde zuerst $F(x) = x^2 + C$ und setze $F(0) = 3$ ein.",
      options: [
        { id: "a", label: "A", text: "$F(x) = x^2 + 3$" },
        { id: "b", label: "B", text: "$F(x) = 2x^2 + 3$" },
        { id: "c", label: "C", text: "$F(x) = x^2 - 3$" },
        { id: "d", label: "D", text: "$F(x) = 3x^2$" },
      ],
      correctOptionId: "a",
      explanation: "Aus $F(x) = x^2 + C$ und $F(0) = 0^2 + C = 3$ folgt $C = 3$, also $F(x) = x^2 + 3$.",
    },
    {
      id: "mis-q5",
      format: "multiple_choice",
      difficulty: "Anspruchsvoll",
      prompt: "Welche Funktion ist eine Stammfunktion von $f(x) = \\sin(2x)$?",
      hint: "Achte gleichzeitig auf das Vorzeichen von $\\int \\sin$ UND den Faktor $\\frac{1}{2}$!",
      options: [
        { id: "a", label: "A", text: "$\\frac{1}{2}\\cos(2x)$" },
        { id: "b", label: "B", text: "$-2\\cos(2x)$" },
        { id: "c", label: "C", text: "$-\\frac{1}{2}\\cos(2x)$" },
        { id: "d", label: "D", text: "$-\\cos(2x)$" },
      ],
      correctOptionId: "c",
      explanation:
        "Probe: $\\left(-\\frac{1}{2}\\cos(2x)\\right)' = -\\frac{1}{2} \\cdot (-\\sin(2x)) \\cdot 2 = \\sin(2x)$ ✓.",
    },
  ],
  calcTasks: [
    {
      id: "mis-c1",
      difficulty: "Basis",
      prompt:
        "Gib eine Stammfunktion $F(x)$ (ohne $+C$) zu $f(x) = x^2$ an. *(Schreibweisen wie `x^3/3` oder `1/3x^3` werden automatisch erkannt.)*",
      placeholder: "z. B. x^3/3 oder 1/3x^3",
      hint: "Potenzregel mit $n=2$: $\\frac{1}{2+1}x^{2+1} = \\frac{1}{3}x^3$.",
      acceptedAnswers: ["x^3/3", "1/3x^3", "(1/3)x^3", "1/3*x^3"],
      unitRequired: false,
      displayAnswer: "$F(x) = \\frac{1}{3}x^3$",
      explanation: "Nach der Potenzregel gilt $\\int x^2\\,dx = \\frac{1}{3}x^3$ (Probe: $(\\frac{1}{3}x^3)' = x^2$).",
    },
    {
      id: "mis-c2",
      difficulty: "Basis",
      prompt:
        "Bilde eine Stammfunktion $F(x)$ (ohne $+C$) zu $f(x) = 4x^3 - 2x$. *(z. B. `x^4-x^2`)*",
      placeholder: "z. B. x^4-x^2",
      hint: "Integriere beide Summanden getrennt: $\\int 4x^3\\,dx = x^4$ und $\\int 2x\\,dx = x^2$.",
      acceptedAnswers: ["x^4-x^2", "1x^4-1x^2", "-x^2+x^4"],
      unitRequired: false,
      displayAnswer: "$F(x) = x^4 - x^2$",
      explanation: "Gliedweises Aufleiten liefert $F(x) = \\frac{4}{4}x^4 - \\frac{2}{2}x^2 = x^4 - x^2$.",
    },
    {
      id: "mis-c3",
      difficulty: "Standard",
      prompt:
        "Gib eine Stammfunktion $F(x)$ (ohne $+C$) von $f(x) = e^{2x}$ an. *(z. B. `0,5e^(2x)` oder `1/2e^(2x)`)*",
      placeholder: "z. B. 1/2e^(2x) oder 0,5e^(2x)",
      hint: "Lineare Verkettung mit $a = 2$: stelle $\\frac{1}{2}$ (bzw. $0{,}5$) vor $e^{2x}$.",
      acceptedAnswers: [
        "1/2e^(2x)",
        "1/2e^2x",
        "0.5e^(2x)",
        "0.5e^2x",
        "e^(2x)/2",
        "e^2x/2",
      ],
      unitRequired: false,
      displayAnswer: "$F(x) = \\frac{1}{2}e^{2x}$",
      explanation: "Nach der linearen Verkettung gilt $\\int e^{2x}\\,dx = \\frac{1}{2}e^{2x} + C$.",
    },
    {
      id: "mis-c4",
      difficulty: "Standard",
      prompt:
        "Bestimme die Integrationskonstante $C$, sodass $F(x) = x^2 + C$ eine Stammfunktion von $f(x) = 2x$ mit der Bedingung $F(2) = 9$ ist.",
      placeholder: "z. B. 5",
      hint: "Setze $x = 2$ in $F(x) = x^2 + C$ ein und löse $4 + C = 9$.",
      expectedValue: 5,
      tolerance: 0.01,
      unitRequired: false,
      displayAnswer: "$C = 5$",
      explanation: "$F(2) = 2^2 + C = 4 + C = 9 \\Rightarrow C = 5$.",
    },
  ],
  bugHuntItems: [
    {
      id: "mis-bh1",
      difficulty: "Basis",
      title: "Lineare Verkettung bei e^(3x)",
      problemStatement: "Gesucht ist eine Stammfunktion $F(x)$ von $f(x) = e^{3x}$.",
      lines: [
        { lineNumber: 1, label: "Innere Funktion", content: "Linearer Exponent $3x$ mit Faktor $a = 3$" },
        { lineNumber: 2, label: "Stammfunktion", content: "$F(x) = 3e^{3x}$" },
        { lineNumber: 3, label: "Probe-Notiz", content: "Ableiten von $F$ muss wieder $f(x) = e^{3x}$ ergeben" },
      ],
      buggyLineNumber: 2,
      hint: "Mache die Ableitungsprobe für Zeile 2: Was ergibt $(3e^{3x})'$?",
      correctionFormula: "F(x) = \\frac{1}{3}e^{3x} \\quad \\Big(\\text{Probe: } \\frac{1}{3}\\cdot 3e^{3x} = e^{3x}\\Big)",
      explanation:
        "In Zeile 2 wurde mit $3$ multipliziert statt durch $3$ zu teilen! $(3e^{3x})'$ ergäbe $9e^{3x}$ statt $e^{3x}$.",
    },
    {
      id: "mis-bh2",
      difficulty: "Standard",
      title: "Vorzeichen beim Aufleiten von sin(x)",
      problemStatement: "Gesucht ist eine Stammfunktion zu $f(x) = 2\\sin(x)$.",
      lines: [
        { lineNumber: 1, label: "Faktorregel", content: "$\\int 2\\sin(x)\\,dx = 2 \\cdot \\int \\sin(x)\\,dx$" },
        { lineNumber: 2, label: "Stammfunktion", content: "$F(x) = 2\\cos(x) + C$" },
      ],
      buggyLineNumber: 2,
      hint: "Leite $2\\cos(x)$ im Kopf ab – stimmt das Vorzeichen?",
      correctionFormula: "F(x) = -2\\cos(x) + C",
      explanation:
        "Da $(\\cos(x))' = -\\sin(x)$ gilt, fehlt in Zeile 2 das Minuszeichen: $(-2\\cos(x))' = +2\\sin(x)$.",
    },
    {
      id: "mis-bh3",
      difficulty: "Basis",
      title: "Konstanten Summanden nicht vergessen!",
      problemStatement: "Bilde eine Stammfunktion $F(x)$ zu $f(x) = 6x^2 + 5$.",
      lines: [
        { lineNumber: 1, label: "Erster Summand", content: "$\\int 6x^2\\,dx = \\frac{6}{3}x^3 = 2x^3$" },
        { lineNumber: 2, label: "Zweiter Summand", content: "Konstante $5$ fällt weg, also $F(x) = 2x^3 + C$" },
      ],
      buggyLineNumber: 2,
      hint: "Fällt eine Konstante beim Ableiten oder beim Aufleiten weg?",
      correctionFormula: "\\int (6x^2 + 5)\\,dx = 2x^3 + 5x + C",
      explanation:
        "Beim **Ableiten** fällt $+5$ weg – beim **Aufleiten** wird aus der Konstanten $5$ hingegen $+5x$!",
    },
  ],
  speedDrillItems: [
    {
      id: "mis-sd-1",
      prompt: "$\\int x^3\\,dx = ?$",
      options: [
        { id: "a", text: "$3x^2 + C$" },
        { id: "b", text: "$\\frac{1}{4}x^4 + C$" },
        { id: "c", text: "$4x^4 + C$" },
        { id: "d", text: "$\\frac{1}{3}x^4 + C$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mis-sd-2",
      prompt: "$\\int 1\\,dx = ?$",
      options: [
        { id: "a", text: "$0$" },
        { id: "b", text: "$1 + C$" },
        { id: "c", text: "$x + C$" },
        { id: "d", text: "$\\frac{1}{2}x^2 + C$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mis-sd-3",
      prompt: "$\\int e^x\\,dx = ?$",
      options: [
        { id: "a", text: "$e^x + C$" },
        { id: "b", text: "$x e^x + C$" },
        { id: "c", text: "$\\ln(x) + C$" },
        { id: "d", text: "$e^{x+1} + C$" },
      ],
      correctOptionId: "a",
    },
    {
      id: "mis-sd-4",
      prompt: "$\\int e^{4x}\\,dx = ?$",
      options: [
        { id: "a", text: "$4e^{4x} + C$" },
        { id: "b", text: "$\\frac{1}{4}e^{4x} + C$" },
        { id: "c", text: "$e^{4x} + C$" },
        { id: "d", text: "$\\frac{1}{5}e^{5x} + C$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mis-sd-5",
      prompt: "$\\int \\cos(x)\\,dx = ?$",
      options: [
        { id: "a", text: "$-\\sin(x) + C$" },
        { id: "b", text: "$\\sin(x) + C$" },
        { id: "c", text: "$-\\cos(x) + C$" },
        { id: "d", text: "$\\tan(x) + C$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mis-sd-6",
      prompt: "$\\int \\sin(x)\\,dx = ?$",
      options: [
        { id: "a", text: "$\\cos(x) + C$" },
        { id: "b", text: "$-\\sin(x) + C$" },
        { id: "c", text: "$-\\cos(x) + C$" },
        { id: "d", text: "$\\sin(x) + C$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mis-sd-7",
      prompt: "$\\int \\frac{1}{x}\\,dx$ (für $x > 0$) $= ?$",
      options: [
        { id: "a", text: "$\\ln(x) + C$" },
        { id: "b", text: "$-\\frac{1}{x^2} + C$" },
        { id: "c", text: "$\\frac{1}{2}x^2 + C$" },
        { id: "d", text: "$e^x + C$" },
      ],
      correctOptionId: "a",
    },
    {
      id: "mis-sd-8",
      prompt: "$\\int 6x^2\\,dx = ?$",
      options: [
        { id: "a", text: "$12x + C$" },
        { id: "b", text: "$6x^3 + C$" },
        { id: "c", text: "$2x^3 + C$" },
        { id: "d", text: "$3x^3 + C$" },
      ],
      correctOptionId: "c",
    },
    {
      id: "mis-sd-9",
      prompt: "$\\int e^{-x}\\,dx = ?$",
      options: [
        { id: "a", text: "$e^{-x} + C$" },
        { id: "b", text: "$-e^{-x} + C$" },
        { id: "c", text: "$e^x + C$" },
        { id: "d", text: "$-e^x + C$" },
      ],
      correctOptionId: "b",
    },
    {
      id: "mis-sd-10",
      prompt: "Wann ist $F$ eine Stammfunktion von $f$?",
      options: [
        { id: "a", text: "$f'(x) = F(x)$" },
        { id: "b", text: "$F'(x) = f(x)$" },
        { id: "c", text: "$F(x) = 0$" },
        { id: "d", text: "$F''(x) = f(x)$" },
      ],
      correctOptionId: "b",
    },
  ],
};
