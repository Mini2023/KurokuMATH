"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Bug, CheckCircle2, HelpCircle, SearchCheck } from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { TRACKS } from "@/data/tracks";
import { TUTORS, getTutorDialogsForTopic } from "@/data/tutors";
import { getBondStatus } from "@/lib/bond";
import type { TopicData, TutorEmotion } from "@/types/learning";
import { FormulaBlock, MathText } from "../MathText";
import { ModuleResultCard, type ModuleCompletionSummary } from "./ModuleResultCard";
import { ModuleTopBar } from "./ModuleTopBar";
import { TutorStageSidebar, type HeartBurstEvent } from "./TutorStageSidebar";

interface BugHuntModeProps {
  topic: TopicData;
}

export function BugHuntMode({ topic }: BugHuntModeProps) {
  const { state, hydrated, recordCorrectAnswer, completeModule } = useProgress();
  const track = TRACKS[topic.trackId];
  const activeTutorId = hydrated ? state.activeTutorId : "sora";
  const tutor = TUTORS[activeTutorId];
  const items = topic.bugHuntItems;

  const affection = hydrated ? (state.tutorAffection[activeTutorId] ?? 0) : 0;
  const bond = getBondStatus(affection);
  const dialogs = getTutorDialogsForTopic(activeTutorId, topic.bond_level_dialogs)[bond.tier];

  const [index, setIndex] = useState(0);
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [clearedLines, setClearedLines] = useState<number[]>([]);
  const [found, setFound] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [mistakeItemIds, setMistakeItemIds] = useState<Record<string, boolean>>({});
  const [sessionAffection, setSessionAffection] = useState(0);
  const [emotion, setEmotion] = useState<TutorEmotion>("neutral");
  const [speech, setSpeech] = useState<string>(
    `Bug-Hunt an der Tafel! In dieser Herleitung hat sich genau **ein** versteckter Fehler eingeschlichen. Spür die fehlerhafte Zeile auf!`
  );
  const [speechKey, setSpeechKey] = useState(1);
  const [heartBurst, setHeartBurst] = useState<HeartBurstEvent | null>(null);
  const [affectionGlowing, setAffectionGlowing] = useState(false);
  const [completionSummary, setCompletionSummary] = useState<ModuleCompletionSummary | null>(null);

  const glowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const burstTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dialogCounterRef = useRef(0);

  const currentItem = items[index];

  useEffect(() => {
    return () => {
      if (glowTimerRef.current) clearTimeout(glowTimerRef.current);
      if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
    };
  }, []);

  const say = useCallback((text: string, nextEmotion: TutorEmotion) => {
    setEmotion(nextEmotion);
    setSpeech(text);
    setSpeechKey((k) => k + 1);
  }, []);

  const pickLine = useCallback((lines: string[]): string => {
    const idx = dialogCounterRef.current % lines.length;
    dialogCounterRef.current += 1;
    return lines[idx];
  }, []);

  const triggerHeartBurst = useCallback((amount: number) => {
    setHeartBurst({ id: Date.now(), amount });
    setAffectionGlowing(true);
    if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
    if (glowTimerRef.current) clearTimeout(glowTimerRef.current);
    burstTimerRef.current = setTimeout(() => setHeartBurst(null), 1600);
    glowTimerRef.current = setTimeout(() => setAffectionGlowing(false), 1800);
  }, []);

  const handleCheckLine = () => {
    if (selectedLine === null || found) return;

    if (selectedLine === currentItem.buggyLineNumber) {
      setFound(true);
      const delta = recordCorrectAnswer(topic.trackId, 20);
      setSessionAffection((prev) => prev + delta.appliedAffection);
      triggerHeartBurst(delta.appliedAffection);
      say(pickLine(dialogs.correct), "happy");
    } else {
      if (!clearedLines.includes(selectedLine)) {
        setClearedLines((prev) => [...prev, selectedLine]);
      }
      setMistakeItemIds((prev) => ({ ...prev, [currentItem.id]: true }));
      setSelectedLine(null);
      say(
        `Zeile ${selectedLine} stimmt fachlich tatsächlich! ${pickLine(dialogs.strict)}`,
        "strict"
      );
    }
  };

  const handleHint = () => {
    setShowHint(true);
    say(pickLine(dialogs.thinking), "thinking");
  };

  const handleNext = () => {
    if (index < items.length - 1) {
      setIndex((prev) => prev + 1);
      setSelectedLine(null);
      setClearedLines([]);
      setFound(false);
      setShowHint(false);
      say(
        `Fall ${index + 2} von ${items.length} liegt auf der Tafel – kontrolliere jede Umformung ganz genau!`,
        "neutral"
      );
      return;
    }

    const mistakeCount = Object.keys(mistakeItemIds).length;
    const accuracy = Math.round(((items.length - mistakeCount) / items.length) * 100);
    const perfectRun = mistakeCount === 0;

    const result = completeModule({
      trackId: topic.trackId,
      topicId: topic.id,
      moduleType: "bughunt",
      score: accuracy,
      perfectRun,
      xpReward: topic.modulesMeta.bughunt.xpReward,
    });

    setCompletionSummary({
      earnedXp: result.earnedXp,
      liveAffection: sessionAffection,
      bonusAffection: result.totalBonusAffection,
      perfectRun,
      headlineMetricLabel: "Treffsicherheit",
      headlineMetricValue: `${accuracy}%`,
      secondaryMetricLabel: "Direkt enttarnt",
      secondaryMetricValue: `${items.length - mistakeCount}/${items.length}`,
      rewardDelta: result,
    });
  };

  const handleReplay = () => {
    setIndex(0);
    setSelectedLine(null);
    setClearedLines([]);
    setFound(false);
    setShowHint(false);
    setMistakeItemIds({});
    setSessionAffection(0);
    setEmotion("neutral");
    setSpeech(
      `Neue Runde Bug-Hunt! Klicke genau die eine Zeile an, in der sich der Fehler versteckt.`
    );
    setSpeechKey((k) => k + 1);
    setCompletionSummary(null);
  };

  if (completionSummary) {
    return (
      <ModuleResultCard
        topic={topic}
        moduleType="bughunt"
        summary={completionSummary}
        onReplay={handleReplay}
      />
    );
  }

  const progressPct = Math.round(((index + (found ? 1 : 0.3)) / items.length) * 100);

  return (
    <div className="space-y-5">
      <ModuleTopBar
        trackId={topic.trackId}
        levelId={topic.levelId}
        topicId={topic.id}
        moduleType="bughunt"
        topicTitle={topic.title}
        progressLabel={`Fall ${index + 1} / ${items.length}`}
        progressPercent={progressPct}
        sessionAffection={sessionAffection}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="space-y-5 rounded-2xl border border-[#E6E2DA] bg-white p-6 shadow-[0_1px_2px_rgba(31,30,29,0.04)] sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7D5B3] bg-[#FAF3E6] px-3 py-1 text-[11px] font-medium text-[#8F5E1B]">
                <Bug className="h-3.5 w-3.5" />
                Finde den Fehler
              </span>
              <span className="rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-[#8C877E]">
                {currentItem.difficulty}
              </span>
            </div>

            {!found && (
              <button
                type="button"
                onClick={handleHint}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
              >
                <HelpCircle className="h-3.5 w-3.5 text-[#B87B28]" />
                <span>Hinweis</span>
              </button>
            )}
          </div>

          <div>
            <h2 className="font-serif text-xl font-semibold text-[#1F1E1D] sm:text-2xl">
              {currentItem.title}
            </h2>
            <p className="mt-1 text-sm text-[#6B6860]">
              <MathText text={currentItem.problemStatement} />
            </p>
          </div>

          {showHint && !found && (
            <div className="animate-speech-pop rounded-xl border border-[#E7D5B3] bg-[#FAF3E6] px-4 py-3 text-xs leading-relaxed text-[#7A5317] sm:text-sm">
              <span className="font-semibold">Hinweis von {tutor.name}: </span>
              <MathText text={currentItem.hint} />
            </div>
          )}

          {/* Warm Ivory Whiteboard Derivation Sheet */}
          <div className="whiteboard-surface rounded-xl border border-[#E6E2DA] p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between border-b border-[#E6E2DA] pb-2">
              <span className="text-[11px] font-medium tracking-wider text-[#8C877E] uppercase">
                Tafel-Rechnung (klicke die fehlerhafte Zeile an)
              </span>
              <span className="font-mono text-[11px] text-[#8C877E]">
                {currentItem.lines.length} Zeilen
              </span>
            </div>

            <div className="space-y-2.5">
              {currentItem.lines.map((line) => {
                const isSelected = selectedLine === line.lineNumber;
                const isClearedValid = clearedLines.includes(line.lineNumber);
                const isRevealedBug = found && line.lineNumber === currentItem.buggyLineNumber;

                let rowClass =
                  "border-[#E6E2DA] bg-white hover:border-[#C96442]/50 hover:bg-[#FAF9F6]";
                if (isRevealedBug) {
                  rowClass = "border-[#C26D6A] bg-[#F6EAE9]";
                } else if (isClearedValid) {
                  rowClass = "border-[#C8DACF] bg-[#EDF3F0]/60 opacity-80";
                } else if (isSelected) {
                  rowClass = "border-[#C96442] bg-[#F7ECE7]/75";
                }

                return (
                  <button
                    key={line.lineNumber}
                    type="button"
                    disabled={found || isClearedValid}
                    onClick={() => setSelectedLine(line.lineNumber)}
                    className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${rowClass}`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                        isRevealedBug
                          ? "bg-[#C26D6A] text-white"
                          : isClearedValid
                            ? "bg-[#4F7A65] text-white"
                            : isSelected
                              ? "bg-[#C96442] text-white"
                              : "bg-[#F5F3EE] text-[#6B6860]"
                      }`}
                    >
                      {isRevealedBug ? (
                        <Bug className="h-3.5 w-3.5" />
                      ) : isClearedValid ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        line.lineNumber
                      )}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="text-[11px] font-medium tracking-wide text-[#8C877E] uppercase">
                          {line.label}
                        </span>
                        {isClearedValid && (
                          <span className="rounded-full bg-[#EDF3F0] px-2 py-0.5 text-[10px] font-medium text-[#3F6351]">
                            ✓ Zeile korrekt
                          </span>
                        )}
                        {isRevealedBug && (
                          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#9E4F4C]">
                            Fehler enttarnt
                          </span>
                        )}
                      </div>
                      <div
                        className={`mt-1 text-sm leading-relaxed text-[#1F1E1D] sm:text-base ${
                          isRevealedBug ? "line-through decoration-[#C26D6A] decoration-2" : ""
                        }`}
                      >
                        <MathText text={line.content} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {found && (
            <div className="animate-speech-pop space-y-3 rounded-xl border border-[#C8DACF] bg-[#EDF3F0] p-4 sm:p-5">
              <div className="text-xs font-semibold text-[#3F6351] uppercase">
                Fehler in Zeile {currentItem.buggyLineNumber} gefunden (+5 ♥)
              </div>

              <FormulaBlock
                latex={currentItem.correctionFormula}
                label="Korrekte Zeile"
                accentHex={track.accentHex}
              />

              <p className="text-sm leading-relaxed text-[#1F1E1D]">
                <MathText text={currentItem.explanation} />
              </p>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 border-t border-[#F0ECE4] pt-4">
            <span className="text-xs text-[#8C877E]">
              {found
                ? "Herleitung erfolgreich korrigiert"
                : selectedLine !== null
                  ? `Zeile ${selectedLine} ausgewählt`
                  : "Klicke die verdächtige Zeile an."}
            </span>

            {!found ? (
              <button
                type="button"
                disabled={selectedLine === null}
                onClick={handleCheckLine}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B55535] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <SearchCheck className="h-4 w-4" />
                <span>
                  {selectedLine !== null
                    ? `Zeile ${selectedLine} als Fehler melden`
                    : "Fehler melden"}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B55535]"
              >
                <span>
                  {index === items.length - 1 ? "Bug-Hunt auswerten" : "Nächste Herleitung"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>

        <div className="lg:col-span-5">
          <TutorStageSidebar
            trackId={topic.trackId}
            emotion={emotion}
            speech={speech}
            speechKey={speechKey}
            heartBurst={heartBurst}
            affectionGlowing={affectionGlowing}
          />
        </div>
      </div>
    </div>
  );
}
