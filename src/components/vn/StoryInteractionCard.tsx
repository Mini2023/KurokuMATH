"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  CornerDownLeft,
  HelpCircle,
  Lightbulb,
  Search,
  Sparkles,
} from "lucide-react";
import type { AnswerCheckResult } from "@/lib/answerChecker";
import type {
  StoryBugHuntInteraction,
  StoryInteraction,
  StoryMathInputInteraction,
  StoryQuizInteraction,
} from "@/types/story";
import { FormulaBlock, MathText } from "../MathText";

interface StoryInteractionCardProps {
  interaction: StoryInteraction;
  accentHex: string;
  isSolved: boolean;
  onQuizAttempt: (optionId: string, wrongCountSoFar: number) => boolean;
  onMathInputAttempt: (
    rawValue: string,
    rawUnit: string | undefined,
    wrongCountSoFar: number
  ) => { isCorrect: boolean; check?: AnswerCheckResult };
  onMathRevealSolution: () => void;
  onBugHuntAttempt: (lineNumber: number, wrongCountSoFar: number) => boolean;
}

export function StoryInteractionCard({
  interaction,
  accentHex,
  isSolved,
  onQuizAttempt,
  onMathInputAttempt,
  onMathRevealSolution,
  onBugHuntAttempt,
}: StoryInteractionCardProps) {
  switch (interaction.kind) {
    case "quiz":
      return (
        <StoryQuizCard
          interaction={interaction}
          isSolved={isSolved}
          onAttempt={onQuizAttempt}
        />
      );
    case "math_input":
      return (
        <StoryMathInputCard
          interaction={interaction}
          isSolved={isSolved}
          onAttempt={onMathInputAttempt}
          onRevealSolution={onMathRevealSolution}
        />
      );
    case "bug_hunt":
      return (
        <StoryBugHuntCard
          interaction={interaction}
          accentHex={accentHex}
          isSolved={isSolved}
          onAttempt={onBugHuntAttempt}
        />
      );
  }
}

/* -------------------------------------------------------------------------- */
/* 1. Inline Quick-Check (Quiz)                                               */
/* -------------------------------------------------------------------------- */

