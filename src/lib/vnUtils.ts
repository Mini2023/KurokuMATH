import type { BondTier, TutorEmotion, TutorId } from "@/types/learning";

/**
 * Finds the matching closing delimiter (e.g. `**` or `*`) while safely skipping
 * over `$...$`, `$$...$$`, and `` `...` `` spans so nested KaTeX like `**$+ C$**`
 * or `**Stammfunktion $F$**` stays intact as one atomic token.
 */
function findClosingDelimiter(text: string, start: number, delimiter: "**" | "*"): number {
  let i = start;
  while (i < text.length) {
    if (text[i] === "\n") return -1;

    // Skip display math $$...$$
    if (text.startsWith("$$", i)) {
      const end = text.indexOf("$$", i + 2);
      if (end !== -1) {
        i = end + 2;
        continue;
      }
    }

    // Skip inline math $...$
    if (text[i] === "$" && !text.startsWith("$$", i)) {
      let j = i + 1;
      while (j < text.length && text[j] !== "\n") {
        if (text[j] === "\\" && j + 1 < text.length) {
          j += 2;
          continue;
        }
        if (text[j] === "$") {
          break;
        }
        j++;
      }
      if (j < text.length && text[j] === "$") {
        i = j + 1;
        continue;
      }
    }

    // Skip inline code `...`
    if (text[i] === "`") {
      const end = text.indexOf("`", i + 1);
      if (end !== -1) {
        i = end + 1;
        continue;
      }
    }

    if (delimiter === "**" && text.startsWith("**", i)) {
      return i;
    }

    if (
      delimiter === "*" &&
      text[i] === "*" &&
      !text.startsWith("**", i) &&
      i > start &&
      text[i - 1] !== " "
    ) {
      return i;
    }

    i++;
  }
  return -1;
}

/**
 * Splits prose into atomic KaTeX (`$...$`, `$$...$$`), bold (`**...**`, including
 * nested `$...$` like `**$+ C$**`), italic (`*...*`), inline code (`` `...` ``),
 * and single Unicode character tokens so the VN typewriter never flashes broken
 * raw LaTeX or raw markdown asterisks.
 */
export function tokenizeForTypewriter(text: string): string[] {
  const tokens: string[] = [];
  let i = 0;

  while (i < text.length) {
    // 1. Display math $$...$$
    if (text.startsWith("$$", i)) {
      const end = text.indexOf("$$", i + 2);
      if (end !== -1 && end > i + 2) {
        tokens.push(text.slice(i, end + 2));
        i = end + 2;
        continue;
      }
    }

    // 2. Inline math $...$
    if (text[i] === "$" && !text.startsWith("$$", i)) {
      let j = i + 1;
      while (j < text.length && text[j] !== "\n") {
        if (text[j] === "\\" && j + 1 < text.length) {
          j += 2;
          continue;
        }
        if (text[j] === "$") break;
        j++;
      }
      if (j < text.length && text[j] === "$" && j > i + 1) {
        tokens.push(text.slice(i, j + 1));
        i = j + 1;
        continue;
      }
    }

    // 3. Bold **...** (may wrap $...$ or `...`)
    if (text.startsWith("**", i)) {
      const end = findClosingDelimiter(text, i + 2, "**");
      if (end !== -1 && end > i + 2) {
        tokens.push(text.slice(i, end + 2));
        i = end + 2;
        continue;
      }
    }

    // 4. Italic *...* (not followed by space or *)
    if (text[i] === "*" && !text.startsWith("**", i) && i + 1 < text.length && text[i + 1] !== " ") {
      const end = findClosingDelimiter(text, i + 1, "*");
      if (end !== -1 && end > i + 1) {
        tokens.push(text.slice(i, end + 1));
        i = end + 1;
        continue;
      }
    }

    // 5. Inline code `...`
    if (text[i] === "`") {
      const end = text.indexOf("`", i + 1);
      if (end !== -1 && end > i + 1) {
        tokens.push(text.slice(i, end + 1));
        i = end + 1;
        continue;
      }
    }

    // 6. Single Unicode code point
    const cp = text.codePointAt(i);
    const step = cp !== undefined && cp > 0xffff ? 2 : 1;
    tokens.push(text.slice(i, i + step));
    i += step;
  }

  return tokens;
}

