import type { StoryGraph } from "@/types/story";

/**
 * Engine v2 Gold-Standard StoryGraph (22 Nodes) for
 * Analysis · Fortgeschritten · Integralrechnung · 01 Stammfunktionen bilden
 */
export const STAMMFUNKTIONEN_STORY_GRAPH: StoryGraph = {
  id: "mathe-int-stammfunktionen-v2",
  startNodeId: "n01-intro",
  episodeTitle: "Rückwärts ableiten & das Geheimnis von + C",
  intro:
    "Sora wartet mit Kreide an der Tafel: Vom Potenz-Aufbau über das Vorzeichen-Karussell bis zur 1/a-Falle bei e-Funktionen – meisterst du ihre Hauptstunde?",
  nodes: {
    /* -------------------------------------------------------------------- */
    /* Act 1: Warm Welcome & Real Multi-Node Banter Branch                  */
    /* -------------------------------------------------------------------- */
    "n01-intro": {
      id: "n01-intro",
      type: "dialogue",
      emotion: "happy",
      stagePosition: "right",
      text: "Endlich da! Willkommen in meinem absoluten Lieblingskapitel: **Integralrechnung**! Stell dir eine **Stammfunktion $F$** einfach wie Zeit-Zurückspulen vor – statt abzuleiten, suchen wir die Funktion, die abgeleitet wieder exakt $f$ ergibt.",
      boardAction: {
        mode: "replace",
        boardTitle: "1. Idee der Stammfunktion & Potenzfunktionen",
        lines: [
          {
            id: "b-def",
            kind: "formula",
            label: "Definition Stammfunktion",
            content: "F'(x) = f(x) \\quad \\Longleftrightarrow \\quad \\int f(x)\\,dx = F(x) + C",
            status: "highlight",
          },
        ],
      },
      next: "n02-opening-choice",
    },

    "n02-opening-choice": {
      id: "n02-opening-choice",
      type: "choice",
      emotion: "thinking",
      stagePosition: "center",
      text: "Bevor ich gleich die Tafel fülle – Hand aufs Herz: Wie sieht dein aktuelles Verhältnis zu dem geschwungenen $\\int$-Zeichen aus?",
      choicePrompt: "Wie steigst du in Soras Hauptstunde ein?",
      choices: [
        {
          id: "ch-confident",
          label: "Easy – ich bin eben ein Naturtalent. Her mit den Integralen!",
          toneTag: "Frech",
          setFlags: { choseConfident: true },
          affectionDelta: 2,
          next: "n03a-confident-1",
        },
        {
          id: "ch-lost",
          label: "Rette mich vor dem Integral – ich bin noch komplett lost!",
          toneTag: "Ehrlich",
          setFlags: { choseLost: true },
          affectionDelta: 2,
          next: "n03b-lost-1",
        },
      ],
    },

    /* Branch A: Confident banter (2 dedicated reaction nodes) */
    "n03a-confident-1": {
      id: "n03a-confident-1",
      type: "dialogue",
      emotion: "smug",
      stagePosition: "close_up",
      text: "Oho, Naturtalent-Ansage schon nach dreißig Sekunden?! Mutig, mutig… genau für solche Sprüche sammle ich heimlich meine fiesesten Vorzeichen- und $+C$-Fallen!",
      next: "n04a-confident-2",
    },

    "n04a-confident-2": {
      id: "n04a-confident-2",
      type: "dialogue",
      emotion: "happy",
      stagePosition: "lean_desk",
      text: "Aber ehrlich? Mir gefällt dein Selbstvertrauen! Ich merk mir das ‚Naturtalent‘ ganz genau – mal schauen, ob du am Ende immer noch so breit grinst. Auf geht's an die Tafel!",
      next: "n05-plus-c",
    },

    /* Branch B: Rescue banter (2 dedicated reaction nodes) */
    "n03b-lost-1": {
      id: "n03b-lost-1",
      type: "dialogue",
      emotion: "happy",
      stagePosition: "center",
      text: "Haha, tief durchatmen – Notfall-Mathe-Rettung ist im Dienst! Versprochen: Das geschwungene $\\int$-Zeichen sieht bloß dramatisch aus, ist aber eigentlich super zahm.",
      next: "n04b-lost-2",
    },

    "n04b-lost-2": {
      id: "n04b-lost-2",
      type: "dialogue",
      emotion: "thinking",
      stagePosition: "lean_desk",
      text: "Wir bauen heute jede Funktion Zeile für Zeile wie Bausteine zusammen. Und mein bester Anti-Panik-Trick: Leite dein Ergebnis einfach zwei Sekunden im Kopf ab – kommt $f(x)$ raus, bist du unbesiegbar!",
      next: "n05-plus-c",
    },

    /* -------------------------------------------------------------------- */
    /* Act 2: Persistent Line-by-Line Board Build of a Power Function       */
    /* -------------------------------------------------------------------- */
    "n05-plus-c": {
      id: "n05-plus-c",
      type: "board_append",
      emotion: "strict",
      stagePosition: "close_up",
      text: "Zuerst der legendäre Running Gag jeder Mathe-Klausur: Warum schmuggelt sich beim unbestimmten Integral immer ein **$+ C$** dahinter? Ganz einfach – Konstanten lösen sich beim Ableiten komplett in Luft auf!",
      boardAction: {
        mode: "append",
        lines: [
          {
            id: "b-plusc",
            kind: "step",
            label: "Warum immer + C?",
            content:
              "$(x^3 + 5)' = 3x^2$ und $(x^3 - 42)' = 3x^2$ → Alle Stammfunktionen unterscheiden sich nur um eine Konstante $+C$.",
          },
        ],
      },
      next: "n06-power-rule",
    },

    "n06-power-rule": {
      id: "n06-power-rule",
      type: "board_append",
      emotion: "explaining",
      stagePosition: "right",
      text: "Für Potenzen brauchst du nur ein einziges gemütliches Rezept: **Exponent um $1$ erhöhen und durch den neuen Exponenten teilen**. Faktoren bleiben stehen, Summen gehen Stück für Stück!",
      boardAction: {
        mode: "append",
        lines: [
          {
            id: "b-pow-rule",
            kind: "formula",
            label: "Potenz- & Summenregel",
            content:
              "\\int x^n\\,dx = \\frac{1}{n+1}\\,x^{n+1} + C \\;(n \\neq -1), \\qquad \\int c\\,dx = c\\,x + C",
            status: "highlight",
          },
        ],
      },
      next: "n07-power-step1",
    },

    "n07-power-step1": {
      id: "n07-power-step1",
      type: "board_append",
      emotion: "neutral",
      stagePosition: "right",
      text: "Bauen wir eine Potenzfunktion direkt live an der Tafel auf: $f(x) = 3x^2 + 4x$. Den ersten Summanden mache ich vor – aus $3x^2$ wird $\\frac{3}{3}x^3 = x^3$. Und jetzt kommst du ins Spiel!",
      boardAction: {
        mode: "append",
        lines: [
          {
            id: "b-pow-line1",
            kind: "step",
            label: "Schritt 1 · Potenzfunktion aufbauen",
            content:
              "Aufgabe: $f(x) = 3x^2 + 4x$ → Erster Summand: $\\int 3x^2\\,dx = \\frac{3}{3}x^3 = x^3$.",
          },
        ],
      },
      next: "n08-input-power",
    },

    /* Mini-Eingabe #1 (Fault-tolerant via answerChecker.ts + detects missing "+ C" flag!) */
    "n08-input-power": {
      id: "n08-input-power",
      type: "math_input",
      emotion: "happy",
      stagePosition: "right",
      text: "Schreib die komplette Stammfunktion zu $f(x) = 3x^2 + 4x$ direkt an die Tafel – und psst: vergiss unser berühmtes **$+ C$** nicht!",
      interaction: {
        kind: "math_input",
        badge: "Mini-Eingabe 1 · Potenzfunktion",
        prompt:
          "Gib die Stammfunktion $F(x)$ zu $f(x) = 3x^2 + 4x$ ein *(z. B. `x^3+2x^2+C`)*.",
        placeholder: "z. B. x^3+2x^2+C",
        hint: "Erster Summand ist $x^3$. Für $4x = 4x^1$ erhöhst du auf $x^2$ und teilst $4$ durch $2$ → $+2x^2$ (und $+C$!).",
        answerSpec: {
          acceptedAnswers: [
            "x^3+2x^2",
            "x^3+2x^2+c",
            "1x^3+2x^2",
            "2x^2+x^3",
            "2x^2+x^3+c",
          ],
          unitRequired: false,
        },
        displayAnswer: "$F(x) = x^3 + 2x^2 + C$",
        correctText:
          "Blitzsauber – $x^3 + 2x^2 + C$ inklusive Konstante! Probe: $(x^3 + 2x^2)' = 3x^2 + 4x$ ✓!",
        correctEmotion: "happy",
        wrongText:
          "Fast! Der erste Summand ist $x^3$. Beim zweiten ($4x^1$) wird aus dem Exponenten eine $2$ und $\\frac{4}{2} = 2$ → probier's noch mal!",
        wrongEmotion: "thinking",
        inputPatternFlags: [
          {
            flag: "forgotC",
            value: true,
            whenRawMissing: "\\+\\s*c\\s*$",
            overrideText:
              "Rechnerisch blitzsauber: $x^3 + 2x^2$ stimmt aufs Haar! Aaaaber… wo ist mein geliebtes **$+ C$** abgeblieben?! Ich lasse es durchgehen, aber ich merk mir das!",
            overrideEmotion: "strict",
            overrideStagePosition: "close_up",
          },
          {
            flag: "rememberedC",
            value: true,
            whenRawMatches: "\\+\\s*c\\s*$",
          },
        ],
        successBoardLines: [
          {
            id: "b-pow-final",
            kind: "formula",
            label: "Schritt 2 · Fertige Potenz-Stammfunktion",
            content: "\\int (3x^2 + 4x)\\,dx = x^3 + 2x^2 + C \\quad \\checkmark",
            status: "highlight",
          },
        ],
      },
      next: "n09-callback-1",
    },

    /* Flag Callback #1 */
    "n09-callback-1": {
      id: "n09-callback-1",
      type: "dialogue",
      emotion: "happy",
      stagePosition: "close_up",
      text: "Die Potenzregel sitzt schon mal bombenfest – schau dir an, wie sauber das jetzt an der Tafel steht!",
      variants: [
        {
          when: { all: [{ hasFlag: "forgotC" }, { hasFlag: "choseConfident" }] },
          text: "Haha, Moment mal – erst groß als ‚Naturtalent‘ auftreten und mir dann direkt das arme $+C$ unterschlagen? Okay, dein Term war dafür wirklich super elegant!",
          emotion: "happy",
          stagePosition: "close_up",
        },
        {
          when: { hasFlag: "forgotC" },
          text: "Der Rechenweg saß super – und das kleine $+C$-Abenteuer merkst du dir nach meinem Blick jetzt garantiert für jede Klausur!",
          emotion: "happy",
          stagePosition: "close_up",
        },
        {
          when: { hasFlag: "choseConfident" },
          text: "Okay, ich geb's zu: Deine Naturtalent-Ansage war nicht nur Show – sogar an das $+C$ hast du ohne Zucken gedacht!",
          emotion: "happy",
          stagePosition: "close_up",
        },
        {
          when: { hasFlag: "choseLost" },
          text: "Von ‚rette mich vor dem Integral‘ zu einer lupenreinen Stammfunktion inklusive $+C$ in zwei Minuten – was für ein Start!",
          emotion: "happy",
          stagePosition: "close_up",
        },
      ],
      next: "n10-trig-setup",
    },

    /* -------------------------------------------------------------------- */
    /* Act 3: Vorzeichen-Karussell & Inline Quick-Check                     */
    /* -------------------------------------------------------------------- */
    "n10-trig-setup": {
      id: "n10-trig-setup",
      type: "board_append",
      emotion: "neutral",
      stagePosition: "right",
      text: "Wischen wir kurz frisch für Teil 2! Bei **Sinus und Kosinus** passieren die häufigsten Flüchtigkeitsfehler – zum Glück rettet uns das **Vorzeichen-Karussell**: Ableiten im Uhrzeigersinn, Aufleiten exakt rückwärts!",
      boardAction: {
        mode: "replace",
        boardTitle: "2. Vorzeichen-Karussell & e-Funktion (1/a-Regel)",
        lines: [
          {
            id: "b-trig-wheel",
            kind: "sketch",
            label: "Vorzeichen-Karussell",
            content:
              "**Ableiten →:** $\\sin(x) \\to \\cos(x) \\to -\\sin(x) \\to -\\cos(x) \\to \\sin(x)$  |  **Aufleiten ←:** einfach gegen die Pfeile zurück!",
          },
        ],
      },
      next: "n11-quiz-sin",
    },

    /* Inline Quick-Check */
    "n11-quiz-sin": {
      id: "n11-quiz-sin",
      type: "quiz",
      emotion: "thinking",
      text: "Kurzer Reflex-Check ohne langes Grübeln: Welche Stammfunktion passt zu $\\sin(x)$?",
      interaction: {
        kind: "quiz",
        badge: "Quick-Check · Vorzeichen-Karussell",
        prompt: "Was ergibt das unbestimmte Integral $\\int \\sin(x)\\,dx$?",
        options: [
          {
            id: "a",
            label: "A",
            text: "$\\cos(x) + C$",
            wrongText:
              "Stopp – kurze Ableitungsprobe! $(\\cos x)' = -\\sin x$, da fehlt also noch ein Minus!",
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
            wrongText:
              "Fast, aber Sinus bleibt beim Aufleiten nicht Sinus – geh einen Schritt rückwärts im Karussell!",
            wrongEmotion: "thinking",
          },
        ],
        correctOptionId: "b",
        correctText:
          "Volltreffer! $(-\\cos x)' = -(-\\sin x) = +\\sin x$. Nicht in die berühmte Minus-Falle getappt!",
        correctEmotion: "happy",
        setFlagsOnMistake: { trigSlipped: true },
        successBoardLines: [
          {
            id: "b-trig-formulas",
            kind: "formula",
            label: "Grundintegrale Sinus & Kosinus",
            content:
              "\\int \\cos(x)\\,dx = \\sin(x) + C, \\qquad \\int \\sin(x)\\,dx = -\\cos(x) + C",
            status: "highlight",
          },
        ],
      },
      next: "n12-efunc-rule",
    },

    /* -------------------------------------------------------------------- */
    /* Act 4: Persistent Line-by-Line Build of e-Function + Bug-Hunt (1/a)  */
    /* -------------------------------------------------------------------- */
    "n12-efunc-rule": {
      id: "n12-efunc-rule",
      type: "board_append",
      emotion: "explaining",
      stagePosition: "right",
      text: "Jetzt kommt der absolute Analysis-Klassiker: die **e-Funktion mit linearer Verkettung** $f(ax + b)$! Weil beim Ableiten der Faktor $a$ herausfällt, stellen wir beim Aufleiten den Kehrwert $\\frac{1}{a}$ davor.",
      boardAction: {
        mode: "append",
        lines: [
          {
            id: "b-lin-rule",
            kind: "formula",
            label: "Lineare Verkettung (Vorfaktor 1/a)",
            content:
              "\\int f(ax + b)\\,dx = \\frac{1}{a}\\,F(ax + b) + C \\quad (a \\neq 0)",
            status: "highlight",
          },
        ],
      },
      next: "n13-efunc-step1",
    },

    "n13-efunc-step1": {
      id: "n13-efunc-step1",
      type: "board_append",
      emotion: "strict",
      text: "Schau dir mal diesen Tafel-Entwurf für $f(x) = e^{3x}$ an: Ich habe absichtlich einen fiesen Klassiker-Fehler eingebaut. Findest du die fehlerhafte Zeile?",
      boardAction: {
        mode: "append",
        lines: [
          {
            id: "b-efunc-task",
            kind: "step",
            label: "Tafel-Aufbau · e-Funktion",
            content:
              "Aufgabe: Bilde eine Stammfunktion $F(x)$ zu $f(x) = e^{3x}$ (linearer Exponent $3x$ mit $a = 3$).",
          },
        ],
      },
      next: "n14-bughunt-efunc",
    },

    /* Tafel-Klick / Bug-Hunt: fehlender Faktor 1/a */
    "n14-bughunt-efunc": {
      id: "n14-bughunt-efunc",
      type: "bug_hunt",
      emotion: "thinking",
      text: "Klick genau die Zeile an, in der der entscheidende Faktor fehlt!",
      interaction: {
        kind: "bug_hunt",
        badge: "Tafel-Klick · Fehlender Faktor 1/a",
        prompt:
          "Gesucht ist $\\int e^{3x}\\,dx$. Eine Zeile im Entwurf ist falsch – klick sie direkt an!",
        lines: [
          {
            id: "bh-e-1",
            lineNumber: 1,
            label: "Exponent analysieren",
            content: "Linearer Term $3x$ → innerer Faktor $a = 3$",
            wrongText:
              "Zeile 1 ist völlig unschuldig – der lineare Faktor ist wirklich $a = 3$. Such eine Zeile weiter unten!",
            wrongEmotion: "thinking",
          },
          {
            id: "bh-e-2",
            lineNumber: 2,
            label: "Stammfunktion",
            content: "$F(x) = e^{3x} + C$",
          },
          {
            id: "bh-e-3",
            lineNumber: 3,
            label: "Kontroll-Regel",
            content: "Probe: Ableitung $F'(x)$ muss wieder exakt $e^{3x}$ ergeben",
            wrongText:
              "Zeile 3 ist sogar dein bestes Werkzeug! Leite Zeile 2 mal testweise ab – kommt wirklich $e^{3x}$ raus?",
            wrongEmotion: "thinking",
          },
        ],
        targetLineNumber: 2,
        correctionLabel: "Korrektur mit Vorfaktor 1/a = 1/3",
        correctionLatex:
          "F(x) = \\frac{1}{3}e^{3x} + C \\quad \\Big(\\text{Probe: } \\frac{1}{3} \\cdot 3e^{3x} = e^{3x}\\Big)",
        correctText:
          "Eiskalt erwischt! In Zeile 2 fehlte der Faktor $\\frac{1}{3}$ – denn $(e^{3x})'$ liefert $3e^{3x}$ statt $e^{3x}$!",
        correctEmotion: "happy",
        wrongText:
          "Diese Zeile stimmt noch – prüf mal, wo beim Aufleiten von $e^{3x}$ der Kehrwert $\\frac{1}{a}$ vergessen wurde!",
        wrongEmotion: "thinking",
        setFlagsOnCorrect: { spottedBug: true },
        setFlagsOnMistake: { bugHuntSlipped: true },
        successBoardLines: [
          {
            id: "b-efunc-fixed",
            kind: "formula",
            label: "Saubere e-Stammfunktion",
            content: "\\int e^{3x}\\,dx = \\frac{1}{3}e^{3x} + C \\quad \\checkmark",
            status: "highlight",
          },
        ],
      },
      next: "n15-callback-2",
    },

    /* Flag Callback #2 */
    "n15-callback-2": {
      id: "n15-callback-2",
      type: "dialogue",
      emotion: "happy",
      stagePosition: "lean_desk",
      text: "Wunderbar korrigiert! Jetzt siehst du den kompletten Weg von der Regel bis zur geprüften $e$-Stammfunktion direkt untereinander auf der Tafel.",
      variants: [
        {
          when: { all: [{ hasFlag: "choseLost" }, { missingFlag: "bugHuntSlipped" }] },
          text: "Und du wolltest vorhin ernsthaft noch ‚gerettet‘ werden?! Den fehlenden $\\frac{1}{a}$-Faktor hast du schneller enttarnt, als ich meine Brille geraderücken konnte!",
          emotion: "happy",
        },
        {
          when: { all: [{ hasFlag: "choseConfident" }, { missingFlag: "bugHuntSlipped" }] },
          text: "Okay, Punkt an dich, Naturtalent! Den fehlenden Faktor $\\frac{1}{3}$ im ersten Anlauf geschnappt – langsam werde ich echt beeindruckt.",
          emotion: "happy",
        },
        {
          when: { minStreak: 2 },
          text: "Du bist ja richtig im Flow gerade! Noch eine letzte e-Funktion ganz alleine – zeig mir, ob die Serie hält!",
          emotion: "happy",
        },
      ],
      next: "n16-input-efunc",
    },

    /* -------------------------------------------------------------------- */
    /* Act 5: Mini-Eingabe #2 (e-Function), Special Case 1/x & Finale       */
    /* -------------------------------------------------------------------- */
    "n16-input-efunc": {
      id: "n16-input-efunc",
      type: "math_input",
      emotion: "thinking",
      text: "Dein eigener Mini-Test zur linearen Verkettung: Integriere $f(x) = e^{2x}$ direkt an der Tafel!",
      interaction: {
        kind: "math_input",
        badge: "Mini-Eingabe 2 · e-Funktion",
        prompt:
          "Gib eine Stammfunktion $F(x)$ zu $f(x) = e^{2x}$ an *(z. B. `1/2e^(2x)` oder `0,5e^(2x)`)*.",
        placeholder: "z. B. 1/2e^(2x) oder 0,5e^(2x)+C",
        hint: "Innerer Faktor ist $a = 2$ → stelle den Kehrwert $\\frac{1}{2}$ (bzw. $0{,}5$) vor $e^{2x}$!",
        answerSpec: {
          acceptedAnswers: [
            "1/2e^(2x)",
            "1/2e^2x",
            "0.5e^(2x)",
            "0.5e^2x",
            "e^(2x)/2",
            "e^2x/2",
          ],
          unitRequired: false,
        },
        displayAnswer: "$F(x) = \\frac{1}{2}e^{2x} + C$",
        correctText:
          "Perfekt – $\\frac{1}{2}e^{2x} + C$! Ableitungsprobe: $\\frac{1}{2} \\cdot 2e^{2x} = e^{2x}$ ✓. Absolut meisterhaft!",
        correctEmotion: "happy",
        wrongText:
          "Noch nicht ganz – bei $e^{2x}$ bleibt $e^{2x}$ stehen und der Kehrwert $\\frac{1}{2}$ (oder $0{,}5$) kommt nach vorn!",
        wrongEmotion: "thinking",
        successBoardLines: [
          {
            id: "b-efunc-own",
            kind: "step",
            label: "Dein eigenes Ergebnis",
            content: "$\\int e^{2x}\\,dx = \\frac{1}{2}e^{2x} + C$ ✓",
            status: "highlight",
          },
        ],
      },
      next: "n17-special-ln",
    },

    "n17-special-ln": {
      id: "n17-special-ln",
      type: "board_append",
      emotion: "neutral",
      text: "Ein letzter kleiner Merksatz zum Mitnehmen: Bei $\\frac{1}{x}$ (also $x^{-1}$) würde die Potenzregel durch $0$ teilen – da springt $(\\ln x)' = \\frac{1}{x}$ ein! Und die $\\frac{1}{a}$-Regel gilt **nur** für lineare innere Terme, niemals für $e^{x^2}$.",
      boardAction: {
        mode: "append",
        lines: [
          {
            id: "b-ln-special",
            kind: "merksatz",
            label: "Sonderfall 1/x & Regel-Grenze",
            content:
              "$\\int \\frac{1}{x}\\,dx = \\ln|x| + C$ ($x \\neq 0$). Der $\\frac{1}{a}$-Trick klappt **ausschließlich** für lineare Terme $ax+b$!",
          },
        ],
      },
      next: "n18-final-choice",
    },

    "n18-final-choice": {
      id: "n18-final-choice",
      type: "choice",
      emotion: "happy",
      stagePosition: "center",
      text: "Alle Regeln an einer Tafel – und du hast dich richtig stark geschlagen! Bevor ich die Kreide weglege: Wie ist dein Gefühl vor der ersten Side-Quest?",
      variants: [
        {
          when: { hasFlag: "forgotC" },
          text: "Alles an der Tafel – und wenn du ab jetzt immer brav an $+C$ denkst, bist du kaum noch aufzuhalten! Wie ist dein Gefühl vor den Side-Quests?",
          emotion: "happy",
          stagePosition: "center",
        },
      ],
      choicePrompt: "Dein letztes Wort vor dem Abschluss:",
      choices: [
        {
          id: "ch-ready-quest",
          label: "Die Tafel gehört mir – her mit der Blitz-Abfrage!",
          toneTag: "Bereit",
          setFlags: { readyForQuest: true },
          affectionDelta: 2,
          next: "n19a-ready",
        },
        {
          id: "ch-compliment",
          label: "Ehrlich? Mit dir macht sogar Aufleiten richtig Spaß!",
          toneTag: "Charmant",
          setFlags: { complimentedSora: true },
          affectionDelta: 3,
          next: "n19b-blush",
        },
      ],
    },

    "n19a-ready": {
      id: "n19a-ready",
      type: "dialogue",
      emotion: "happy",
      stagePosition: "center",
      text: "Ha, genau diese Energie will ich sehen! Ich drück dir die Daumen für die **Blitz-Abfrage** – zeig mir, dass du das Tempo hältst!",
      next: "n20-outro",
    },

    "n19b-blush": {
      id: "n19b-blush",
      type: "dialogue",
      emotion: "blush",
      stagePosition: "close_up",
      text: "W-was?! Ähm… also… das liegt selbstverständlich nur an der mathematischen Eleganz der Integralrechnung! Hör auf so zu grinsen, sonst verliere ich beim nächsten Kapitel echt noch ein Vorzeichen!",
      next: "n20-outro",
    },

    /* Final Outro Beat (Flag Callback #3) */
    "n20-outro": {
      id: "n20-outro",
      type: "dialogue",
      emotion: "happy",
      stagePosition: "center",
      text: "Hauptstunde erfolgreich abgeschlossen! Schauen wir kurz auf dein Fazit – und danach wartet direkt deine erste Side-Quest auf dich.",
      variants: [
        {
          when: { all: [{ hasFlag: "complimentedSora" }, { maxMistakes: 0 }] },
          text: "Fehlerfrei abgeliefert UND mich auch noch aus dem Konzept gebracht… okay, du hast diese Hauptstunde offiziell gewonnen. Ab zum Fazit!",
          emotion: "happy",
          stagePosition: "close_up",
        },
        {
          when: { all: [{ hasFlag: "forgotC" }, { maxMistakes: 0 }] },
          text: "Rechnerisch fehlerfrei durchmarschiert – bis auf unser kleines $+C$-Geheimnis, das bleibt unter uns! Schauen wir aufs Fazit!",
          emotion: "happy",
          stagePosition: "center",
        },
      ],
    },
  },

  /* Flag- & performance-personalized Abschluss-Szene verdicts */
  closingVerdicts: [
    {
      when: { all: [{ hasFlag: "choseConfident" }, { hasFlag: "forgotC" }, { maxMistakes: 0 }] },
      emotion: "happy",
      impressionLabel: "Sora schmunzelt beeindruckt",
      impressionSublabel: "Starkes Naturtalent – mit kleinem + C-Zwinkern",
      quote:
        "Erst ‚Naturtalent‘ ansagen, fehlerfrei durchrechnen und mich nebenbei kurz mit dem fehlenden + C necken? Okay, du hast dir meinen vollen Respekt verdient – jetzt zeig's mir in der Blitz-Abfrage!",
    },
    {
      when: { all: [{ hasFlag: "choseConfident" }, { maxMistakes: 0 }] },
      emotion: "happy",
      impressionLabel: "Sora ist sichtlich beeindruckt",
      impressionSublabel: "Ansage gehalten · fehlerfrei inklusive + C",
      quote:
        "Große Ansage am Anfang – und dann wirklich jeden einzigen Tafel-Check fehlerfrei inklusive + C geliefert! Ähm… ich geb's ungern zu, aber ich bin gerade ziemlich sprachlos.",
    },
    {
      when: { all: [{ hasFlag: "choseLost" }, { maxMistakes: 0 }] },
      emotion: "happy",
      impressionLabel: "Sora strahlt vor Stolz",
      impressionSublabel: "Perfektes Comeback · alle Checks auf Anhieb",
      quote:
        "Von ‚rette mich vor dem Integral‘ zu einer komplett fehlerfreien Hauptstunde?! Sag noch einmal, du wärst lost – das kauf ich dir ab heute nicht mehr ab!",
    },
    {
      when: { hasFlag: "forgotC" },
      emotion: "happy",
      impressionLabel: "Sora grinst verschmitzt",
      impressionSublabel: "Stark mitgerechnet · + C ab sofort eingebrannt",
      quote:
        "Super durchgezogen heute! Alle Regeln sitzen an der Tafel – und ich wette einen Cafeteria-Kakao, dass du das + C in der Blitz-Abfrage jetzt garantiert nicht mehr vergisst!",
    },
    {
      when: { hasFlag: "complimentedSora" },
      emotion: "happy",
      impressionLabel: "Sora ist gut gelaunt (und leicht verlegen)",
      impressionSublabel: "Starke Hauptstunde & charmantes Teamwork",
      quote:
        "Richtig schöne Runde mit dir – und nein, ich bin immer noch nicht rot! Komm, schnapp dir jetzt die Blitz-Abfrage, bevor mein Puls wieder auf Normalniveau ist!",
    },
  ],
};
