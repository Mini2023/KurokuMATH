# AGENTS.md – KurokuMATH

> **Hinweis für den Agenten (Living Document):**
> Diese Datei spiegelt den aktuellen Stand, die Vision und die Konventionen von **KurokuMATH** wider. Sie ist **kein starres Gesetz**: Wenn der Nutzer eine Entscheidung, ein Design-Detail, eine Architektur-Regel oder die Roadmap ändert, darfst und sollst du diese `AGENTS.md` **eigenständig aktualisieren**, damit beide Geräte (Hauptrechner & MacBook über GitHub-Sync) immer denselben Stand behalten.

---

## 1. Vision & Produkt-Philosophie
- **Was ist KurokuMATH?** Eine moderne, gamifizierte **Pure-Math-Lernplattform** – von Grundlagen (Mittelstufe) über Oberstufe/Abitur bis hin zu Uni- und Quanten-Mathe.
- **Kein Kursstufen- oder 5-Fächer-Ballast mehr:** Das Projekt wurde bewusst von *KurokuMINT* (5 Fächer, Kursstufe BW) auf **100 % Mathematik** reduziert, um maximale Tiefe statt breiter Zettelwirtschaft zu erreichen.
- **Core-Differenzierung („Game-Feel statt Klick-Webseite“):**
  - Die **Visual Novel (Main Story)** ist das absolute Herzstück – keine sterile Quiz-App mit Deko-Bild daneben.
  - Ziel ist das Gefühl einer lebendigen, leicht verspielten **1-on-1-Nachhilfestunde** in einem ruhigen, cleanen Anime-Klassenzimmer.
  - **Affection-/Bond-System:** Minimalistisch im Hintergrund (kein klobiges Zahlen-/Prozent-Spam während des Lernens), dafür spürbar über Reaktionen, Pose-Wechsel, Herz-Feedback und freischaltbare 1-on-1-Mini-Szenen.
  - **Tonalität:** Lebendig, nerdig-verspielt, leicht neckisch bei guten Leistungen – aber geschmackvoll, jugendfrei und klar im Lernkontext verankert.
  - **Static Core Content (Zero Runtime AI Cost):** Lektionen liegen als kuratierte, statische TS/JSON-Dateien direkt im Repo.

---

## 2. Design-System (Warmes Editorial / Light Mode)
- **Ästhetik:** Helles, ruhiges, lichtdurchflutetes Design („Clean Anime-Klassenzimmer“ / Editorial-Look). **Kein Dark Mode.**
- **Farbpalette:**
  - Hintergrund: Cremeweiß `#FAF9F6`
  - Primärakzent: Terrakotta `#C96442`
  - Typografie: Serif-Überschriften kombiniert mit gut lesbarer Sans-Serif-UI; sauberes LaTeX-Rendering über **KaTeX**.
- **UI-Prinzipien:**
  - Stark entrümpelt: Keine doppelten Buttons, keine überladenen Badge-Listen, keine abgeschnittenen Untertitel (`...`).
  - **Zentraler Bond-Zugang:** `Tutorinnen & Bonds` ist ausschließlich über die Top-Navbar erreichbar.
  - **Formel-Formatierung:** Mathematische Ausdrücke (z. B. $+C$, $\int_a^b f(x)\,dx$) immer sauber in KaTeX rendern – niemals rohes Markdown wie `**+C**` im Dialogtext stehen lassen.

---

## 3. Navigation & Architektur
- **Tech-Stack:** Next.js (App Router), TypeScript, Tailwind CSS, `lucide-react`, `katex`.
- **Progress-Storage:** `useProgress`-Abstraktion mit sofortigem `localStorage`-Fallback; vorbereitet für **Supabase Auth & Postgres** (`profiles`, `completed_lessons`). Secrets liegen nur lokal in `.env.local` (niemals committen).
- **Lern-Struktur (Main Story + Side-Quests):**
  - **Bereiche / Tracks:** Flexible Mathe-Kategorien (z. B. *Analysis*, *Analytische Geometrie / Lineare Algebra*, *Stochastik*, später *Grundlagen* & *Advanced / Quanten-Mathe*).
  - **Überthema → Lektionen → Abschlusstest:** Z. B. *Analysis → Integralrechnung → 01 Stammfunktionen bilden* + gemischter Abschlusstest.
  - **In einer Lektion:** Die **Visual Novel (Main Story)** steht als Hero-Element im Zentrum. Die übrigen 4 Modi sind als **Side-Quests** drumherum angeordnet und immer frei wählbar (kein harter Zwang):
    1. *Soras Blitz-Abfrage* (Quiz)
    2. *Übungsblatt-Herausforderung* (Rechenaufgaben mit fehlertolerantem `answerChecker.ts`: Komma/Punkt, Brüche, Rundungstoleranz, Aliase)
    3. *Korrektur-Auftrag: Finde den Patzer* (Bug-Hunt)
    4. *60s-Reflex-Prüfung* (Speed-Drill)

