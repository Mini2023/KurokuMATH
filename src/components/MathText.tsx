"use client";

import React, { useMemo } from "react";
import katex from "katex";
import "katex/contrib/mhchem";

function renderLatex(expression: string, displayMode: boolean, boldContext = false): string {
  const trimmed = expression.trim();
  const expr = boldContext && !displayMode ? `\\boldsymbol{${trimmed}}` : trimmed;
  try {
    return katex.renderToString(expr, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: true,
    });
  } catch {
    try {
      return katex.renderToString(trimmed, {
        displayMode,
        throwOnError: false,
        strict: false,
        trust: true,
      });
    } catch {
      return expression;
    }
  }
}

type RichNode =
  | { type: "text"; content: string }
  | { type: "displayMath"; content: string }
  | { type: "inlineMath"; content: string }
  | { type: "code"; content: string }
  | { type: "bold"; children: RichNode[] }
  | { type: "italic"; children: RichNode[] };

function findClosingInlineMath(text: string, startAfterDollar: number): number {
  let j = startAfterDollar;
  while (j < text.length && text[j] !== "\n") {
    if (text[j] === "\\" && j + 1 < text.length) {
      j += 2;
      continue;
    }
    if (text[j] === "$") {
      return j;
    }
    j++;
  }
  return -1;
}

/**
 * Finds the matching closing `**` or `*` while skipping over `$...$`, `$$...$$`,
 * and `` `...` `` spans so markdown wrapping KaTeX (e.g. `**$+ C$**`,
 * `**Stammfunktion $F$**`, `**$f(x) = e^x$**`) parses cleanly without raw asterisks.
 */
function findClosingMarkdown(text: string, start: number, delimiter: "**" | "*"): number {
  let i = start;
  while (i < text.length) {
    if (text[i] === "\n") return -1;

    if (text.startsWith("$$", i)) {
      const end = text.indexOf("$$", i + 2);
      if (end !== -1) {
        i = end + 2;
        continue;
      }
    }

    if (text[i] === "$" && !text.startsWith("$$", i)) {
      const end = findClosingInlineMath(text, i + 1);
      if (end !== -1) {
        i = end + 1;
        continue;
      }
    }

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

export function parseRichMath(text: string, depth = 0): RichNode[] {
  const nodes: RichNode[] = [];
  let buffer = "";
  let i = 0;

  const flushText = () => {
    if (buffer) {
      nodes.push({ type: "text", content: buffer });
      buffer = "";
    }
  };

  while (i < text.length) {
    // 1. Display math $$...$$
    if (text.startsWith("$$", i)) {
      const end = text.indexOf("$$", i + 2);
      if (end !== -1 && end > i + 2) {
        flushText();
        nodes.push({ type: "displayMath", content: text.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }

    // 2. Inline math $...$
    if (text[i] === "$" && !text.startsWith("$$", i)) {
      const end = findClosingInlineMath(text, i + 1);
      if (end !== -1 && end > i + 1) {
        flushText();
        nodes.push({ type: "inlineMath", content: text.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    // 3. Inline code `...`
    if (text[i] === "`") {
      const end = text.indexOf("`", i + 1);
      if (end !== -1 && end > i + 1) {
        flushText();
        nodes.push({ type: "code", content: text.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    // 4. Bold **...** (supports nested $...$, `...`, *...*, and plain text like **+C**)
    if (depth < 4 && text.startsWith("**", i)) {
      const end = findClosingMarkdown(text, i + 2, "**");
      if (end !== -1 && end > i + 2) {
        flushText();
        const inner = text.slice(i + 2, end);
        nodes.push({ type: "bold", children: parseRichMath(inner, depth + 1) });
        i = end + 2;
        continue;
      }
    }

    // 5. Italic *...* (must not start with space or be **)
    if (
      depth < 4 &&
      text[i] === "*" &&
      !text.startsWith("**", i) &&
      i + 1 < text.length &&
      text[i + 1] !== " "
    ) {
      const end = findClosingMarkdown(text, i + 1, "*");
      if (end !== -1 && end > i + 1) {
        flushText();
        const inner = text.slice(i + 1, end);
        nodes.push({ type: "italic", children: parseRichMath(inner, depth + 1) });
        i = end + 1;
        continue;
      }
    }

    buffer += text[i];
    i++;
  }

  flushText();
  return nodes;
}

function renderRichNodes(
  nodes: RichNode[],
  keyPrefix: string,
  boldContext = false
): React.ReactNode[] {
  return nodes.map((node, index) => {
    const key = `${keyPrefix}-${index}`;
    switch (node.type) {
      case "text":
        return <React.Fragment key={key}>{node.content}</React.Fragment>;

      case "displayMath": {
        const html = renderLatex(node.content, true, false);
        return (
          <span
            key={key}
            className="my-2 block overflow-x-auto py-1 text-center"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }

      case "inlineMath": {
        const html = renderLatex(node.content, false, boldContext);
        return (
          <span
            key={key}
            className="inline-block align-baseline"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }

      case "code":
        return (
          <code
            key={key}
            className="rounded border border-[#E6E2DA] bg-[#F5F3EE] px-1.5 py-0.5 font-mono text-[0.88em] font-medium text-[#1F1E1D]"
          >
            {node.content}
          </code>
        );

      case "bold":
        return (
          <strong key={key} className="font-semibold text-[#1F1E1D]">
            {renderRichNodes(node.children, `${key}-b`, true)}
          </strong>
        );

      case "italic":
        return (
          <em key={key} className="font-normal text-[#6B6860] italic">
            {renderRichNodes(node.children, `${key}-i`, boldContext)}
          </em>
        );
    }
  });
}

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders prose mixed with inline `$...$`, display `$$...$$` KaTeX formulas,
 * and `**bold**` / `*italic*` / `` `code` `` highlights (including bold wrapping
 * KaTeX like `**$+ C$**` or plain `**+C**`) with zero raw asterisks or crashes.
 */
export function MathText({ text, className }: MathTextProps) {
  const rendered = useMemo(() => {
    const ast = parseRichMath(text);
    return renderRichNodes(ast, "mt");
  }, [text]);

  return <span className={className}>{rendered}</span>;
}

interface FormulaBlockProps {
  latex: string;
  label?: string;
  accentHex?: string;
  className?: string;
}

export function FormulaBlock({
  latex,
  label,
  accentHex = "#C96442",
  className = "",
}: FormulaBlockProps) {
  const html = useMemo(() => renderLatex(latex, true), [latex]);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#E6E2DA] bg-[#FDFCFB] px-5 py-4 shadow-[0_1px_2px_rgba(31,30,29,0.03)] ${className}`}
    >
      <div
        className="absolute inset-y-0 left-0 w-[3px]"
        style={{ backgroundColor: accentHex }}
      />
      {label && (
        <div className="mb-1.5 text-[11px] font-medium tracking-wider text-[#8C877E] uppercase">
          <MathText text={label} />
        </div>
      )}
      <div
        className="overflow-x-auto py-1 text-center text-[#1F1E1D]"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
