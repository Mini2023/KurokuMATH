import type { TutorEmotion } from "@/types/learning";

export interface AnswerSpec {
  expectedValue?: number;
  tolerance?: number;
  relativeTolerance?: number;
  acceptedAnswers?: string[];
  acceptedUnits?: string[];
  unitRequired?: boolean;
}

export type AnswerCheckStatus =
  | "correct"
  | "unit_missing"
  | "unit_wrong"
  | "sign_error"
  | "factor_10_error"
  | "close_rounding"
  | "wrong";

export interface AnswerCheckResult {
  isCorrect: boolean;
  isNearMiss: boolean;
  status: AnswerCheckStatus;
  recommendedEmotion: TutorEmotion;
  feedbackTitle: string;
  feedbackMessage: string;
  parsedNumber?: number | null;
}

/**
 * Normalizes raw user input:
 * - German decimal commas -> dots
 * - Unicode minus (−, –, —) -> ASCII -
 * - Unicode multiplication/division & superscripts -> standard operators
 * - Strips optional leading assignment like "F(x) =" or "y ="
 */
export function normalizeMathInput(raw: string): string {
  return raw
    .trim()
    .replace(/^[a-zA-ZäöüÄÖÜ][a-zA-Z0-9_'′]*\s*(?:\([a-zA-Z]\))?\s*=\s*/, "")
    .replace(/[−–—]/g, "-")
    .replace(/,/g, ".")
    .replace(/π/g, "pi")
    .replace(/[·×]/g, "*")
    .replace(/[÷:]/g, "/")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/⁴/g, "^4")
    .replace(/\s+/g, "");
}

/**
 * Normalizes symbolic expressions so equivalent forms like
 * `x^3/3`, `1/3x^3`, `(1/3)x^3`, `1/3*x^3`, `x^3 / 3 + C`, `2*e^(2x)`, `2e^2x` match seamlessly.
 */
export function normalizeSymbolicExpression(raw: string): string {
  let s = normalizeMathInput(raw).toLowerCase();
  // Strip optional trailing "+c" integration constant
  s = s.replace(/\+c$/, "");
  // Remove redundant outer parentheses around fractions like (1/3)x^3 -> 1/3x^3
  s = s.replace(/\((\d+(?:\.\d+)?\/\d+(?:\.\d+)?)\)/g, "$1");
  // Normalize explicit multiplication between number/variable and variable/paren: 2*e^(2x) -> 2e^(2x), 2*x -> 2x
  s = s.replace(/(\d)\*([a-z(])/g, "$1$2");
  s = s.replace(/([a-z])\*([a-z(])/g, "$1$2");
  // Normalize e^(2x) -> e^2x for simple monomial exponents
  s = s.replace(/e\^\((-?\d*[a-z](?:\^\d+)?)\)/g, "e^$1");
  // Normalize ln5 -> ln(5), lnx -> ln(x)
  s = s.replace(/ln([a-z0-9]+)/g, "ln($1)");
  // Canonicalize x^n/k -> 1/kx^n
  const fracVarMatch = s.match(/^(-?)([a-z](?:\^\d+)?)\/(\d+)$/);
  if (fracVarMatch) {
    const [, sign, term, denom] = fracVarMatch;
    s = `${sign}1/${denom}${term}`;
  }
  return s;
}

export function normalizeUnit(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/^gradc$/, "°c")
    .replace(/^celsius$/, "°c");
}

/**
 * Safe recursive-descent arithmetic evaluator (NO eval/Function).
 * Supports +, -, *, /, ^, parentheses, unary +/-, fractions (1/2, 2/4),
 * decimals, pi, and sqrt(...).
 */
export function evaluateNumericExpression(raw: string): number | null {
  const input = normalizeMathInput(raw)
    .toLowerCase()
    .replace(/(\d)(pi)/g, "$1*$2");
  if (!input) return null;

  // Reject if unknown alphabetic tokens appear (anything other than pi, sqrt, ln, e in scientific notation)
  const sanitized = input.replace(/sqrt/g, "").replace(/pi/g, "").replace(/ln/g, "");
  if (/[a-df-z_]/i.test(sanitized)) {
    return null;
  }

  let pos = 0;

  const peek = () => input[pos] ?? "";
  const consume = () => input[pos++] ?? "";

  function parseExpression(): number | null {
    let left = parseTerm();
    if (left === null) return null;
    while (peek() === "+" || peek() === "-") {
      const op = consume();
      const right = parseTerm();
      if (right === null) return null;
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number | null {
    let left = parsePower();
    if (left === null) return null;
    while (peek() === "*" || peek() === "/") {
      const op = consume();
      const right = parsePower();
      if (right === null) return null;
      if (op === "/") {
        if (Math.abs(right) < 1e-12) return null;
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  function parsePower(): number | null {
    const base = parseUnary();
    if (base === null) return null;
    if (peek() === "^") {
      consume();
      const exp = parsePower();
      if (exp === null) return null;
      return Math.pow(base, exp);
    }
    return base;
  }

  function parseUnary(): number | null {
    if (peek() === "+") {
      consume();
      return parseUnary();
    }
    if (peek() === "-") {
      consume();
      const val = parseUnary();
      return val === null ? null : -val;
    }
    return parsePrimary();
  }

  function parsePrimary(): number | null {
    if (input.startsWith("sqrt(", pos)) {
      pos += 5;
      const inner = parseExpression();
      if (inner === null || inner < 0 || consume() !== ")") return null;
      return Math.sqrt(inner);
    }
    if (input.startsWith("ln(", pos)) {
      pos += 3;
      const inner = parseExpression();
      if (inner === null || inner <= 0 || consume() !== ")") return null;
      return Math.log(inner);
    }
    if (input.startsWith("pi", pos)) {
      pos += 2;
      return Math.PI;
    }
    if (peek() === "(") {
      consume();
      const inner = parseExpression();
      if (inner === null || consume() !== ")") return null;
      return inner;
    }

    const start = pos;
    let hasDot = false;
    while (
      pos < input.length &&
      ((input[pos] >= "0" && input[pos] <= "9") || (!hasDot && input[pos] === "."))
    ) {
      if (input[pos] === ".") hasDot = true;
      pos++;
    }
    // Optional scientific notation e.g. 1.6e-19
    if (pos > start && input[pos] === "e") {
      const ePos = pos;
      pos++;
      if (input[pos] === "+" || input[pos] === "-") pos++;
      const expStart = pos;
      while (pos < input.length && input[pos] >= "0" && input[pos] <= "9") {
        pos++;
      }
      if (pos === expStart) pos = ePos;
    }

    if (pos === start) return null;
    const num = Number(input.slice(start, pos));
    return Number.isFinite(num) ? num : null;
  }

  const result = parseExpression();
  if (result === null || pos !== input.length || !Number.isFinite(result)) {
    return null;
  }
  return result;
}

function isWithinTolerance(actual: number, expected: number, spec: AnswerSpec): boolean {
  const absTol = spec.tolerance ?? 0.02;
  const relTol = spec.relativeTolerance ?? 0.01;
  const allowed = Math.max(absTol, Math.abs(expected) * relTol);
  return Math.abs(actual - expected) <= allowed + 1e-9;
}

function matchesUnit(rawUnit: string | undefined, acceptedUnits?: string[]): boolean {
  if (!acceptedUnits || acceptedUnits.length === 0) return true;
  if (!rawUnit || !rawUnit.trim()) return false;
  const norm = normalizeUnit(rawUnit);
  return acceptedUnits.some((u) => normalizeUnit(u) === norm);
}

/**
 * Checks a user's calculation / symbolic input (and optional unit) with
 * generous formatting tolerance and friendly near-miss detection.
 */
export function checkAnswer(
  input: { rawValue: string; rawUnit?: string },
  spec: AnswerSpec
): AnswerCheckResult {
  const rawVal = input.rawValue.trim();
  const unitNeeded = Boolean(
    spec.unitRequired ?? (spec.acceptedUnits && spec.acceptedUnits.length > 0)
  );
  const hasUnitSelected = Boolean(input.rawUnit && input.rawUnit.trim());
  const unitOk = !unitNeeded || matchesUnit(input.rawUnit, spec.acceptedUnits);

  // 1) Check acceptedAnswers (symbolic/alternative forms)
  let symbolicMatch = false;
  if (spec.acceptedAnswers && spec.acceptedAnswers.length > 0 && rawVal) {
    const userSym = normalizeSymbolicExpression(rawVal);
    symbolicMatch = spec.acceptedAnswers.some(
      (alt) => normalizeSymbolicExpression(alt) === userSym
    );
  }

  // 2) Evaluate numeric expression (supports fractions like 1/2, 2/4, 0,5, 0.5, 3^2)
  const parsedNumber = evaluateNumericExpression(rawVal);

  let numericMatch = false;
  if (typeof spec.expectedValue === "number" && parsedNumber !== null) {
    numericMatch = isWithinTolerance(parsedNumber, spec.expectedValue, spec);
  }

  const valueMatches = symbolicMatch || numericMatch;

  // Case A: Value is correct! Check unit
  if (valueMatches) {
    if (unitOk) {
      return {
        isCorrect: true,
        isNearMiss: false,
        status: "correct",
        recommendedEmotion: "happy",
        feedbackTitle: "Perfekt gelöst!",
        feedbackMessage: "Wert und Formatierung stimmen exakt.",
        parsedNumber,
      };
    }
    if (!hasUnitSelected) {
      return {
        isCorrect: false,
        isNearMiss: true,
        status: "unit_missing",
        recommendedEmotion: "thinking",
        feedbackTitle: "Fast geschafft – Einheit fehlt!",
        feedbackMessage:
          "Dein Rechenwert stimmt schon genau! Wähle nur noch die passende Einheit dazu aus.",
        parsedNumber,
      };
    }
    return {
      isCorrect: false,
      isNearMiss: true,
      status: "unit_wrong",
      recommendedEmotion: "thinking",
      feedbackTitle: "Zahlenwert stimmt – Einheit prüfen!",
      feedbackMessage:
        "Dein Zahlenwert ist goldrichtig! Schau dir nur noch einmal die gewählte Einheit genau an.",
      parsedNumber,
    };
  }

  // Case B: Numeric near-miss diagnostics -> Tutor reacts in `thinking` pose with targeted hint!
  if (typeof spec.expectedValue === "number" && parsedNumber !== null && spec.expectedValue !== 0) {
    // B1: Sign error (-expected)
    if (isWithinTolerance(-parsedNumber, spec.expectedValue, spec)) {
      return {
        isCorrect: false,
        isNearMiss: true,
        status: "sign_error",
        recommendedEmotion: "thinking",
        feedbackTitle: "Fast richtig – Vorzeichen prüfen!",
        feedbackMessage:
          "Der Betrag deines Ergebnisses stimmt exakt! Kontrolliere nur noch einmal das Vorzeichen (+ / −).",
        parsedNumber,
      };
    }

    // B2: Factor-of-10 / unit-prefix slip (e.g. cm vs m, V/m vs kV/m)
    const ratio = Math.abs(parsedNumber / spec.expectedValue);
    const powerRatios = [0.001, 0.01, 0.1, 10, 100, 1000];
    if (powerRatios.some((p) => Math.abs(ratio - p) / p <= 0.02)) {
      return {
        isCorrect: false,
        isNearMiss: true,
        status: "factor_10_error",
        recommendedEmotion: "thinking",
        feedbackTitle: "Sehr nah dran – Zehnerpotenz prüfen!",
        feedbackMessage:
          "Die Ziffern stimmen! Wahrscheinlich steckt nur eine Einheiten-Umrechnung (z. B. cm → m oder V/m → kV/m) um eine Zehnerpotenz dahinter.",
        parsedNumber,
      };
    }

    // B3: Close rounding (within 6%)
    if (Math.abs(parsedNumber - spec.expectedValue) <= Math.max(0.15, Math.abs(spec.expectedValue) * 0.06)) {
      return {
        isCorrect: false,
        isNearMiss: true,
        status: "close_rounding",
        recommendedEmotion: "thinking",
        feedbackTitle: "Ganz nah am Ziel!",
        feedbackMessage:
          "Dein Ergebnis liegt sehr nah am richtigen Wert – prüfe noch einmal deinen letzten Rundungs- oder Rechenschritt.",
        parsedNumber,
      };
    }
  }

  // Case C: Symbolic sign near-miss (e.g. forgot minus in -cos(x) or flipped sign)
  if (spec.acceptedAnswers && spec.acceptedAnswers.length > 0 && rawVal) {
    const userSym = normalizeSymbolicExpression(rawVal);
    const flipped = userSym.startsWith("-") ? userSym.slice(1) : `-${userSym}`;
    if (spec.acceptedAnswers.some((alt) => normalizeSymbolicExpression(alt) === flipped)) {
      return {
        isCorrect: false,
        isNearMiss: true,
        status: "sign_error",
        recommendedEmotion: "thinking",
        feedbackTitle: "Fast richtig – Vorzeichen prüfen!",
        feedbackMessage:
          "Dein Term passt fast perfekt – überprüfe nur noch einmal das Vorzeichen!",
        parsedNumber,
      };
    }
  }

  return {
    isCorrect: false,
    isNearMiss: false,
    status: "wrong",
    recommendedEmotion: "strict",
    feedbackTitle: "Noch nicht ganz richtig",
    feedbackMessage:
      "Überprüfe deinen Rechenweg Schritt für Schritt – Affection wird nicht abgezogen. Nutze gern den Hinweis!",
    parsedNumber,
  };
}