export interface VnClosingImpression {
  emotion: TutorEmotion;
  impressionLabel: string;
  impressionSublabel: string;
  closingQuote: string;
}

/**
 * Computes a calm, qualitative closing mood & personal line for the VN session summary.
 */
export function getVnClosingImpression(params: {
  tutorId: TutorId;
  tutorName: string;
  bondTier: BondTier;
  totalChecks: number;
  firstTryChecks: number;
  banterCount: number;
  fallbackCompleteLine: string;
}): VnClosingImpression {
  const {
    tutorId,
    tutorName,
    bondTier,
    totalChecks,
    firstTryChecks,
    banterCount,
    fallbackCompleteLine,
  } = params;

  const firstName = tutorName.split(" ")[0] ?? tutorName;
  const isStrongRun = totalChecks === 0 || firstTryChecks === totalChecks;
  const isGoodRun = totalChecks > 0 && firstTryChecks >= Math.ceil(totalChecks / 2);

  if (tutorId === "sora") {
    if (totalChecks > 0 && firstTryChecks === totalChecks) {
      const quoteByTier: Record<BondTier, string> = {
        tier1:
          "Warte mal… jeden einzigen Tafel-Check direkt im ersten Anlauf?! Okay, ich geb's zu – ich bin echt beeindruckt. Und jetzt hör auf so triumphierend zu grinsen, im Quiz wird's ernst!",
        tier2:
          "Kein einziger Umweg, kein verlorenes Vorzeichen – ähem, also… das war ziemlich stark. Wenn du so weitermachst, machst du mich hier an der Tafel noch arbeitslos.",
        tier3:
          "Makellos abgeliefert – ernsthaft, mein Mathe-Herz schlägt gerade minimal schneller. Sag das niemandem, ja? Komm, lass uns das Niveau direkt im Quiz auskosten!",
      };
      return {
        emotion: bondTier === "tier3" ? "blush" : "happy",
        impressionLabel: "Sora ist sichtlich beeindruckt",
        impressionSublabel: "Alle Tafel-Checks direkt auf Anhieb gelöst",
        closingQuote: quoteByTier[bondTier],
      };
    }

    if (isGoodRun) {
      const quoteByTier: Record<BondTier, string> = {
        tier1:
          "Stark durchgezogen! Ein kleiner Schlenker war dabei, aber genau dafür ist die Tafel ja da – und am Ende saß jeder Rechenweg.",
        tier2:
          "Richtig schöne Runde mit dir! Einmal kurz gezuckt, sofort korrigiert – genau so brennen sich die Tricks nachhaltig ein.",
        tier3:
          "Lief richtig rund heute! Selbst bei den fiesen Stellen hast du dich nicht aus der Ruhe bringen lassen – ich wusste, dass wir ein starkes Team sind.",
      };
      return {
        emotion: "happy",
        impressionLabel: "Sora grinst zufrieden",
        impressionSublabel: "Stark mitgedacht & sauber korrigiert",
        closingQuote: quoteByTier[bondTier],
      };
    }

    return {
      emotion: banterCount > 0 ? "happy" : "neutral",
      impressionLabel: "Sora feuert dich an",
      impressionSublabel: "Alle Schritte gemeinsam an der Tafel geknackt",
      closingQuote:
        "Hey, kein Stress wegen ein paar Anläufen – wer an der Tafel stolpert, stolpert später im Ernstfall nicht mehr. Schnapp dir jetzt das Quiz, das wird sitzen!",
    };
  }

  if (isStrongRun) {
    return {
      emotion: "happy",
      impressionLabel: `${firstName} ist beeindruckt`,
      impressionSublabel: "Tafel-Lektion souverän abgeschlossen",
      closingQuote: fallbackCompleteLine,
    };
  }

  return {
    emotion: "happy",
    impressionLabel: `${firstName} nickt anerkennend`,
    impressionSublabel: "Kernideen sauber durchgearbeitet",
    closingQuote: fallbackCompleteLine,
  };
}