---

## 4. `StoryEngine` v2 & Charakter-Präsenz
- **Graph statt Slideshow:** Lektionen laufen über `src/lib/storyEngine.ts` und `src/types/story.ts` als Node-Graph (`nodes: Record<string, StoryNode>`), **nicht** als starres `steps[]`-Array. Alte Lektionen bleiben über `legacyStepsToGraph` abwärtskompatibel.
- **Session-Gedächtnis (`SessionState`):** Tracks `currentNodeId`, `history`, `boardLines` (persistent!), `flags` (z. B. `forgotC`, `choseConfident`, `neededHint`), `streak`, `mistakes`, `affectionGained`.
- **Persistente Akademie-Tafel:** Neue Rechenschritte werden mit `append` ergänzt statt hart neu geladen; Fehler/Highlights werden gezielt markiert.
- **Lebendige Bühne (`<VisualNovelStage />`):**
  - Posen: `neutral`, `thinking`, `strict`, `happy` (mit sauberem `onError`-Fallback auf `reference.jpg`, falls ein Sprite fehlt).
  - Subtile CSS-Idle-Animation, federnder Pose-Wechsel, Typewriter-Tempo (per Klick abschließbar) und History-Log zum Nachlesen.
  - **Verzweigung & Callbacks:** Choices sollen echte Mini-Dialoge (`branch`) und spätere `flags`-Callbacks auslösen, nicht nur eine Textzeile tauschen.
- **Vorbereitung für nächste Ausbaustufen (Slots freihalten):**
  - `stagePosition` auf `StoryNode` (`desk_right`, `center`, `close_up`, `lean_desk`, `sit_desk`) für dynamische Kamera-/Pult-Choreografie.
  - Optionales `voiceUrl` für spätere vorab generierte Audio-Clips / „Voice Barks“ (kein Live-TTS im Browser nötig).

---

## 5. Content-Regeln & aktueller Stand
- **Goldstandard-Vorlage:** Neue Visual-Novel-Lektionen folgen dem **4-Akt-Muster** in `docs/LESSON_BLUEPRINT.md` (1. Hook & Intuition → 2. Konzept in Tiefe → 3. Klausur-Falle & gemeinsames Rechnen → 4. Boss-Check & Callback-Fazit).
- **Aktueller Fokus:**
  - Hauptcharakter für Analysis: **Sora Hinata** (Archetyp: *nerdig-verspielt*, nicht kalt/streng).
  - Voll ausgebautes Referenz-Beispiel: **`Analysis → 03 Integralrechnung → 01 Stammfunktionen bilden`** auf `StoryEngine` v2.
  - Alle weiteren Themen zuerst über das schlanke Grundgerüst anlegen, dann schrittweise nach `docs/LESSON_BLUEPRINT.md` vertiefen.

---

## 6. Arbeitsweise für den Agenten
1. **Minimal-invasiv & sauber:** Bei Änderungen an UI oder Content das bestehende Design-System (`#FAF9F6` / `#C96442`) und TypeScript-Typen respektieren.
2. **Qualitäts-Check vor Abschluss:** Immer prüfen, dass keine TypeScript-Fehler, kaputten Bildpfade oder fehlerhaft escapten KaTeX-Strings entstehen.
3. **Selbst-Pflege:** Wenn der Nutzer eine Entscheidung aus dieser Datei ausdrücklich verwirft oder neu definiert, **aktualisiere den entsprechenden Abschnitt in `AGENTS.md` direkt mit**. 
