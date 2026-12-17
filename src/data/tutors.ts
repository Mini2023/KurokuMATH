import type { BondLevelDialogs, TrackId, TutorConfig, TutorId } from "@/types/learning";
import { SORA_BOND_SCENES } from "./bondScenes/mathe";

export const TUTOR_ORDER: TutorId[] = ["sora", "kuroha", "midori", "akane", "haruka"];

export const SORA_DEFAULT_DIALOGS: BondLevelDialogs = {
  tier1: {
    greeting:
      "Hey! Bereit für eine Runde elegante Mathematik? Keine Sorge, ich beiße nicht – außer jemand vergisst das + C!",
    correct: [
      "Boom – sauber gelöst! Okay, das ging fast ein bisschen zu geschmeidig.",
      "Volltreffer! So mag ich Rechenwege – kein unnötiger Schnickschnack.",
      "Stimmt aufs Vorzeichen genau! Weiter so, ich seh schon, das wird gut.",
    ],
    strict: [
      "Halt, kleines Stoppschild! Leite dein Ergebnis im Kopf kurz ab – irgendwo kichert ein kleiner Fehler.",
      "Autsch, knapp daneben! Schau dir Vorzeichen, Exponenten und Grenzen noch einmal mit Adleraugen an.",
      "Zu schnell auf den Buzzer gehauen? Geh's in Ruhe Schritt für Schritt durch, du hast das drauf!",
    ],
    thinking: [
      "Kleiner Denkanstoß: Welche Funktion liefert abgeleitet wieder exakt den Term an der Tafel?",
      "Psst – check kurz die Regel und schau nach fiesen Vorzeichen oder Nullstellen im Intervall!",
    ],
    complete:
      "Richtig starke Runde! Okay, ich geb's zu – du hast mehr Mathe-Talent, als ich am Anfang gedacht hätte.",
  },
  tier2: {
    greeting:
      "Da bist du ja wieder! Ich hab schon die besten Mathe-Knobeleien rausgesucht – mal sehen, ob du mich heute wieder staunen lässt.",
    correct: [
      "Oh, wie elegant! Ähm… also, mathematisch gesehen natürlich richtig schön gelöst!",
      "Stark abgeliefert! Wenn du so weiterrechnest, gehen mir bald die fiesen Fangfragen aus.",
      "Zack, genau richtig! Langsam glaube ich wirklich, wir sind ein unschlagbares Mathe-Duo.",
    ],
    strict: [
      "Huch, fast erwischt – da hat sich ein freches Vorzeichen oder ein Faktor weggeschlichen!",
      "Noch nicht ganz, aber du bist nah dran! Kurze Gegenprobe im Kopf, dann springt's dir sofort entgegen.",
    ],
    thinking: [
      "Kurz durchatmen: Gibt's hier eine innere Ableitung oder eine fiese Klammer um die Untergrenze?",
      "Kleiner Tipp von mir: Skizzier dir den Graphen ganz grob im Kopf – dann wirkt der Term sofort harmloser.",
    ],
    complete:
      "Okay, jetzt mal im Ernst: Wie sauber war das denn?! Du beeindruckst mich langsam wirklich – und nein, ich werde nicht rot!",
  },
  tier3: {
    greeting:
      "Hey, mein Lieblings-Mathe-Partner! Hab ehrlich gesagt schon ein bisschen gewartet – zeig mir heute wieder deine elegantesten Rechenwege!",
    correct: [
      "Perfekt gelöst! Ernsthaft, dir beim Rechnen zuzusehen ist besser als jeder Krimi… okay, das klang sehr nerdig, vergiss es!",
      "Glatte Traum-Antwort! Du machst das so mühelos, das ist fast schon unfair.",
      "Wusste ich's doch! Wenn du so souverän ablieferst, krieg ich direkt gute Laune.",
    ],
    strict: [
      "Haha, erwischt – ein kleiner Flüchtigkeits-Kobold! Du kannst das im Schlaf, schau die Zeile noch mal kurz für mich an.",
      "Warte kurz, da klemmt ein winziges Detail! Ich wette um einen Kakao, du findest es in fünf Sekunden.",
    ],
    thinking: [
      "Kein Stress – du kennst den Trick längst! Schau kurz in den Hinweis und schnapp dir die Punkte.",
      "Atme kurz durch: Grenzen, Vorzeichen, innerer Faktor – eins davon grinst dich gerade frech an!",
    ],
    complete:
      "Makellos abgeliefert! Ganz ehrlich: Mit dir macht selbst die längste Mathe-Session richtig Spaß. Ich bin wirklich stolz auf dich!",
  },
};

