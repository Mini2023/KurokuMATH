"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Flag, Flame, Heart, Play, Timer, XCircle, Zap } from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { getTutorDialogsForTopic } from "@/data/tutors";
import { getBondStatus } from "@/lib/bond";
import type { TopicData, TutorEmotion } from "@/types/learning";
import { MathText } from "../MathText";
import { ModuleResultCard, type ModuleCompletionSummary } from "./ModuleResultCard";
import { ModuleTopBar } from "./ModuleTopBar";
import { TutorStageSidebar, type HeartBurstEvent } from "./TutorStageSidebar";

interface SpeedDrillModeProps {
  topic: TopicData;
}

const SPRINT_SECONDS = 60;

function getComboMultiplier(streak: number): number {
  if (streak >= 9) return 4;
  if (streak >= 6) return 3;
  if (streak >= 3) return 2;
  return 1;
}

export function SpeedDrillMode({ topic }: SpeedDrillModeProps) {
  const { state, hydrated, recordCorrectAnswer, completeModule } = useProgress();
  const items = topic.speedDrillItems;
  const maxLiveAffectionRewards = items.length;

  const activeTutorId = hydrated ? state.activeTutorId : "sora";
  const affection = hydrated ? (state.tutorAffection[activeTutorId] ?? 0) : 0;
  const bond = getBondStatus(affection);
  const dialogs = getTutorDialogsForTopic(activeTutorId, topic.bond_level_dialogs)[bond.tier];

  const [phase, setPhase] = useState<"ready" | "running" | "finished">("ready");
  const [timeLeftMs, setTimeLeftMs] = useState(SPRINT_SECONDS * 1000);
  const [questionCursor, setQuestionCursor] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [liveRewardsGiven, setLiveRewardsGiven] = useState(0);
  const [sessionAffection, setSessionAffection] = useState(0);
  const [flashState, setFlashState] = useState<{
    optionId: string;
    correct: boolean;
  } | null>(null);
  const [emotion, setEmotion] = useState<TutorEmotion>("neutral");
  const [speech, setSpeech] = useState<string>(
    `60 Sekunden Vollgas! Mit Serien baust du deinen Kombo-Multiplikator bis **×4** auf – Tasten **1–4** funktionieren auch!`
  );
  const [speechKey, setSpeechKey] = useState(1);
  const [heartBurst, setHeartBurst] = useState<HeartBurstEvent | null>(null);
  const [affectionGlowing, setAffectionGlowing] = useState(false);
  const [completionSummary, setCompletionSummary] = useState<ModuleCompletionSummary | null>(null);

  const glowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const burstTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finishedGuardRef = useRef(false);
  const statsRef = useRef({
    score: 0,
    correctCount: 0,
    mistakes: 0,
    maxStreak: 0,
    sessionAffection: 0,
  });
  const dialogCounterRef = useRef(0);

  useEffect(() => {
    statsRef.current = { score, correctCount, mistakes, maxStreak, sessionAffection };
  }, [score, correctCount, mistakes, maxStreak, sessionAffection]);

  useEffect(() => {
    return () => {
      if (glowTimerRef.current) clearTimeout(glowTimerRef.current);
      if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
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
    burstTimerRef.current = setTimeout(() => setHeartBurst(null), 1300);
    glowTimerRef.current = setTimeout(() => setAffectionGlowing(false), 1400);
  }, []);

  const finishSprint = useCallback(() => {
    if (finishedGuardRef.current) return;
    finishedGuardRef.current = true;
    setPhase("finished");

    const latest = statsRef.current;
    const totalAnswered = latest.correctCount + latest.mistakes;
    const accuracy =
      totalAnswered > 0 ? Math.round((latest.correctCount / totalAnswered) * 100) : 0;
    const perfectRun = latest.mistakes === 0 && latest.correctCount >= 5;

    const result = completeModule({
      trackId: topic.trackId,
      topicId: topic.id,
      moduleType: "drill",
      score: latest.score,
      perfectRun,
      xpReward: topic.modulesMeta.drill.xpReward,
    });

    setCompletionSummary({
      earnedXp: result.earnedXp,
      liveAffection: latest.sessionAffection,
      bonusAffection: result.totalBonusAffection,
      perfectRun,
      headlineMetricLabel: "Sprint-Score",
      headlineMetricValue: `${latest.score} Pkt`,
      secondaryMetricLabel: "Richtig · Max-Kombo",
      secondaryMetricValue: `${latest.correctCount} (${accuracy}%) · ${latest.maxStreak}×`,
      rewardDelta: result,
    });
  }, [completeModule, topic.id, topic.modulesMeta.drill.xpReward, topic.trackId]);

  useEffect(() => {
    if (phase !== "running") return;
    const endTime = Date.now() + timeLeftMs;
    const interval = setInterval(() => {
      const remaining = Math.max(0, endTime - Date.now());
      setTimeLeftMs(remaining);
      if (remaining <= 0) {
        clearInterval(interval);
        finishSprint();
      }
    }, 100);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, finishSprint]);

  const currentItem = items[questionCursor % items.length];

  const handleAnswer = useCallback(
    (optionId: string) => {
      if (phase !== "running" || flashState !== null) return;
      const isCorrect = optionId === currentItem.correctOptionId;

      setFlashState({ optionId, correct: isCorrect });

      if (isCorrect) {
        const nextStreak = streak + 1;
        const mult = getComboMultiplier(nextStreak);
        const pts = 100 * mult;

        setScore((s) => s + pts);
        setCorrectCount((c) => c + 1);
        setStreak(nextStreak);
        setMaxStreak((m) => Math.max(m, nextStreak));

        if (liveRewardsGiven < maxLiveAffectionRewards) {
          setLiveRewardsGiven((n) => n + 1);
          const delta = recordCorrectAnswer(topic.trackId, 10);
          setSessionAffection((a) => a + delta.appliedAffection);
          triggerHeartBurst(delta.appliedAffection);
        }

        if (nextStreak >= 3 && nextStreak % 3 === 0) {
          say(
            `Stark! **×${mult} Kombo** bei ${nextStreak} Richtigen in Folge – bleib im Rhythmus!`,
            "happy"
          );
        } else {
          say(pickLine(dialogs.correct), "happy");
        }
      } else {
        setMistakes((m) => m + 1);
        setStreak(0);
        say(`Kombo zurückgesetzt – tief durchatmen und direkt weiter!`, "strict");
      }

      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
      flashTimerRef.current = setTimeout(() => {
        setFlashState(null);
        setQuestionCursor((c) => c + 1);
      }, 240);
    },
    [
      phase,
      flashState,
      currentItem,
      streak,
      liveRewardsGiven,
      maxLiveAffectionRewards,
      recordCorrectAnswer,
      topic.trackId,
      triggerHeartBurst,
      say,
      pickLine,
      dialogs.correct,
    ]
  );

  useEffect(() => {
    if (phase !== "running") return;
    const onKeyDown = (e: KeyboardEvent) => {
      const num = Number(e.key);
      if (num >= 1 && num <= currentItem.options.length) {
        e.preventDefault();
        handleAnswer(currentItem.options[num - 1].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, currentItem, handleAnswer]);

  const handleStart = () => {
    finishedGuardRef.current = false;
    setTimeLeftMs(SPRINT_SECONDS * 1000);
    setQuestionCursor(0);
    setScore(0);
    setCorrectCount(0);
    setMistakes(0);
    setStreak(0);
    setMaxStreak(0);
    setLiveRewardsGiven(0);
    setSessionAffection(0);
    setFlashState(null);
    setCompletionSummary(null);
    setPhase("running");
    say(`Los geht's! 60 Sekunden laufen – zeig, was du draufhast!`, "happy");
  };

  if (completionSummary) {
    return (
      <ModuleResultCard
        topic={topic}
        moduleType="drill"
        summary={completionSummary}
        onReplay={handleStart}
      />
    );
  }

  const secondsLeft = Math.ceil(timeLeftMs / 1000);
  const timePercent = Math.round((timeLeftMs / (SPRINT_SECONDS * 1000)) * 100);
  const multiplier = getComboMultiplier(streak);
  const isUrgent = phase === "running" && secondsLeft <= 10;

  return (
    <div className="space-y-5">
      <ModuleTopBar
        trackId={topic.trackId}
        levelId={topic.levelId}
        topicId={topic.id}
        moduleType="drill"
        topicTitle={topic.title}
        progressLabel={phase === "running" ? `${secondsLeft}s übrig` : "60s Sprint"}
        progressPercent={phase === "ready" ? 100 : timePercent}
        sessionAffection={sessionAffection}
        rightSlot={
          phase === "running" ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#E6C7BA] bg-[#F7ECE7] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#C96442]">
              <Flame className="h-3.5 w-3.5 text-[#C96442]" />×{multiplier}
            </span>
          ) : undefined
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#E6E2DA] bg-white p-6 shadow-[0_1px_2px_rgba(31,30,29,0.04)] sm:p-8 lg:col-span-7">
          {phase === "ready" ? (
            <div className="space-y-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C7BA] bg-[#F7ECE7] px-3 py-1 text-xs font-medium text-[#B55535]">
                <Timer className="h-3.5 w-3.5" />
                Speed-Drill · 60 Sekunden Sprint
              </span>

              <div>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1F1E1D]">
                  Bereit für den 60s-Sprint?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6B6860]">
                  Löse so viele Kurzfragen zu{" "}
                  <strong className="text-[#1F1E1D]">{topic.title}</strong> wie möglich innerhalb
                  von 60 Sekunden. Jede Serie erhöht deinen Kombo-Multiplikator.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1F1E1D]">
                    <Flame className="h-4 w-4 text-[#C96442]" />
                    Kombo-System
                  </div>
                  <p className="mt-1 text-xs text-[#6B6860]">
                    Ab 3 / 6 / 9 Treffern in Folge steigst du auf{" "}
                    <strong className="text-[#1F1E1D]">×2 / ×3 / ×4</strong>.
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1F1E1D]">
                    <Heart className="h-4 w-4 fill-[#C26D6A] text-[#C26D6A]" />
                    Affection-Boost
                  </div>
                  <p className="mt-1 text-xs text-[#6B6860]">
                    +5 ♥ pro Treffer (bis {items.length}×) + 25 ♥ Bonus (+10 ♥ fehlerfrei ab 5).
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1F1E1D]">
                    <Zap className="h-4 w-4 text-[#8C877E]" />
                    Schnell-Tasten
                  </div>
                  <p className="mt-1 text-xs text-[#6B6860]">
                    Klicke oder drücke direkt die Tasten{" "}
                    <code className="rounded border border-[#E6E2DA] bg-white px-1 font-mono font-semibold text-[#1F1E1D]">
                      1
                    </code>
                    –
                    <code className="rounded border border-[#E6E2DA] bg-white px-1 font-mono font-semibold text-[#1F1E1D]">
                      4
                    </code>
                    .
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStart}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#B55535]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>60s Sprint jetzt starten</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Telemetry Row */}
              <div className="grid grid-cols-3 gap-3">
                <div
                  className={`rounded-xl border p-3 transition-colors ${
                    isUrgent
                      ? "border-[#C26D6A] bg-[#F6EAE9] text-[#9E4F4C]"
                      : "border-[#E6E2DA] bg-[#FAF9F6] text-[#1F1E1D]"
                  }`}
                >
                  <div className="flex items-center gap-1 text-[10px] font-medium tracking-wider uppercase opacity-75">
                    <Timer className="h-3.5 w-3.5" />
                    Zeit
                  </div>
                  <div className="mt-0.5 font-mono text-2xl font-semibold">{secondsLeft}s</div>
                </div>

                <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-3">
                  <div className="text-[10px] font-medium tracking-wider text-[#8C877E] uppercase">
                    Punkte
                  </div>
                  <div className="mt-0.5 font-mono text-2xl font-semibold text-[#1F1E1D]">
                    {score}
                  </div>
                </div>

                <div
                  className={`rounded-xl border p-3 transition-colors ${
                    multiplier >= 2
                      ? "border-[#E6C7BA] bg-[#F7ECE7] text-[#B55535]"
                      : "border-[#E6E2DA] bg-[#FAF9F6] text-[#1F1E1D]"
                  }`}
                >
                  <div className="flex items-center gap-1 text-[10px] font-medium tracking-wider uppercase opacity-75">
                    <Flame className="h-3.5 w-3.5 text-[#C96442]" />
                    Kombo
                  </div>
                  <div className="mt-0.5 flex items-baseline gap-1.5 font-mono text-2xl font-semibold">
                    <span>×{multiplier}</span>
                    <span className="text-xs opacity-70">({streak})</span>
                  </div>
                </div>
              </div>

              {/* Active Question */}
              <div className="whiteboard-surface rounded-xl border border-[#E6E2DA] p-5 text-center text-base font-medium text-[#1F1E1D] sm:text-lg">
                <MathText text={currentItem.prompt} />
              </div>

              {/* 4 Rapid Options */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {currentItem.options.map((opt, idx) => {
                  const isFlashed = flashState?.optionId === opt.id;
                  const isFlashCorrect = isFlashed && flashState?.correct;
                  const isFlashWrong = isFlashed && !flashState?.correct;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={flashState !== null}
                      onClick={() => handleAnswer(opt.id)}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                        isFlashCorrect
                          ? "border-[#4F7A65] bg-[#EDF3F0] text-[#1F1E1D]"
                          : isFlashWrong
                            ? "border-[#C26D6A] bg-[#F6EAE9] text-[#1F1E1D]"
                            : "border-[#E6E2DA] bg-white text-[#1F1E1D] hover:border-[#C96442]/55 hover:bg-[#FAF9F6]"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                          isFlashCorrect
                            ? "bg-[#4F7A65] text-white"
                            : isFlashWrong
                              ? "bg-[#C26D6A] text-white"
                              : "bg-[#F5F3EE] text-[#6B6860]"
                        }`}
                      >
                        {isFlashCorrect ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : isFlashWrong ? (
                          <XCircle className="h-4 w-4" />
                        ) : (
                          idx + 1
                        )}
                      </span>
                      <span className="text-sm font-medium">
                        <MathText text={opt.text} />
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-t border-[#F0ECE4] pt-3.5 text-xs text-[#8C877E]">
                <span>
                  Richtig: <strong className="text-[#4F7A65]">{correctCount}</strong> · Fehler:{" "}
                  <strong className="text-[#1F1E1D]">{mistakes}</strong>
                </span>

                {correctCount + mistakes >= 1 && (
                  <button
                    type="button"
                    onClick={finishSprint}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
                  >
                    <Flag className="h-3.5 w-3.5" />
                    <span>Sprint auswerten</span>
                  </button>
                )}
              </div>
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
            extraBadge={
              phase === "running" && multiplier >= 2 ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E6C7BA] bg-[#F7ECE7] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#B55535]">
                  <Flame className="h-3.5 w-3.5 text-[#C96442]" />×{multiplier}
                </span>
              ) : undefined
            }
          />
        </div>
      </div>
    </div>
  );
}