function StoryQuizCard({
  interaction,
  isSolved,
  onAttempt,
}: {
  interaction: StoryQuizInteraction;
  isSolved: boolean;
  onAttempt: (optionId: string, wrongCountSoFar: number) => boolean;
}) {
  const [wrongTriedIds, setWrongTriedIds] = useState<string[]>([]);
  const [shakeId, setShakeId] = useState<string | null>(null);

  const handlePick = (optionId: string) => {
    if (isSolved || wrongTriedIds.includes(optionId)) return;
    const ok = onAttempt(optionId, wrongTriedIds.length);
    if (!ok) {
      setWrongTriedIds((prev) => [...prev, optionId]);
      setShakeId(optionId);
      setTimeout(() => setShakeId(null), 300);
    }
  };

  return (
    <div
      className={`animate-board-in rounded-xl border p-4 transition-all duration-300 ${
        isSolved
          ? "animate-board-highlight border-[#6F9E84] bg-[#F2F8F4]"
          : "border-[#DFC7B8] bg-[#FDFCFB] shadow-[0_1px_3px_rgba(31,30,29,0.04)]"
      }`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#B55535] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#C96442]" />
          <span>{interaction.badge ?? "Tafel-Check"}</span>
        </span>
        {isSolved && (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-2 py-0.5 text-[11px] font-medium text-[#3F6351]">
            <CheckCircle2 className="h-3 w-3" /> Gelöst
          </span>
        )}
      </div>

      <p className="text-sm leading-relaxed font-medium text-[#1F1E1D]">
        <MathText text={interaction.prompt} />
      </p>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {interaction.options.map((opt) => {
          const isCorrectOption = opt.id === interaction.correctOptionId;
          const isWrongTried = wrongTriedIds.includes(opt.id);

          let styleClass =
            "border-[#E6E2DA] bg-white text-[#1F1E1D] hover:border-[#C96442]/60 hover:bg-[#FAF9F6]";
          if (isSolved && isCorrectOption) {
            styleClass = "border-[#4F7A65] bg-[#EDF3F0] text-[#1F1E1D]";
          } else if (isSolved) {
            styleClass = "border-[#ECE8E0] bg-[#FAF9F6] text-[#8C877E] opacity-65";
          } else if (isWrongTried) {
            styleClass = "border-[#E3B4A4] bg-[#FDF3EF] text-[#9A4B32]";
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={isSolved || isWrongTried}
              onClick={() => handlePick(opt.id)}
              className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all sm:text-sm ${styleClass} ${
                shakeId === opt.id ? "animate-soft-shake" : ""
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                  isSolved && isCorrectOption
                    ? "bg-[#4F7A65] text-white"
                    : isWrongTried
                      ? "bg-[#C96442]/15 text-[#B55535]"
                      : "border border-[#E6E2DA] bg-[#FAF9F6] text-[#6B6860]"
                }`}
              >
                {opt.label}
              </span>
              <span className="min-w-0 flex-1">
                <MathText text={opt.text} />
              </span>
              {isSolved && isCorrectOption && (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4F7A65]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Fault-Tolerant Inline Mini-Eingabe (answerChecker.ts)                   */
/* -------------------------------------------------------------------------- */

function StoryMathInputCard({
  interaction,
  isSolved,
  onAttempt,
  onRevealSolution,
}: {
  interaction: StoryMathInputInteraction;
  isSolved: boolean;
  onAttempt: (
    rawValue: string,
    rawUnit: string | undefined,
    wrongCountSoFar: number
  ) => { isCorrect: boolean; check?: AnswerCheckResult };
  onRevealSolution: () => void;
}) {
  const [rawValue, setRawValue] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("");
  const [wrongCount, setWrongCount] = useState(0);
  const [lastCheck, setLastCheck] = useState<AnswerCheckResult | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [shaking, setShaking] = useState(false);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (isSolved || !rawValue.trim()) return;

    const { isCorrect, check } = onAttempt(rawValue, selectedUnit || undefined, wrongCount);
    setLastCheck(check ?? null);
    if (!isCorrect) {
      setWrongCount((prev) => prev + 1);
      setShaking(true);
      setTimeout(() => setShaking(false), 300);
    }
  };

  return (
    <div
      className={`animate-board-in rounded-xl border p-4 transition-all duration-300 ${
        isSolved
          ? "animate-board-highlight border-[#6F9E84] bg-[#F2F8F4]"
          : "border-[#DFC7B8] bg-[#FDFCFB] shadow-[0_1px_3px_rgba(31,30,29,0.04)]"
      } ${shaking ? "animate-soft-shake" : ""}`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#B55535] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#C96442]" />
          <span>{interaction.badge ?? "Kurz selbst rechnen"}</span>
        </span>
        {isSolved && (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-2 py-0.5 text-[11px] font-medium text-[#3F6351]">
            <CheckCircle2 className="h-3 w-3" /> Bestätigt
          </span>
        )}
      </div>

      <p className="text-sm leading-relaxed font-medium text-[#1F1E1D]">
        <MathText text={interaction.prompt} />
      </p>

      {!isSolved ? (
        <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={rawValue}
              onChange={(e) => setRawValue(e.target.value)}
              placeholder={interaction.placeholder ?? "Ergebnis eingeben…"}
              autoComplete="off"
              className="flex-1 rounded-xl border border-[#D5CFC4] bg-white px-3.5 py-2.5 font-mono text-sm text-[#1F1E1D] placeholder:font-sans placeholder:text-[#A09B92] focus:border-[#C96442] focus:ring-2 focus:ring-[#C96442]/20 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!rawValue.trim()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#C96442] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#B55535] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
            >
              <span>Prüfen</span>
              <CornerDownLeft className="h-3.5 w-3.5" />
            </button>
          </div>

          {interaction.unitOptions && interaction.unitOptions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-medium text-[#8C877E]">Einheit:</span>
              {interaction.unitOptions.map((unit) => (
                <button
                  key={unit}
                  type="button"
                  onClick={() => setSelectedUnit(unit)}
                  className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                    selectedUnit === unit
                      ? "border-[#C96442] bg-[#F7ECE7] text-[#1F1E1D]"
                      : "border-[#E6E2DA] bg-white text-[#6B6860] hover:border-[#D5CFC4]"
                  }`}
                >
                  {unit}
                </button>
              ))}
            </div>
          )}

          {lastCheck && !lastCheck.isCorrect && (
            <div
              className={`rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                lastCheck.isNearMiss
                  ? "border-[#E7D5B3] bg-[#FAF3E6] text-[#7A5317]"
                  : "border-[#E6C7BA] bg-[#FDF3EF] text-[#8E4229]"
              }`}
            >
              <span className="font-semibold">{lastCheck.feedbackTitle}: </span>
              {lastCheck.feedbackMessage}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            {interaction.hint && (
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#8C877E] transition-colors hover:text-[#1F1E1D]"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>{showHint ? "Tipp ausblenden" : "Kleiner Tipp"}</span>
              </button>
            )}

            {wrongCount >= 2 && (
              <button
                type="button"
                onClick={onRevealSolution}
                className="text-xs font-medium text-[#8C877E] underline decoration-[#D5CFC4] underline-offset-4 transition-colors hover:text-[#1F1E1D]"
              >
                Lösung an der Tafel zeigen
              </button>
            )}
          </div>

          {showHint && interaction.hint && (
            <div className="rounded-lg border border-[#E7D5B3] bg-[#FAF3E6] px-3 py-2 text-xs leading-relaxed text-[#7A5317]">
              <Lightbulb className="mr-1.5 inline h-3.5 w-3.5 align-text-bottom text-[#B87B28]" />
              <MathText text={interaction.hint} />
            </div>
          )}
        </form>
      ) : (
        <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#C8DACF] bg-white px-3.5 py-2 text-sm font-medium text-[#1F1E1D]">
          <CheckCircle2 className="h-4 w-4 text-[#4F7A65]" />
          <MathText text={interaction.displayAnswer} />
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Tafel-Klick (Inline Bug-Hunt on the Whiteboard)                         */
/* -------------------------------------------------------------------------- */

function StoryBugHuntCard({
  interaction,
  accentHex,
  isSolved,
  onAttempt,
}: {
  interaction: StoryBugHuntInteraction;
  accentHex: string;
  isSolved: boolean;
  onAttempt: (lineNumber: number, wrongCountSoFar: number) => boolean;
}) {
  const [checkedCleanLines, setCheckedCleanLines] = useState<number[]>([]);
  const [shakeLine, setShakeLine] = useState<number | null>(null);

  const handleClick = (lineNumber: number) => {
    if (isSolved || checkedCleanLines.includes(lineNumber)) return;
    const ok = onAttempt(lineNumber, checkedCleanLines.length);
    if (!ok) {
      setCheckedCleanLines((prev) => [...prev, lineNumber]);
      setShakeLine(lineNumber);
      setTimeout(() => setShakeLine(null), 300);
    }
  };

  return (
    <div
      className={`animate-board-in rounded-xl border p-4 transition-all duration-300 ${
        isSolved
          ? "animate-board-highlight border-[#6F9E84] bg-[#F2F8F4]"
          : "border-[#DFC7B8] bg-[#FDFCFB] shadow-[0_1px_3px_rgba(31,30,29,0.04)]"
      }`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#B55535] uppercase">
          <Search className="h-3.5 w-3.5 text-[#C96442]" />
          <span>{interaction.badge ?? "Tafel-Klick · Fehler aufspüren"}</span>
        </span>
        {isSolved && (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-2 py-0.5 text-[11px] font-medium text-[#3F6351]">
            <CheckCircle2 className="h-3 w-3" /> Entdeckt
          </span>
        )}
      </div>

      <p className="text-sm leading-relaxed font-medium text-[#1F1E1D]">
        <MathText text={interaction.prompt} />
      </p>

      <div className="mt-3 space-y-2">
        {interaction.lines.map((line) => {
          const isTarget = line.lineNumber === interaction.targetLineNumber;
          const wasCheckedClean = checkedCleanLines.includes(line.lineNumber);

          let rowStyle =
            "border-[#E6E2DA] bg-white hover:border-[#C96442]/65 hover:bg-[#FAF9F6] cursor-pointer";
          if (isSolved && isTarget) {
            rowStyle = "border-[#C96442] bg-[#FDF3EF] cursor-default";
          } else if (isSolved) {
            rowStyle = "border-[#ECE8E0] bg-white/75 opacity-75 cursor-default";
          } else if (wasCheckedClean) {
            rowStyle = "border-[#C8DACF] bg-[#EDF3F0]/55 cursor-default";
          }

          return (
            <button
              key={line.id}
              type="button"
              disabled={isSolved || wasCheckedClean}
              onClick={() => handleClick(line.lineNumber)}
              className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${rowStyle} ${
                shakeLine === line.lineNumber ? "animate-soft-shake" : ""
              }`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                  isSolved && isTarget
                    ? "bg-[#C96442] text-white"
                    : wasCheckedClean
                      ? "bg-[#4F7A65] text-white"
                      : "border border-[#E6E2DA] bg-[#FAF9F6] text-[#6B6860]"
                }`}
              >
                {line.lineNumber}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className="text-[11px] font-semibold tracking-wide text-[#8C877E] uppercase">
                    {line.label}
                  </span>
                  {wasCheckedClean && !isSolved && (
                    <span className="text-[11px] font-medium text-[#3F6351]">Zeile stimmt ✓</span>
                  )}
                  {isSolved && isTarget && (
                    <span className="rounded-full bg-[#C96442] px-2 py-0.5 text-[10px] font-semibold text-white">
                      Fehlerstelle
                    </span>
                  )}
                </div>
                <div className="mt-0.5 text-xs leading-relaxed text-[#1F1E1D] sm:text-sm">
                  <MathText text={line.content} />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {isSolved && interaction.correctionLatex && (
        <div className="mt-3">
          <FormulaBlock
            latex={interaction.correctionLatex}
            label={interaction.correctionLabel ?? "Korrigierte Zeile"}
            accentHex={accentHex}
          />
        </div>
      )}
    </div>
  );
}
