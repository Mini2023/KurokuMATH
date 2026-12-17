"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Eye,
  HelpCircle,
  Lightbulb,
} from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { TRACKS } from "@/data/tracks";
import { TUTORS, getTutorDialogsForTopic } from "@/data/tutors";
import { checkAnswer, type AnswerCheckResult } from "@/lib/answerChecker";
import { getBondStatus } from "@/lib/bond";
import type { TopicData, TutorEmotion } from "@/types/learning";
import { MathText } from "../MathText";
import { ModuleResultCard, type ModuleCompletionSummary } from "./ModuleResultCard";
import { ModuleTopBar } from "./ModuleTopBar";
import { TutorStageSidebar, type HeartBurstEvent } from "./TutorStageSidebar";

interface CalcModeProps {
  topic: TopicData;
}

export function CalcMode({ topic }: CalcModeProps) {
  const { state, hydrated, recordCorrectAnswer, completeModule } = useProgress();
  const track = TRACKS[topic.trackId];
  const activeTutorId = hydrated ? state.activeTutorId : "sora";
  const tutor = TUTORS[activeTutorId];
  const tasks = topic.calcTasks;

  const affection = hydrated ? (state.tutorAffection[activeTutorId] ?? 0) : 0;
  const bond = getBondStatus(affection);
  const dialogs = getTutorDialogsForTopic(activeTutorId, topic.bond_level_dialogs)[bond.tier];

  const [index, setIndex] = useState(0);
  const [rawValue, setRawValue] = useState("");
  const [selectedUnit, setSelectedUnit] = useState<string>("");
  const [lastCheck, setLastCheck] = useState<AnswerCheckResult | null>(null);
  const [wrongCountOnCurrent, setWrongCountOnCurrent] = useState(0);
  const [solved, setSolved] = useState(false);
  const [revealedSolution, setRevealedSolution] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [mistakeTaskIds, setMistakeTaskIds] = useState<Record<string, boolean>>({});
  const [sessionAffection, setSessionAffection] = useState(0);
  const [emotion, setEmotion] = useState<TutorEmotion>("neutral");
  const [speech, setSpeech] = useState<string>(
    `Rechen-Profi-Modus! Du kannst Kommas (z. B. $0,5$), Brüche ($1/2$) oder Terme frei eingeben – ich prüfe fehlertolerant.`
  );
  const [speechKey, setSpeechKey] = useState(1);
  const [heartBurst, setHeartBurst] = useState<HeartBurstEvent | null>(null);
  const [affectionGlowing, setAffectionGlowing] = useState(false);
  const [completionSummary, setCompletionSummary] = useState<ModuleCompletionSummary | null>(null);

  const glowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const burstTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dialogCounterRef = useRef(0);

  const currentTask = tasks[index];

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (solved || !rawValue.trim()) return;

    const result = checkAnswer(
      { rawValue, rawUnit: selectedUnit || undefined },
      {
        expectedValue: currentTask.expectedValue,
        tolerance: currentTask.tolerance,
        relativeTolerance: currentTask.relativeTolerance,
        acceptedAnswers: currentTask.acceptedAnswers,
        acceptedUnits: currentTask.acceptedUnits,
        unitRequired: currentTask.unitRequired,
      }
    );

    setLastCheck(result);

    if (result.isCorrect) {
      setSolved(true);
      const delta = recordCorrectAnswer(topic.trackId, 20);
      setSessionAffection((prev) => prev + delta.appliedAffection);
      triggerHeartBurst(delta.appliedAffection);
      say(pickLine(dialogs.correct), "happy");
      return;
    }

    if (result.isNearMiss) {
      say(result.feedbackMessage, "thinking");
      return;
    }

    setWrongCountOnCurrent((c) => c + 1);
    setMistakeTaskIds((prev) => ({ ...prev, [currentTask.id]: true }));
    say(pickLine(dialogs.strict), "strict");
  };

  const handleHint = () => {
    setShowHint(true);
    say(pickLine(dialogs.thinking), "thinking");
  };

  const handleRevealSolution = () => {
    setRevealedSolution(true);
    setSolved(true);
    setMistakeTaskIds((prev) => ({ ...prev, [currentTask.id]: true }));
    say(
      `Kein Problem! Schau dir den Lösungsweg in Ruhe an – beim nächsten Mal sitzt die Methode.`,
      "thinking"
    );
  };

  const handleNext = () => {
    if (index < tasks.length - 1) {
      setIndex((prev) => prev + 1);
      setRawValue("");
      setSelectedUnit("");
      setLastCheck(null);
      setWrongCountOnCurrent(0);
      setSolved(false);
      setRevealedSolution(false);
      setShowHint(false);
      say(
        `Aufgabe ${index + 2} von ${tasks.length} steht bereit – achte auf Vorzeichen und Einheit!`,
        "neutral"
      );
      return;
    }

    const mistakeCount = Object.keys(mistakeTaskIds).length;
    const accuracy = Math.round(((tasks.length - mistakeCount) / tasks.length) * 100);
    const perfectRun = mistakeCount === 0;

    const result = completeModule({
      trackId: topic.trackId,
      topicId: topic.id,
      moduleType: "calc",
      score: accuracy,
      perfectRun,
      xpReward: topic.modulesMeta.calc.xpReward,
    });

    setCompletionSummary({
      earnedXp: result.earnedXp,
      liveAffection: sessionAffection,
      bonusAffection: result.totalBonusAffection,
      perfectRun,
      headlineMetricLabel: "Rechen-Quote",
      headlineMetricValue: `${accuracy}%`,
      secondaryMetricLabel: "Sauber gelöst",
      secondaryMetricValue: `${tasks.length - mistakeCount}/${tasks.length}`,
      rewardDelta: result,
    });
  };

  const handleReplay = () => {
    setIndex(0);
    setRawValue("");
    setSelectedUnit("");
    setLastCheck(null);
    setWrongCountOnCurrent(0);
    setSolved(false);
    setRevealedSolution(false);
    setShowHint(false);
    setMistakeTaskIds({});
    setSessionAffection(0);
    setEmotion("neutral");
    setSpeech(dialogs.greeting);
    setSpeechKey((k) => k + 1);
    setCompletionSummary(null);
  };

  if (completionSummary) {
    return (
      <ModuleResultCard
        topic={topic}
        moduleType="calc"
        summary={completionSummary}
        onReplay={handleReplay}
      />
    );
  }

  const progressPct = Math.round(((index + (solved ? 1 : 0.3)) / tasks.length) * 100);
  const needsUnit = Boolean(currentTask.unitRequired && currentTask.unitOptions?.length);

  return (
    <div className="space-y-5">
      <ModuleTopBar
        trackId={topic.trackId}
        levelId={topic.levelId}
        topicId={topic.id}
        moduleType="calc"
        topicTitle={topic.title}
        progressLabel={`Aufgabe ${index + 1} / ${tasks.length}`}
        progressPercent={progressPct}
        sessionAffection={sessionAffection}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="space-y-5 rounded-2xl border border-[#E6E2DA] bg-white p-6 shadow-[0_1px_2px_rgba(31,30,29,0.04)] sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-1 text-[11px] font-medium text-[#6B6860]">
                <Calculator className="h-3.5 w-3.5" style={{ color: track.accentHex }} />
                Rechenaufgabe {index + 1}
              </span>
              <span className="rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-[#8C877E]">
                {currentTask.difficulty}
              </span>
            </div>

            {!solved && (
              <button
                type="button"
                onClick={handleHint}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
              >
                <HelpCircle className="h-3.5 w-3.5 text-[#B87B28]" />
                <span>Rechen-Hinweis</span>
              </button>
            )}
          </div>

          <div className="whiteboard-surface rounded-xl border border-[#E6E2DA] p-5 text-base leading-relaxed font-medium text-[#1F1E1D] sm:text-lg">
            <MathText text={currentTask.prompt} />
          </div>

          {showHint && !solved && (
            <div className="animate-speech-pop rounded-xl border border-[#E7D5B3] bg-[#FAF3E6] px-4 py-3 text-xs leading-relaxed text-[#7A5317] sm:text-sm">
              <span className="font-semibold">Tipp von {tutor.name}: </span>
              <MathText text={currentTask.hint} />
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium tracking-wide text-[#8C877E] uppercase">
                Dein Ergebnis
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="text"
                  value={rawValue}
                  disabled={solved}
                  onChange={(e) => {
                    setRawValue(e.target.value);
                    if (lastCheck && !lastCheck.isCorrect) setLastCheck(null);
                  }}
                  placeholder={currentTask.placeholder ?? "z. B. 0,5 oder 1/2"}
                  className="flex-1 rounded-xl border border-[#D5CFC4] bg-white px-4 py-3 font-mono text-base font-medium text-[#1F1E1D] outline-none transition-colors placeholder:font-sans placeholder:text-sm placeholder:text-[#A8A298] focus:border-[#C96442] focus:ring-3 focus:ring-[#F7ECE7] disabled:bg-[#FAF9F6]"
                />

                {!solved && (
                  <button
                    type="submit"
                    disabled={!rawValue.trim()}
                    className="rounded-xl bg-[#C96442] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#B55535] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Prüfen
                  </button>
                )}
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] text-[#8C877E]">
                <span className="rounded bg-[#F5F3EE] px-2 py-0.5 font-mono">0,5 = 0.5 = 1/2</span>
                <span className="rounded bg-[#F5F3EE] px-2 py-0.5 font-mono">− = -</span>
                <span className="rounded bg-[#F5F3EE] px-2 py-0.5">Rundungstoleranz ±1 %</span>
              </div>
            </div>

            {needsUnit && currentTask.unitOptions && (
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-xs font-medium tracking-wide text-[#8C877E] uppercase">
                    Einheit wählen
                  </span>
                  {lastCheck?.status === "unit_missing" && (
                    <span className="text-xs font-medium text-[#C96442]">
                      Bitte passende Einheit anklicken
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentTask.unitOptions.map((unit) => {
                    const active = selectedUnit === unit;
                    return (
                      <button
                        key={unit}
                        type="button"
                        disabled={solved}
                        onClick={() => {
                          setSelectedUnit(unit);
                          if (
                            lastCheck?.status === "unit_missing" ||
                            lastCheck?.status === "unit_wrong"
                          ) {
                            setLastCheck(null);
                          }
                        }}
                        className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                          active
                            ? "border-[#C96442] bg-[#F7ECE7] text-[#1F1E1D]"
                            : "border-[#E6E2DA] bg-white text-[#6B6860] hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
                        }`}
                      >
                        {unit}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </form>

          {lastCheck && lastCheck.isNearMiss && !solved && (
            <div className="animate-speech-pop flex items-start gap-3 rounded-xl border border-[#E7D5B3] bg-[#FAF3E6] p-4 text-sm text-[#7A5317]">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#B87B28]" />
              <div>
                <div className="font-semibold">{lastCheck.feedbackTitle}</div>
                <p className="mt-0.5 text-xs leading-relaxed sm:text-sm">
                  {lastCheck.feedbackMessage}
                </p>
              </div>
            </div>
          )}

          {lastCheck && lastCheck.status === "wrong" && !solved && (
            <div className="animate-speech-pop flex items-start justify-between gap-3 rounded-xl border border-[#E2C9C8] bg-[#F6EAE9] p-4 text-sm text-[#7C3A38]">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C26D6A]" />
                <div>
                  <div className="font-semibold">{lastCheck.feedbackTitle}</div>
                  <p className="mt-0.5 text-xs leading-relaxed">{lastCheck.feedbackMessage}</p>
                </div>
              </div>

              {wrongCountOnCurrent >= 2 && (
                <button
                  type="button"
                  onClick={handleRevealSolution}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#D5CFC4] bg-white px-3 py-1.5 text-xs font-medium text-[#1F1E1D] hover:bg-[#FAF9F6]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Lösung</span>
                </button>
              )}
            </div>
          )}

          {solved && (
            <div
              className={`animate-speech-pop rounded-xl border p-4 text-sm leading-relaxed ${
                revealedSolution
                  ? "border-[#E6E2DA] bg-[#FAF9F6] text-[#1F1E1D]"
                  : "border-[#C8DACF] bg-[#EDF3F0] text-[#1F1E1D]"
              }`}
            >
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase ${
                    revealedSolution ? "text-[#6B6860]" : "text-[#3F6351]"
                  }`}
                >
                  {revealedSolution ? (
                    <>
                      <Eye className="h-3.5 w-3.5" /> Musterlösung
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" /> Exakt gelöst (+5 ♥)
                    </>
                  )}
                </span>
                <span className="rounded-lg border border-[#E6E2DA] bg-white px-2.5 py-0.5 text-xs font-semibold text-[#1F1E1D]">
                  <MathText text={currentTask.displayAnswer} />
                </span>
              </div>
              <MathText text={currentTask.explanation} />
            </div>
          )}

          {solved && (
            <div className="flex items-center justify-end border-t border-[#F0ECE4] pt-4">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B55535]"
              >
                <span>
                  {index === tasks.length - 1 ? "Rechen-Modul abschließen" : "Nächste Aufgabe"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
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
