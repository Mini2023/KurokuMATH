# KurokuMINT · Lesson Blueprint (`StoryEngine` v2)

Dieses Dokument ist die verbindliche Vorlage für alle neuen und portierten **Main-Story-Lektionen** in KurokuMINT (Engine v2). Es definiert das exakte `StoryGraph`-Node-Schema, pädagogische Dramaturgie-Regeln, `KaTeX`- & `answerChecker`-Konventionen sowie ein 1-Satz-Prompt-Template zum schnellen Nachgenerieren neuer Themen.

---

## 1. Lektions-Architektur (Main Story + 4 Side-Quests)

Jede Micro-Unit (`TopicData`) im Lektions-Hub (`TopicModulePathView`) folgt einer klaren RPG-/Story-Hierarchie:

1. **Zentrum (`MAIN STORY · Visual Novel`)**: Gespeist aus `topic.storyGraph` (oder automatisch über `legacyStepsToGraph(topic.vnSteps)` als Fallback) und gerendert von `<VisualNovelStage />`.
2. **4 kompakte Side-Quests (2×2-Grid darunter)**:
   - `quiz` → **Blitz-Abfrage** (*„Zeig kurz, ob du’s wirklich verstanden hast.“*)
   - `calc` → **Tafel-Herausforderung** (*„Rechne selbst nach – ohne Ausreden.“*)
   - `bughunt` → **Korrektur-Auftrag** (*„Spür den versteckten Patzer in meiner Rechnung auf.“*)
   - `drill` → **60s-Reflex-Sprint** (*„Wie viele schaffst du, bevor der Timer abläuft?“*)

---

## 2. Exaktes `StoryEngine` v2 Schema (`src/types/story.ts`)

Referenz-Implementierung: `src/data/stories/mathe/stammfunktionenGraph.ts`.

### `StoryGraph`
```ts
export interface StoryGraph {
  id: string;                 // z. B. "mathe-int-hdi-v2"
  startNodeId: string;        // ID des Startknotens, z. B. "n01-intro"
  episodeTitle?: string;      // Story-Titel für die Hero-Karte im Lektions-Hub
  intro?: string;             // 1–2 Sätze Story-Teaser im Lektions-Hub
  nodes: Record<string, StoryNode>;
  closingVerdicts?: StoryClosingVerdict[]; // Flag-abhängige Abschluss-Fazits
}
```

### `StoryNode`
```ts
export type StoryNodeType =
  | "dialogue"      // Reiner Dialog-/Reaktionsknoten
  | "board_append"  // Hängt Tafel-Zeilen an (oder ersetzt/markiert Tafel) + Dialog
  | "choice"        // Echte Verzweigung über choices[] (setzt flags & verzweigt via next)
  | "quiz"          // Inline Quick-Check (Multiple Choice) direkt auf der Tafel
  | "math_input"    // Fehlertolerante Mini-Eingabe (answerChecker.ts) direkt auf der Tafel
  | "bug_hunt"      // Tafel-Klick (fehlerhafte Zeile in einer Herleitung finden)
  | "branch";       // Stiller Router-Knoten: wertet next-Bedingungen sofort ohne Pause aus

export interface StoryNode {
  id: string;
  type: StoryNodeType;
  speaker?: string;            // Standard: config.tutor.name
  emotion: "neutral" | "thinking" | "strict" | "happy";
  text: string;
  variants?: {                 // Optionale dynamische Text-/Pose-Varianten (erste passende gewinnt)
    when: StoryCondition;
    text: string;
    emotion?: TutorEmotion;
  }[];
  boardAction?: {
    mode: "replace" | "append" | "highlight" | "error" | "clear";
    boardTitle?: string;
    lines?: StoryBoardLine[];
    targetLineIds?: string[];  // Für mode: "highlight" | "error" auf bestehenden Zeilen
  };
  choicePrompt?: string;
  choices?: {
    id: string;
    label: string;
    toneTag?: string;          // z. B. "Frech", "Ehrlich", "Gründlich", "Charmant"
    setFlags?: Record<string, boolean | number | string>;
    affectionDelta?: number;   // Standard: +2 (unsichtbar/minimalistisch über Herz-Puls)
    next: string;
  }[];
  interaction?: StoryQuizInteraction | StoryMathInputInteraction | StoryBugHuntInteraction;
  setFlags?: Record<string, boolean | number | string>;
  affectionDelta?: number;
  next?:
    | string
    | {
        branches: { when: StoryCondition; next: string }[];
        fallback: string;
      };
}
```

### `StoryCondition`
Unterstützt `hasFlag`, `missingFlag`, `flagEquals`, `minStreak`, `maxStreak`, `minMistakes`, `maxMistakes` sowie kombinierte `all: StoryCondition[]` und `any: StoryCondition[]`.

### `StoryBoardLine`
```ts
export interface StoryBoardLine {
  id: string;                                         // Eindeutige ID (verhindert Duplikate)
  kind: "heading" | "formula" | "step" | "sketch" | "merksatz";
  label?: string;
  content: string;                                    // Bei kind: "formula" reines LaTeX OHNE $...$
  status?: "normal" | "highlight" | "error" | "resolved";
}
```

### Eingabe-Muster-Flags (`inputPatternFlags` bei `math_input`)
Ermöglicht fehlertolerante Bewertung **und** charmante Story-Reaktionen (z. B. `forgotC`):
```ts
inputPatternFlags: [
  {
    flag: "forgotC",
    value: true,
    whenRawMissing: "\\+\\s*c\\s*$",
    overrideText: "Rechnerisch blitzsauber – aaaaber wo ist mein + C abgeblieben?!",
    overrideEmotion: "strict",
  },
]
```