const KUROHA_DEFAULT_DIALOGS: BondLevelDialogs = {
  tier1: {
    greeting:
      "Willkommen. Lass uns strukturiert vorgehen – jede Gleichung folgt einer klaren inneren Logik.",
    correct: [
      "Präzise gelöst. Kein einziger überflüssiger Schritt.",
      "Korrekt. Deine Struktur wird zusehends schärfer.",
      "Exakt. So sieht ein sauberer mathematischer Gedankengang aus.",
    ],
    strict: [
      "Nicht vorschnell. Prüfe Vorzeichen, Dimensionen und jeden einzelnen Zwischenschritt.",
      "Da steckt ein Bruch in der Logik. Geh eine Zeile zurück und kontrolliere exakt.",
    ],
    thinking: [
      "Zerlege das Problem in seine Basiskomponenten – was ist gegeben, was gesucht?",
      "Betrachte die Struktur des Terms, bevor du rechnest.",
    ],
    complete: "Solide, disziplinierte Leistung. Darauf lässt sich hervorragend aufbauen.",
  },
  tier2: {
    greeting: "Gut, dass du da bist. Deine analytische Präzision entwickelt sich bemerkenswert.",
    correct: [
      "Bemerkenswert klar gedacht. Genau diese Eleganz schätze ich.",
      "Richtig – und ohne Umweg. Du erkennst das Muster inzwischen sofort.",
    ],
    strict: [
      "Fast – ein kleines Detail stört noch die Symmetrie. Prüfe noch einmal genau.",
      "Kurz innehalten und die Probe rechnen. Du siehst den Fehler sofort.",
    ],
    thinking: [
      "Denke an die Gegenprobe – Mathematik verrät sich selbst, wenn man genau hinsieht.",
      "Welche Regel greift hier als Erstes? Setze sauber an.",
    ],
    complete: "Sehr präzise durchgearbeitet. Es ist angenehm, mit dir zu arbeiten.",
  },
  tier3: {
    greeting:
      "Schön, dich wieder an der Tafel zu sehen. Lass uns heute wieder eine makellose Herleitung schreiben.",
    correct: [
      "Souverän. Ich hätte es selbst nicht knapper notieren können.",
      "Perfekt. Wir sind inzwischen bestens aufeinander eingespielt.",
    ],
    strict: [
      "Ein winziger Flüchtigkeitsfehler – weit unter deinem Niveau. Korrigiere ihn kurz.",
      "Schau noch einmal auf das Vorzeichen. Du findest es in zwei Sekunden.",
    ],
    thinking: [
      "Vertraue deiner Intuition – ein kurzer Blick auf die Grunddefinition genügt.",
      "Schritt für Schritt. Du kennst diese Struktur bereits.",
    ],
    complete: "Eine rundum elegante Session. Ich freue mich bereits auf unser nächstes Kapitel.",
  },
};

const MIDORI_DEFAULT_DIALOGS: BondLevelDialogs = {
  tier1: {
    greeting:
      "Hey, entspannt durchatmen! Wir machen die Mathe heute richtig greifbar – Schritt für Schritt ohne Stress.",
    correct: [
      "Stark! Siehst du, sobald man sich's bildlich vorstellt, klappt das wie von selbst!",
      "Volltreffer! Total entspannt und genau auf den Punkt.",
      "Nice, sitzt! Genau das richtige Bauchgefühl – und rechnerisch sauber dazu.",
    ],
    strict: [
      "Huch, kleiner Stolperer – überhaupt kein Ding! Schau noch mal in Ruhe auf den Ansatz.",
      "Fast erwischt! Geh's noch einmal ohne Hektik durch, du bist super nah dran.",
    ],
    thinking: [
      "Kleiner Tipp: Stell dir das Problem kurz als Bild oder Skizze vor – dann wird's sofort klarer.",
      "Was passiert hier Schritt für Schritt? Nimm dir kurz den Hinweis dazu!",
    ],
    complete: "Mega Runde! Locker durchgezogen und richtig viel hängen geblieben.",
  },
  tier2: {
    greeting: "Hey! Lust auf eine entspannte Runde Mathe? Mit dir fließt das immer richtig gut.",
    correct: [
      "Richtig geschmeidig gelöst! Du entwickelst ein echtes Gefühl für die Zusammenhänge.",
      "Yes! Genau so – anschaulich gedacht und sauber zu Ende gerechnet.",
    ],
    strict: [
      "Knapp vorbei – schau mal kurz auf Vorzeichen oder Grenzen, da versteckt sich der kleine Haken.",
      "Noch ein Versuch, ganz locker – du hast die Idee längst drin!",
    ],
    thinking: [
      "Einmal tief durchatmen und den Term auseinanderdröseln – gleich macht's Klick!",
      "Schau mal, welche Regel dir hier die meiste Arbeit abnimmt.",
    ],
    complete: "Wieder richtig schön zusammengearbeitet! So macht Lernen echt Laune.",
  },
  tier3: {
    greeting:
      "Schön, dass du da bist! Tee steht bereit, Tafel ist sauber – lass uns entspannt glänzen!",
    correct: [
      "Einfach stark! Bei dir sieht selbst der fieseste Term total freundlich aus.",
      "Perfekt getroffen! Mit dir im Flow vergeht die Zeit echt wie im Flug.",
    ],
    strict: [
      "Haha, kleiner Schlenker – aber du schnappst dir den nächsten Versuch eh sofort!",
      "Kurz noch mal draufschauen, da zwinkert ein Vorzeichen.",
    ],
    thinking: [
      "Du weißt das eigentlich längst – kurz sortieren, dann hast du's!",
      "Gönn dir kurz den Hinweis und mach den Sack zu.",
    ],
    complete: "Ehrlich top! Mit dir lernt es sich einfach am allerbesten.",
  },
};

