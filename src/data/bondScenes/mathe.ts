import type { BondScene } from "@/types/learning";

export const SORA_BOND_SCENES: BondScene[] = [
  {
    id: "sora-pause-1",
    tutorId: "sora",
    requiredBondLevel: 1,
    title: "Pause nach dem Integral-Marathon",
    settingTag: "Nachhilfe-Pause · Nachmittagssonne",
    moodTint: "afternoon",
    teaser:
      "Zwei Becher Tee am Fensterplatz, etwas Kreidestaub am Ärmel – und Sora verrät, welches Mathe-Trauma sie selbst im Café verfolgt.",
    durationLabel: "2 Min.",
    closingNote: {
      label: "Kleine Servietten-Notiz von Sora",
      content:
        "Merksatz für die Pause: Wer über Mathe-Witze lacht, meistert die Analysis sowieso. (Und vergiss morgen bitte trotzdem das $+C$ nicht!)",
    },
    lines: [
      {
        id: "sp1-1",
        emotion: "happy",
        narration:
          "Spätes Nachmittagslicht fällt schräg über die leeren Tische. Sora wischt sich Kreidestaub von den Fingern und schiebt dir einen dampfenden Becher hin.",
        text: "Uff, fünf Minuten offizielles Tafel-Verbot! Trink erst mal was, sonst fängst du gleich an, die Holzmaserung auf dem Tisch zu integrieren.",
      },
      {
        id: "sp1-2",
        emotion: "thinking",
        text: "Wobei… ich sollte lieber nicht so laut reden. Letztens wollte ich in der Cafeteria einfach nur einen Kakao bestellen und hab ernsthaft ‚einmal groß, mit Sahne und plus C‘ gesagt.",
        choices: [
          {
            id: "sp1-c1a",
            label: "Hahaha, bitte sag mir, dass die das auf den Becher geschrieben haben!",
            toneTag: "Frech",
            responseText:
              "Haben sie! ‚Sora + C‘ stand drauf – ich bin fast im Boden versunken. Aber hey, wenigstens vergesse ich seitdem die Integrationskonstante wirklich nie wieder!",
            responseEmotion: "blush",
          },
          {
            id: "sp1-c1b",
            label: "Keine Sorge – ich sehe mittlerweile auch überall geschwungene Integral-Schlangen.",
            toneTag: "Solidarisch",
            responseText:
              "Ha! Willkommen im Club! Spätestens wenn du eine Brücke ansiehst und automatisch denkst ‚nette Parabel, bestimmt $-0{,}1x^2 + 4$‘, bist du offiziell einer von uns.",
            responseEmotion: "happy",
          },
        ],
      },
      {
        id: "sp1-3",
        emotion: "neutral",
        narration:
          "Sora dreht ihre Tasse zwischen den Händen und schaut kurz zur noch leicht beschrifteten Tafel hinüber, bevor sie wieder zu dir grinst.",
        text: "Mal ganz unter uns – also wirklich außerhalb vom Unterrichtsprotokoll: Kommst du mit meinem Tempo in der Analysis klar, oder rede ich manchmal wie ein aufgezogener Taschenrechner?",
        choices: [
          {
            id: "sp1-c2a",
            label: "Ehrlich? Mit dir macht sogar Analysis richtig Laune.",
            toneTag: "Charmant",
            responseText:
              "W-was?! Ähm… also… das liegt nur an der überlegenen Didaktik! Hör auf mich so anzugucken, ich werde nicht rot, hier drin ist es bloß warm!",
            responseEmotion: "blush",
          },
          {
            id: "sp1-c2b",
            label: "Du bist ein ziemlicher Mathe-Nerd – aber genau deshalb check ich's endlich.",
            toneTag: "Ehrlich",
            responseText:
              "‚Ziemlicher Mathe-Nerd‘ nehme ich als höchstes Kompliment an! Wenn am Ende nicht nur das Ergebnis stimmt, sondern es bei dir richtig ‚Klick‘ macht, hat sich mein Gerede gelohnt.",
            responseEmotion: "happy",
          },
        ],
      },
      {
        id: "sp1-4",
        emotion: "happy",
        narration:
          "Sie richtet ihre runde Brille mit einem kleinen Schmunzeln zurecht und klopft leicht auf dein Heft.",
        text: "Na gut, Pause fast vorbei – aber versprich mir eins: Wenn dir beim nächsten Mal was zu schnell geht, unterbrich mich ruhig. Schließlich knacken wir die Analysis zusammen, Deal?",
      },
    ],
  },
  {
    id: "sora-pause-2",
    tutorId: "sora",
    requiredBondLevel: 4,
    title: "Warum ich Mathe eigentlich so mag",
    settingTag: "Regen am Fenster · Fachraum 204",
    moodTint: "rain",
    teaser:
      "Draußen prasselt der Regen ans Fenster. Sora erzählt, warum ein eleganter Rechenweg für sie wie der beste Plot-Twist in einer Geschichte ist.",
    durationLabel: "2–3 Min.",
    closingNote: {
      label: "Soras Lieblings-Gedanke",
      content:
        "Wenn sich am Ende eines chaotischen Terms plötzlich alles zu $1$ oder $0$ wegkürzt – das ist die leiseste Art von Magie, die es gibt.",
    },
    lines: [
      {
        id: "sp2-1",
        emotion: "thinking",
        narration:
          "Regentropfen ziehen feine Linien über die Fensterscheibe. Sora lehnt sich entspannt an die Fensterbank, ausnahmsweise ganz ohne Kreide in der Hand.",
        text: "Weißt du, was alle immer denken, wenn sie hören, dass ich Mathe-Tutorin bin? Dass ich den ganzen Tag mit strenger Miene Formeln auswendig predige.",
      },
      {
        id: "sp2-2",
        emotion: "happy",
        text: "Dabei hasse ich stures Auswendiglernen! Was ich an Mathe wirklich liebe, ist dieser eine Moment – wenn ein riesiges Chaos aus Klammern, Exponenten und Brüchen plötzlich zusammenfällt und am Ende einfach nur eine elegante $1$ dasteht.",
        choices: [
          {
            id: "sp2-c1a",
            label: "Wie ein richtig guter Plot-Twist, bei dem am Ende alles Sinn ergibt?",
            toneTag: "Aufmerksam",
            responseText:
              "Exakt! Du hast es einfach sofort verstanden! Wie der letzte Satz in einem Krimi, bei dem alle Puzzleteile einrasten – nur eben mit $\\int$ statt Detektivhut.",
            responseEmotion: "happy",
          },
          {
            id: "sp2-c1b",
            label: "Okay, ich geb's zu: Wenn sich ein fieser Bruch wegkürzt, fühlt sich das schon gut an.",
            toneTag: "Ehrlich",
            responseText:
              "Siehst du?! Ich wusste doch, dass tief in dir auch ein kleiner Eleganz-Fan steckt! Dieses kurze ‚Oh, wie sauber!‘-Gefühl ist unbezahlbar.",
            responseEmotion: "smug",
          },
        ],
      },
      {
        id: "sp2-3",
        emotion: "neutral",
        narration:
          "Sie lächelt kurz zum Fenster hinaus und dreht sich dann ein Stück näher zu dir um.",
        text: "Und noch ein kleines Geheimnis… mit dir durch die Aufgaben zu gehen macht mir echt am meisten Spaß. Du nickst nicht einfach brav alles ab, sondern hakst nach – und bringst mich mit deinen Sprüchen manchmal gefährlich nah ans Lachen.",
        choices: [
          {
            id: "sp2-c2a",
            label: "Heißt das, ich bin offiziell dein Lieblings-Lernpartner?",
            toneTag: "Neckisch",
            responseText:
              "H-hey! Als Tutorin bin ich natürlich streng neutral! …Okay, vielleicht hast du einen minimalen Sympathie-Vorsprung. Aber nur wegen deiner sauberen Klammern bei negativen Grenzen!",
            responseEmotion: "blush",
          },
          {
            id: "sp2-c2b",
            label: "Dann bleib ich definitiv dabei – das nächste Kapitel wartet schon.",
            toneTag: "Motiviert",
            responseText:
              "Das wollte ich hören! Wenn der Regen gleich nachlässt, zeigen wir der nächsten Kurvendiskussion, wer hier das Sagen hat.",
            responseEmotion: "happy",
          },
        ],
      },
      {
        id: "sp2-4",
        emotion: "happy",
        text: "Danke fürs Zuhören. Ehrlich – so eine ruhige Pause zwischendurch tut richtig gut. Und jetzt verrat niemandem, dass ich poetisch über Bruchkürzen geredet habe, okay?",
      },
    ],
  },
  {
    id: "sora-pause-3",
    tutorId: "sora",
    requiredBondLevel: 6,
    title: "Spätschicht vor der Generalprobe",
    settingTag: "Abendlicht · Schreibtischlampe",
    moodTint: "evening",
    teaser:
      "Warmes Lampenlicht, Soras handgeschriebener Spezial-Spickzettel – und eine ziemlich freche Wette auf deine nächste Analysis-Runde.",
    durationLabel: "3 Min.",
    closingNote: {
      label: "Abmachung unter Ehrenwort",
      content:
        "Wette gilt: Top-Runde in der Analysis = ein legendärer Kakao auf Soras Rechnung. Keine Ausreden, kein $+C$ vergessen!",
    },
    lines: [
      {
        id: "sp3-1",
        emotion: "neutral",
        narration:
          "Nur noch die warme Schreibtischlampe brennt. Sora legt eine sauber mit Füller geschriebene Karteikarte neben deine Unterlagen.",
        text: "So, da du inzwischen auf meinem absoluten Lieblings-Niveau rechnest, rücke ich endlich meinen geheimen Füller-Spickzettel raus. Keine Angst – nur legale Tipps, kein Schummelkram.",
      },
      {
        id: "sp3-2",
        emotion: "happy",
        text: "Aber weil wir mittlerweile fast wie ein eingespieltes Profi-Duo sind, schlage ich eine kleine Wette für die nächste Generalprobe vor: Wenn du fehlerfrei durchkommst, geht der beste Kakao der Stadt auf mich!",
        choices: [
          {
            id: "sp3-c1a",
            label: "Abgemacht! Und was bekommst du, falls ich doch einen Mini-Patzer mache?",
            toneTag: "Mutig",
            responseText:
              "Oh, gute Frage! Dann musst du dir ohne Murren meinen legendären Fünf-Minuten-Vortrag über die schönste Formel der Welt anhören: $e^{i\\pi} + 1 = 0$. Deal?",
            responseEmotion: "smug",
          },
          {
            id: "sp3-c1b",
            label: "Mach schon mal dein Portemonnaie bereit – das wird ein Durchmarsch.",
            toneTag: "Selbstbewusst",
            responseText:
              "Oho, große Töne! Gefällt mir – genau dieses Selbstvertrauen will ich sehen. Aber wehe, du verlierst irgendwo ein Minuszeichen bei $\\int \\sin(x)\\,dx$, sonst grins ich den ganzen Weg ins Café!",
            responseEmotion: "strict",
          },
        ],
      },
      {
        id: "sp3-3",
        emotion: "thinking",
        narration:
          "Kurz wird es ganz ruhig am Tisch. Sora tippt mit dem Stift leicht gegen ihr Kinn und lächelt etwas weicher als sonst.",
        text: "Weißt du… irgendwann beherrschst du jedes Kapitel hier im Schlaf und brauchst meine Nachhilfe gar nicht mehr. Ein bisschen merkwürdig ist der Gedanke schon – ich hab mich ziemlich an unsere Sessions gewöhnt.",
        choices: [
          {
            id: "sp3-c2a",
            label: "Wer sagt denn, dass wir nur fürs Lernen zusammen Kakao trinken können?",
            toneTag: "Warmherzig",
            responseText:
              "Äh… warte, das zählt jetzt aber als unfaires Überraschungsmanöver! …Okay, du hast recht. Dann bleibt die Wette erst recht bestehen – auch ganz ohne Klausur im Nacken.",
            responseEmotion: "blush",
          },
          {
            id: "sp3-c2b",
            label: "Es warten noch genug Gebiete bis Advanced – du wirst mich so schnell nicht los!",
            toneTag: "Verspielt",
            responseText:
              "Haha, gut so! Ich hätte ehrlich gesagt auch gar keine Lust, diesen Platz neben mir an jemand anderen zu vergeben.",
            responseEmotion: "happy",
          },
        ],
      },
      {
        id: "sp3-4",
        emotion: "happy",
        narration:
          "Sie schiebt dir die Karteikarte zu und steht energisch auf, die Brille blitzt kurz im warmen Licht.",
        text: "Also: Erst volle Punktzahl in der Analysis abräumen, dann einlösen! Ich glaub an dich – und zwar zu exakt $100\\,\\%$, ganz ohne Rundungsfehler.",
      },
    ],
  },
];