---

## 3. Qualitäts- & Dramaturgie-Regeln (Goldstandard)

Jede voll ausgebaute Engine-v2-Lektion **muss** diese Checkliste erfüllen:

1. **Umfang & Pacing:** **18–22 Knoten** (~5–7 Minuten Spielzeit), klar in 4–5 Akte gegliedert.
2. **Echte Banter-Verzweigung am Anfang:** Knoten 2 bietet 2 charakterstarke Einstiegs-Antworten (z. B. selbstbewusst vs. hilfesuchend), die jeweils **2 eigene Reaktions-Knoten** durchlaufen, Flags setzen (`choseConfident` / `choseLost`) und erst danach auf den Hauptpfad zurückführen.
3. **Persistenter Tafelaufbau:** Maximal 1–2 `replace`-Schnitte pro Lektion (z. B. beim Wechsel von Teil 1 zu Teil 2). Dazwischen werden Herleitungen **Zeile für Zeile per `mode: "append"`** aufgebaut, sodass ältere Schritte sichtbar bleiben. Gelöste Endergebnisse erhalten `status: "highlight"`.
4. **Interaktions-Mix auf der Tafel (mind. 3–4 Checks):**
   - Mindestens **1× `quiz`** (Inline Quick-Check)
   - Mindestens **1× `bug_hunt`** (Tafel-Klick auf eine typische Abi-Fehlerstelle)
   - Mindestens **2× `math_input`** (fehlertolerante Mini-Eingabe über `answerChecker.ts`, mindestens eine davon mit `hint`)
5. **Mindestens 2 echte `flags`-Callbacks + personalisierte `closingVerdicts`:**
   - Die Tutorin greift gesetzte Flags (`choseConfident`, `choseLost`, `forgotC`, `spottedBug`, `complimentedTutor` o. ä.) später im Dialog über `variants` spürbar wieder auf.
   - `closingVerdicts` enthält 3–5 priorisierte Regeln (spezifischste Kombination zuerst!), damit die Abschluss-Szene persönlich auf den Run reagiert.
6. **Kein Affection-Spam:** Im Dialogtext und auf Choice-Buttons niemals rohe Punktezahlen wie `+2 ♥` oder Prozentwerte erwähnen – Bindungs-Feedback läuft rein atmosphärisch über das pulsierende Dialog-Herz und das dezente `+♥` neben der Tutorin.
7. **Jugendfrei & Lernkontext:** Lebendig, witzig, gern leicht neckisch-verspielt, aber stets geschmackvoll und klar in der Fachdidaktik verankert.

---

## 4. `KaTeX`- & `answerChecker.ts`-Konventionen

- **Inline-Mathe in Prosa:** immer `$...$` (z. B. `$F'(x) = f(x)$`), Backslashes in TS-Strings doppelt escapen (`\\int`, `\\frac{1}{3}`, `\\,dx`).
- **Block-Formeln (`kind: "formula"` & `correctionLatex`):** **ohne** äußere `$`-Zeichen, reines LaTeX.
- **Keine rohen Sonderzeichen ohne KaTeX-Metrik:** z. B. `\\text{Euro}` statt `€` innerhalb von `$...$`.
- **Fehlertolerante `answerSpec`-Werte:**
  - Numerisch: `expectedValue`, `tolerance` (z. B. `0.01`), `unitRequired: false` (oder `acceptedUnits` + `unitOptions`).
  - Symbolisch: alle gängigen Varianten in `acceptedAnswers` (`"1/2e^(2x)"`, `"0.5e^(2x)"`, `"e^(2x)/2"`). `answerChecker.ts` normalisiert Komma/Punkt, `²`/`³`, `*`, führendes `F(x) =` und abschließendes `+ C` automatisch.

---

## 5. Charakter-Stimmen (Kurzprofil der 5 Tutorinnen)

| Fach | Tutorin | Archetyp & Tonalität |
| :--- | :--- | :--- |
| **Mathe** | **Sora Hinata** | Nerdig-verspielt, liebt elegante Rechenwege & trockene Mathe-Witze, neckt charmant, wird bei Glanzleistungen kurz verlegen. |
| **Physik** | **Kuroha Reizei** | Ruhig, präzise, analytisch mit feinem trockenen Humor; begeistert sich für Energieerhaltung und saubere Einheitenproben. |
| **Chemie** | **Akane Rindō** | Spritzig, experimentierfreudig, lockt mit kniffligen Gleichgewichts- und Labor-Szenarien. |
| **Bio** | **Midori Hayakawa** | Entspannt, warmherzig, aufmerksam; verknüpft Fachbegriffe mit klaren Ursache-Wirkungs-Bildern. |
| **NwT** | **Haruka Tōjō** | Energisch, praxisnah, Werkstatt-Vibe; denkt in Blockschaltbildern, Sensoren und Prototypen. |

---

## 6. 1-Satz-Prompt-Vorlage für zukünftige Lektionen

> *„Portiere die Lektion **`<THEMA_ID>`** (`<FACH>` · `<TUTORIN>`) nach `docs/LESSON_BLUEPRINT.md` auf `StoryEngine` v2 als 20-Knoten-`StoryGraph` in `src/data/stories/<fach>/<name>Graph.ts` inkl. Banter-Verzweigung am Anfang, persistentem Tafelaufbau, 1× `quiz`, 1× `bug_hunt`, 2× `math_input`, mindestens 2 `flags`-Callbacks und `closingVerdicts`, und verknüpfe ihn in `storyGraph` + `storyMeta` des Topics.“*