const AKANE_DEFAULT_DIALOGS: BondLevelDialogs = {
  tier1: {
    greeting:
      "Auf geht's! Keine langen Vorreden – Ärmel hoch, Stift raus und direkt an die Aufgaben!",
    correct: [
      "Bäm! Direkt versenkt – genau so will ich das sehen!",
      "Treffer! Schnell, sauber, weiter zum nächsten!",
      "Yes! Null Zögern, hundert Prozent richtig!",
    ],
    strict: [
      "Stopp, da klemmt was! Nicht raten – sauber umstellen und noch mal drauf!",
      "Fast! Da hat sich ein Rechenfehler reingemogelt. Schnapp ihn dir!",
    ],
    thinking: [
      "Kurz sortieren: Was kürzt sich, was fasst du zuerst zusammen?",
      "Schau auf die Basics – Klammern, Vorzeichen, Potenzen. Da liegt der Schlüssel!",
    ],
    complete: "Stark durchgepowert! Wenn die Basis sitzt, kann dir kein Kapitel was anhaben!",
  },
  tier2: {
    greeting: "Bereit für Tempo? Heute schrauben wir deine Sicherheit noch ein Level höher!",
    correct: [
      "Boom, schon wieder exakt! Dein Tempo wird echt gefährlich gut!",
      "Sauber durchgezogen! So macht Training Spaß!",
    ],
    strict: [
      "Whoa, einen Tick zu schnell! Kurz prüfen, korrigieren, weitermachen!",
      "Knapp daneben – gib nicht auf, der nächste Versuch sitzt!",
    ],
    thinking: [
      "Einmal kurz Struktur reinbringen – Schritt für Schritt umformen!",
      "Check den Hinweis, nimm Anlauf und hau die Lösung raus!",
    ],
    complete: "Hammer Runde! Deine Rechen-Power steigt mit jeder Session!",
  },
  tier3: {
    greeting: "Da ist ja mein Lieblings-Trainingspartner! Zeigen wir der Tafel, wer das Sagen hat!",
    correct: [
      "Unschlagbar! Einfach durchmarschiert – ich feier das!",
      "Perfekt! Genau diese Mischung aus Speed und Präzision!",
    ],
    strict: [
      "Haha, kleiner Ausrutscher – den bügelst du in drei Sekunden wieder glatt!",
      "Kurz draufschauen, Vorzeichen zähmen, fertig!",
    ],
    thinking: [
      "Du hast alle Werkzeuge längst drauf – kurz fokussieren!",
      "Kleiner Check im Hinweis, dann direkt weitersprinten!",
    ],
    complete: "Absolut abgeliefert! Mit deiner Energie knacken wir noch jedes Mathe-Gebiet!",
  },
};

const HARUKA_DEFAULT_DIALOGS: BondLevelDialogs = {
  tier1: {
    greeting:
      "System bereit! Gehen wir das Problem methodisch an – guter Ansatz zuerst, dann sauber ausrechnen.",
    correct: [
      "Sauber umgesetzt! Ansatz stimmt, Ergebnis stimmt – genau mein Stil.",
      "Stark! Systematisch zerlegt und fehlerfrei gelöst.",
      "Korrekt! So funktioniert verlässliche Mathematik in der Praxis.",
    ],
    strict: [
      "Halt – im Zwischenschritt steckt ein Bug. Geh die Gleichung Zeile für Zeile durch!",
      "Noch nicht ganz im Ziel. Prüfe Ansatz, Faktor und Vorzeichen systematisch.",
    ],
    thinking: [
      "Welche Größen hängen hier zusammen? Bau dir erst die Grundformel sauber auf.",
      "Tipp aus der Praxis: Erst vereinfachen, dann einsetzen – spart Fehler!",
    ],
    complete: "Saubere Ausführung von Anfang bis Ende. Das Protokoll ist grün!",
  },
  tier2: {
    greeting: "Gut, dass du am Start bist! Lass uns die nächste Methode direkt praxistauglich machen.",
    correct: [
      "Exakt kalkuliert! Deine Trefferquote sieht inzwischen richtig professionell aus.",
      "Top! Klarer Plan, null Chaos – genau so löst man komplexe Aufgaben.",
    ],
    strict: [
      "Fast – ein kleines Vorzeichen oder ein Faktor weicht noch ab. Kurz nachjustieren!",
      "Debug-Pause: Schau dir die letzte Umformung noch mal genau an.",
    ],
    thinking: [
      "Teile das Problem in zwei kleine Teilaufgaben – dann läuft's rund.",
      "Kurz den Hinweis checken und den Ansatz neu kalibrieren.",
    ],
    complete: "Richtig starkes Teamwork! Effizient, klar und komplett durchdacht.",
  },
  tier3: {
    greeting:
      "Perfektes Timing! Mit dir als Partner wird selbst die anspruchsvollste Rechnung zum Selbstläufer.",
    correct: [
      "Punktlandung! Null Abweichung – besser geht's nicht.",
      "Souverän! Auf dein mathematisches Gespür ist wirklich immer Verlass.",
    ],
    strict: [
      "Mini-Störgröße entdeckt – korrigier die Zeile kurz, dann sind wir wieder auf Kurs!",
      "Du kennst das Muster – einmal kurz nachmessen, dann passt's!",
    ],
    thinking: [
      "Vertrau deinem System – ein kurzer Blick auf die Regel genügt.",
      "Alles da, was du brauchst: Schritt 1 sauber setzen, der Rest folgt automatisch.",
    ],
    complete: "Hundert Prozent abgeliefert! Bestes Mathe-Team – jederzeit wieder!",
  },
};

export const TUTORS: Record<TutorId, TutorConfig> = {
  sora: {
    id: "sora",
    name: "Sora Hinata",
    firstName: "Sora",
    shortTrait: "nerdig-verspielt",
    title: "Analysis-Spezialistin · Hauptfokus",
    personality:
      "Nerdig-verspielt, schlagfertig und verliebt in elegante Rechenwege – neckt dich charmant mit kleinen Mathe-Witzen und wird überraschend schnell verlegen, wenn du stark ablieferst.",
    signatureItem: "Runde Brille, Kreidestaub & Faible für elegante Beweise",
    catchphrase: "Ein sauberer Rechenweg ist wie gute Musik – und wehe, du vergisst das + C.",
    bonusTrackId: "analysis",
    recommended: true,
    recommendedBadge: "Empfohlen · Voll ausgebaut",
    assetFolder: "Mathe",
    accentHex: "#4A6B82",
    accentLightHex: "#6E8EA3",
    accentSoftBg: "bg-[#F3F6F8]",
    accentBorder: "border-[#D8E1E7]",
    accentText: "text-[#4A6B82]",
    defaultDialogs: SORA_DEFAULT_DIALOGS,
    avatarTapReactions: {
      tier1: [
        {
          text: "Hey, Augen auf die Tafel! Die Integrale lösen sich leider nicht durch Anstarren.",
          emotion: "strict",
        },
        {
          text: "Ähm, hab ich Kreide auf der Nase… oder lenkst du mich absichtlich ab?",
          emotion: "surprised",
        },
        {
          text: "Schön, dass ich deine Aufmerksamkeit habe – aber das $dx$ da drüben wird langsam eifersüchtig.",
          emotion: "smug",
        },
        {
          text: "Noch ein Klick und ich zaubere eine Extra-Kettenregel aus dem Ärmel. Trau dich!",
          emotion: "strict",
        },
      ],
      tier2: [
        {
          text: "Okay, kurz schauen erlaubt… aber danach weiterrechnen, Deal?",
          emotion: "happy",
        },
        {
          text: "Du testest gerade, ob ich aus dem Konzept komme, oder? Spoiler: bei Analysis fast unmöglich.",
          emotion: "smug",
        },
        {
          text: "Hör auf so zu grinsen, sonst verliere ich echt noch ein Vorzeichen!",
          emotion: "blush",
        },
        {
          text: "Na gut, kleine Mikro-Pause genehmigt. Aber dein nächster Schritt muss sitzen!",
          emotion: "happy",
        },
      ],
      tier3: [
        {
          text: "Du klickst mich doch nur an, um zu sehen, ob ich rot werde… okay, hat fast geklappt.",
          emotion: "blush",
        },
        {
          text: "Psst… eigentlich mag ich's ja, wenn du mich kurz aus dem Konzept bringst. Sag's bloß niemandem.",
          emotion: "blush",
        },
        {
          text: "Wenn du beim Rechnen halb so fokussiert bist wie beim Mich-Necken, sind dir volle Punkte sicher.",
          emotion: "happy",
        },
        {
          text: "Schon wieder? Langsam glaube ich, du kommst gar nicht nur wegen der Stammfunktionen her…",
          emotion: "blush",
        },
      ],
    },
    bondScenes: SORA_BOND_SCENES,
    voiceUnlocks: [
      {
        id: "sora-voice-1",
        requiredBondLevel: 2,
        title: "Erwischt beim Grinsen",
        quote:
          "Okay, zugegeben: Deine Umformungen sehen langsam richtig elegant aus! Versteh das nicht falsch – ich freu mich bloß über saubere Mathematik… meistens jedenfalls.",
        emotion: "happy",
      },
      {
        id: "sora-voice-2",
        requiredBondLevel: 4,
        title: "Nach der Mathe-Stunde",
        quote:
          "Wenn du weiter so schnell mitdenkst, gehen mir bald die fiesen Fangfragen aus. Trotzdem… komm morgen ruhig wieder vorbei, ja? Mit dir macht die Tafel einfach mehr Spaß.",
        emotion: "happy",
      },
      {
        id: "sora-voice-3",
        requiredBondLevel: 8,
        title: "Lieblings-Lernpartner",
        quote:
          "Ehrlich? Selbst mein Lieblingsbeweis macht nur halb so viel Laune, wenn ich ihn niemandem zeigen kann, der so schlagfertig mitrechnet wie du. Offiziell mein Lieblingsmensch in der Analysis!",
        emotion: "blush",
      },
    ],
    secretNotes: [
      {
        id: "note-sora-1",
        tutorId: "sora",
        requiredBondLevel: 2,
        title: "Soras Integral-Notfallkarte",
        tag: "Analysis-Merksatz",
        content:
          "Beim Integrieren linear verketteter Funktionen vergisst fast jeder den Faktor $\\frac{1}{m}$! Prüfe jede Stammfunktion kurz durch Ableiten im Kopf.",
        formula: "\\int f(m x + c)\\,dx = \\frac{1}{m} \\cdot F(m x + c) + C",
        proTip:
          "Besonders häufige Klassiker: $\\int e^{2x}\\,dx = \\frac{1}{2}e^{2x} + C$ und $\\int \\sin(3x)\\,dx = -\\frac{1}{3}\\cos(3x) + C$.",
      },
      {
        id: "note-sora-2",
        tutorId: "sora",
        requiredBondLevel: 4,
        title: "Flächeninhalt vs. Orientiertes Integral",
        tag: "Fehlerfalle",
        content:
          "Liegt eine Nullstelle $x_0$ im Intervall $[a; b]$, heben sich Flächen oberhalb und unterhalb der $x$-Achse im einfachen Integral gegenseitig auf!",
        formula:
          "A = \\left|\\int_a^{x_0} f(x)\\,dx\\right| + \\left|\\int_{x_0}^b f(x)\\,dx\\right|",
        proTip:
          "Immer zuerst $f(x) = 0$ lösen und prüfen, ob eine Nullstelle zwischen $a$ und $b$ liegt.",
      },
    ],
  },

  kuroha: {
    id: "kuroha",
    name: "Kuroha Reizei",
    firstName: "Kuroha",
    shortTrait: "kühl-analytisch",
    title: "Spezialistin für Lineare Algebra & Geometrie",
    personality:
      "Kühl, analytisch und hochpräzise – liebt klare Vektorräume, elegante Matrix-Zerlegungen und Herleitungen ohne ein einziges überflüssiges Wort.",
    signatureItem: "Kühle Präzision, feiner Graphitstift & geometrischer Blick",
    catchphrase: "Jeder Raum folgt klaren Strukturen – man muss nur die richtige Basis wählen.",
    bonusTrackId: "lineare-algebra",
    assetFolder: "Physik",
    accentHex: "#635A8A",
    accentLightHex: "#857CA9",
    accentSoftBg: "bg-[#F4F3F8]",
    accentBorder: "border-[#DFDCEB]",
    accentText: "text-[#635A8A]",
    defaultDialogs: KUROHA_DEFAULT_DIALOGS,
    avatarTapReactions: {
      tier1: [
        { text: "Fokus auf den Vektorraum – die Matrix diagonalisiert sich nicht von selbst.", emotion: "strict" },
        { text: "Gibt es eine Unklarheit bei der linearen Unabhängigkeit?", emotion: "thinking" },
      ],
      tier2: [
        { text: "Eine kurze Denkpause ist erlaubt. Danach zurück zur Gleichung.", emotion: "neutral" },
        { text: "Du bringst überraschend viel Ruhe und Klarheit an die Tafel.", emotion: "happy" },
      ],
      tier3: [
        { text: "Hm… wenn du mich so ansiehst, verliere ich fast die Determinante aus dem Blick.", emotion: "blush" },
        { text: "Unsere Basis stimmt – genau wie das Teamwork heute.", emotion: "happy" },
      ],
    },
    bondScenes: [],
    voiceUnlocks: [
      {
        id: "kuroha-voice-1",
        requiredBondLevel: 2,
        title: "Klare Struktur",
        quote:
          "Du rätst nicht mehr blind, sondern stellst erst sauber das Gleichungssystem auf. Ein bemerkenswerter Fortschritt.",
        emotion: "thinking",
      },
      {
        id: "kuroha-voice-2",
        requiredBondLevel: 4,
        title: "Anerkennung",
        quote:
          "Deine Intuition für Vektoren, Projektionen und Eigenräume wird immer schärfer. Ich plane bereits anspruchsvollere Beweise für dich.",
        emotion: "happy",
      },
      {
        id: "kuroha-voice-3",
        requiredBondLevel: 8,
        title: "Perfekte Basis",
        quote:
          "Wenn du neben mir an der Tafel stehst, wirkt selbst ein hochdimensionaler Raum plötzlich vertraut. Bleib noch ein bisschen.",
        emotion: "blush",
      },
    ],
    secretNotes: [
      {
        id: "note-kuroha-1",
        tutorId: "kuroha",
        requiredBondLevel: 2,
        title: "Kurohas Orthogonalitäts-Check",
        tag: "Vektor-Regel",
        content:
          "Zwei von Null verschiedene Vektoren $\\vec{u}$ und $\\vec{v}$ stehen genau dann senkrecht aufeinander, wenn ihr **Skalarprodukt Null** ergibt.",
        formula: "\\vec{u} \\perp \\vec{v} \\quad \\Longleftrightarrow \\quad \\vec{u} \\cdot \\vec{v} = u_1 v_1 + u_2 v_2 + u_3 v_3 = 0",
        proTip:
          "Für eine Ebene in Normalenform genügt ein einziger Normalenvektor $\\vec{n} = \\vec{u} \\times \\vec{v}$, der zu beiden Spannvektoren orthogonal ist.",
      },
      {
        id: "note-kuroha-2",
        tutorId: "kuroha",
        requiredBondLevel: 4,
        title: "Determinante & Invertierbarkeit",
        tag: "Matrix-Kompass",
        content:
          "Eine quadratische Matrix $A$ ist genau dann invertierbar (und das LGS $A\\vec{x} = \\vec{b}$ eindeutig lösbar), wenn $\\det(A) \\neq 0$ gilt.",
        formula: "\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = a d - b c \\neq 0",
        proTip:
          "Geometrisch misst $|\\det(A)|$ den Flächen- bzw. Volumenfaktor der linearen Abbildung: Bei $\\det(A) = 0$ kollabiert der Raum in eine niedrigere Dimension.",
      },
    ],
  },

  midori: {
    id: "midori",
    name: "Midori Hayakawa",
    firstName: "Midori",
    shortTrait: "locker-anschaulich",
    title: "Spezialistin für Stochastik",
    personality:
      "Locker, aufmerksam und extrem anschaulich – übersetzt trockene Wahrscheinlichkeiten in glasklare Bilder, Baumdiagramme und intuitive Alltagsbeispiele.",
    signatureItem: "Notizbuch voller Skizzen, Würfel-Doodles & ruhiges Lächeln",
    catchphrase: "Zufall wirkt nur chaotisch, bis du die passende Verteilung danebenlegst.",
    bonusTrackId: "stochastik",
    assetFolder: "Bio",
    accentHex: "#4F7A65",
    accentLightHex: "#749C88",
    accentSoftBg: "bg-[#EDF3F0]",
    accentBorder: "border-[#D1E0D8]",
    accentText: "text-[#4F7A65]",
    defaultDialogs: MIDORI_DEFAULT_DIALOGS,
    avatarTapReactions: {
      tier1: [
        { text: "Na, kleine Aufmerksamkeitsspitze? Zurück zur Verteilung!", emotion: "happy" },
        { text: "Die Wahrscheinlichkeit für einen Treffer steigt, wenn wir weiterrechnen.", emotion: "thinking" },
      ],
      tier2: [
        { text: "Kurz durchatmen schadet nie – danach sieht jedes Baumdiagramm entspannter aus.", emotion: "happy" },
        { text: "Schön, dass du so locker und konzentriert bei der Sache bleibst!", emotion: "happy" },
      ],
      tier3: [
        { text: "Haha, eindeutig eine positive Korrelation zwischen uns – weiter geht's!", emotion: "blush" },
        { text: "Mit dir lernt es sich wirklich wie von selbst.", emotion: "happy" },
      ],
    },
    bondScenes: [],
    voiceUnlocks: [
      {
        id: "midori-voice-1",
        requiredBondLevel: 2,
        title: "Gute Trefferquote",
        quote:
          "Schau mal – deine Lernkurve steigt steiler an als jede kumulierte Verteilungsfunktion. Weiter so, das sitzt richtig gut!",
        emotion: "happy",
      },
      {
        id: "midori-voice-2",
        requiredBondLevel: 4,
        title: "Intuitives Gespür",
        quote:
          "Ich freu mich jedes Mal, wenn wir zusammen üben. Du durchschaust inzwischen sogar fiese Bayes-Aufgaben auf den ersten Blick!",
        emotion: "happy",
      },
      {
        id: "midori-voice-3",
        requiredBondLevel: 8,
        title: "Kein Zufall mehr",
        quote:
          "Ehrlich gesagt? Dass wir ein so gutes Lernteam geworden sind, hat mit Zufall längst nichts mehr zu tun – das ist p = 1.",
        emotion: "blush",
      },
    ],
    secretNotes: [
      {
        id: "note-midori-1",
        tutorId: "midori",
        requiredBondLevel: 2,
        title: "Midoris Binomial-Kompass",
        tag: "Merksatz",
        content:
          "Bei einer Bernoulli-Kette der Länge $n$ mit Trefferwahrscheinlichkeit $p$ ergeben sich Erwartungswert und Standardabweichung sofort aus zwei kompakten Formeln.",
        formula: "\\mu = n \\cdot p, \\qquad \\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)}",
        proTip:
          "Prüfe immer zuerst: Bleibt $p$ bei jedem Zug konstant (mit Zurücklegen)? Nur dann gilt die Binomialverteilung!",
      },
      {
        id: "note-midori-2",
        tutorId: "midori",
        requiredBondLevel: 4,
        title: "Satz von Bayes ohne Knoten im Kopf",
        tag: "Anschauungs-Trick",
        content:
          "Verwechsle niemals $P_A(B)$ mit $P_B(A)$! Mit einer Vierfeldertafel drehst du jede bedingte Wahrscheinlichkeit in Sekunden fehlerfrei um.",
        formula: "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{P(B \\mid A) \\cdot P(A)}{P(B)}",
        proTip:
          "Tipp bei seltenen Ereignissen: Rechne kurz mit $1000$ fiktiven Fällen in einer Tabelle – dann siehst du sofort, warum die Basisrate so wichtig ist!",
      },
    ],
  },

  akane: {
    id: "akane",
    name: "Akane Rindō",
    firstName: "Akane",
    shortTrait: "energetisch-direkt",
    title: "Spezialistin für Grundlagen",
    personality:
      "Energetisch, direkt und motivierend – räumt wackelige Rechen-Basics ohne Schnörkel aus dem Weg und bringt dich blitzschnell auf sichere Betriebstemperatur.",
    signatureItem: "Roter Korrekturstift, schnelles Tempo & klare Ansagen",
    catchphrase: "Sitzende Basics sind die halbe Miete – also Stift raus und los!",
    bonusTrackId: "grundlagen",
    assetFolder: "Chemie",
    accentHex: "#C28432",
    accentLightHex: "#D6A058",
    accentSoftBg: "bg-[#FAF4EA]",
    accentBorder: "border-[#EAD9BF]",
    accentText: "text-[#A06B22]",
    defaultDialogs: AKANE_DEFAULT_DIALOGS,
    avatarTapReactions: {
      tier1: [
        { text: "Hey, nicht trödeln – die nächste Gleichung wartet schon!", emotion: "strict" },
        { text: "Aufgewärmt? Dann zeigen wir den Potenzgesetzen, wer schneller ist!", emotion: "happy" },
      ],
      tier2: [
        { text: "Haha, kurze Verschnaufpause genehmigt – aber danach wieder Vollgas!", emotion: "happy" },
        { text: "Zwischen uns stimmt das Lerntempo langsam richtig gut!", emotion: "smug" },
      ],
      tier3: [
        { text: "Wenn du mich noch mal anstuppst, verdopple ich die Tempo-Runde – trau dich!", emotion: "blush" },
        { text: "Mit dir wird selbst trockenes Term-Umstellen nie langweilig.", emotion: "happy" },
      ],
    },
    bondScenes: [],
    voiceUnlocks: [
      {
        id: "akane-voice-1",
        requiredBondLevel: 2,
        title: "Saubere Basis",
        quote:
          "Haha, nicht schlecht! Kein einziger Vorzeichen-Dreher beim Ausmultiplizieren – dein Fundament steht!",
        emotion: "happy",
      },
      {
        id: "akane-voice-2",
        requiredBondLevel: 4,
        title: "Im Rhythmus",
        quote:
          "Du stellst Gleichungen inzwischen schneller um, als ich sie anschreiben kann. Richtig stark!",
        emotion: "happy",
      },
      {
        id: "akane-voice-3",
        requiredBondLevel: 8,
        title: "Vollgas-Team",
        quote:
          "Ganz ehrlich: Mit dir macht jedes Warm-up doppelt so viel Spaß. Zusammen bügeln wir jede Lücke im Handumdrehen glatt!",
        emotion: "blush",
      },
    ],
    secretNotes: [
      {
        id: "note-akane-1",
        tutorId: "akane",
        requiredBondLevel: 2,
        title: "Akanes Potenz- & Wurzel-Spickzettel",
        tag: "Grundlagen-Boost",
        content:
          "Schreibe Wurzeln und Brüche mit $x$ im Nenner sofort als Potenzen um – dann gelten für Ableiten, Integrieren und Kürzen dieselben drei Regeln.",
        formula: "\\frac{1}{x^n} = x^{-n}, \\qquad \\sqrt[n]{x^m} = x^{\\frac{m}{n}}, \\qquad x^a \\cdot x^b = x^{a+b}",
        proTip:
          "Merke: $\\sqrt{x} = x^{1/2}$ und $\\frac{1}{\\sqrt{x}} = x^{-1/2}$ – damit sparst du dir in der Analysis zig Sonderfälle!",
      },
      {
        id: "note-akane-2",
        tutorId: "akane",
        requiredBondLevel: 4,
        title: "Die Satz-vom-Nullprodukt-Abkürzung",
        tag: "Umform-Trick",
        content:
          "Teile bei Gleichungen niemals blind durch $x$ (sonst verlierst du die Lösung $x = 0$)! Klammere stattdessen konsequent aus.",
        formula: "x^3 - 4x = 0 \\;\\Longleftrightarrow\\; x(x^2 - 4) = 0 \\;\\Longrightarrow\\; x_1 = 0,\\; x_{2,3} = \\pm 2",
        proTip:
          "Ein Produkt ist genau dann Null, wenn mindestens ein Faktor Null ist – gilt genauso für $e^x \\cdot (2x - 6) = 0$ (da $e^x > 0$)!",
      },
    ],
  },

  haruka: {
    id: "haruka",
    name: "Haruka Tōjō",
    firstName: "Haruka",
    shortTrait: "praktisch-systematisch",
    title: "Spezialistin für Angewandte & Quanten-Mathe",
    personality:
      "Praktisch, systematisch und lösungsorientiert – verbindet komplexe Zahlen, Fourier-Spektren und Quanten-Vektorräume mit klaren Methoden und realer Intuition.",
    signatureItem: "System-Notizen, Phasen-Diagramme & pragmatischer Fokus",
    catchphrase: "Rechne nicht blind drauflos – versteh die Struktur dahinter und wende sie sauber an!",
    bonusTrackId: "angewandte-quanten",
    assetFolder: "NWT",
    accentHex: "#C96442",
    accentLightHex: "#DB8364",
    accentSoftBg: "bg-[#F7ECE7]",
    accentBorder: "border-[#E9CEC3]",
    accentText: "text-[#C96442]",
    defaultDialogs: HARUKA_DEFAULT_DIALOGS,
    avatarTapReactions: {
      tier1: [
        { text: "System-Check: Fokus zurück auf die Gleichung, wir haben Amplituden zu berechnen!", emotion: "strict" },
        { text: "Alles normiert? Dann weiter im Rechenprotokoll!", emotion: "thinking" },
      ],
      tier2: [
        { text: "Haha, kurzer Phasen-Check bestanden. Weiter im Takt!", emotion: "happy" },
        { text: "Konstruktive Interferenz heute – du bist voll auf Kurs!", emotion: "happy" },
      ],
      tier3: [
        { text: "Brauchst du wieder eine Extraportion Motivation? Kriegst du sofort!", emotion: "happy" },
        { text: "Bestes Team für komplexe Probleme – und jetzt ab zum nächsten Schritt!", emotion: "blush" },
      ],
    },
    bondScenes: [],
    voiceUnlocks: [
      {
        id: "haruka-voice-1",
        requiredBondLevel: 2,
        title: "Saubere Methode",
        quote:
          "Stark! Du prüfst erst die Grundstruktur, statt wild zu rechnen. Genau so löst man auch echte Forschungsprobleme!",
        emotion: "happy",
      },
      {
        id: "haruka-voice-2",
        requiredBondLevel: 4,
        title: "Systematisches Teamwork",
        quote:
          "Mit dir im Team fliegen wir durch komplexe Zahlen und Operatoren in halber Zeit. Lust auf noch eine Runde?",
        emotion: "happy",
      },
      {
        id: "haruka-voice-3",
        requiredBondLevel: 8,
        title: "Konstruktive Interferenz",
        quote:
          "Ganz ehrlich: Du bist der beste Lernpartner, den ich mir wünschen kann. Unsere Phasen passen zu hundert Prozent zusammen!",
        emotion: "blush",
      },
    ],
    secretNotes: [
      {
        id: "note-haruka-1",
        tutorId: "haruka",
        requiredBondLevel: 2,
        title: "Harukas Euler- & Amplituden-Karte",
        tag: "Komplexe Mathe",
        content:
          "In der Polarform $z = r e^{i\\varphi}$ werden Multiplikationen zu einfachen Drehungen – und das Betragsquadrat liefert direkt die Wahrscheinlichkeit!",
        formula: "e^{i\\varphi} = \\cos\\varphi + i\\sin\\varphi, \\qquad |z|^2 = z^* \\cdot z = r^2",
        proTip:
          "Für komplexe Amplituden $\\psi = a + bi$ gilt immer $|\\psi|^2 = a^2 + b^2$ – nicht einfach $\\psi^2$ rechnen!",
      },
      {
        id: "note-haruka-2",
        tutorId: "haruka",
        requiredBondLevel: 4,
        title: "Bra-Ket-Normierung auf einen Blick",
        tag: "Quanten-Mathe",
        content:
          "Ein Quantenzustand $|\\psi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle$ ist genau dann physikalisch gültig normiert, wenn die Summe der Betragsquadrate $1$ ergibt.",
        formula: "\\langle \\psi \\mid \\psi \\rangle = |\\alpha|^2 + |\\beta|^2 = 1",
        proTip:
          "Die Messwahrscheinlichkeit für $|0\\rangle$ ist $|\\alpha|^2$, für $|1\\rangle$ ist sie $|\\beta|^2$ – globale Phasen $e^{i\\theta}$ ändern daran nichts.",
      },
    ],
  },
};

export function normalizeTutorId(raw: string | undefined | null): TutorId | null {
  if (!raw) return null;
  const lower = raw.trim().toLowerCase();
  if (lower === "sora" || lower === "mathe") return "sora";
  if (lower === "kuroha" || lower === "physik") return "kuroha";
  if (lower === "midori" || lower === "bio") return "midori";
  if (lower === "akane" || lower === "chemie") return "akane";
  if (lower === "haruka" || lower === "nwt") return "haruka";
  return null;
}

export function isTutorSpecialtyTrack(tutorId: TutorId, trackId: TrackId): boolean {
  return TUTORS[tutorId].bonusTrackId === trackId;
}

export function getTutorDialogsForTopic(
  tutorId: TutorId,
  topicDialogs: BondLevelDialogs
): BondLevelDialogs {
  if (tutorId === "sora") {
    return topicDialogs;
  }
  return TUTORS[tutorId].defaultDialogs;
}
