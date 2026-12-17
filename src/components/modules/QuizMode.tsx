"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, HelpCircle, XCircle } from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { TUTORS, getTutorDialogsForTopic } from "@/data/tutors";
import { getBondStatus } from "@/lib/bond";
import type { TopicData, TutorEmotion } from "@/types/learning";
import { MathText } from "../MathText";
import { ModuleResultCard, type ModuleCompletionSummary } from "./ModuleResultCard";
import { ModuleTopBar } from "./ModuleTopBar";
import { TutorStageSidebar, type HeartBurstEvent } from "./TutorStageSidebar";

interface QuizModeProps {
  topic: TopicData;
}

export function QuizMode({ topic }: QuizModeProps) {
  const { state, hydrated, recordCorrectAnswer, completeModule } = useProgress();
  const activeTutorId = hydrated ? state.activeTutorId : "sora";
  const tutor = TUTORS[activeTutorId];
  const questions = topic.quizQuestions;

  const affection = hydrated ? (state.tutorAffection[activeTutorId] ?? 0) : 0;
  const bond = getBondStatus(affection);
  const dialogs = getTutorDialogsForTopic(activeTutorId, topic.bond_level_dialogs)[bond.tier];

  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [firstTryMistakes, setFirstTryMistakes] = useState<Record<string, boolean>>({});
  const [sessionAffection, setSessionAffection] = useState(0);
  const [emotion, setEmotion] = useState<TutorEmotion>("neutral");
  const [speech, setSpeech] = useState<string>(dialogs.greeting);
  const [speechKey, setSpeechKey] = useState(1);
  const [heartBurst, setHeartBurst] = useState<HeartBurstEvent | null>(null);
  const [affectionGlowing, setAffectionGlowing] = useState(false);
  const [completionSummary, setCompletionSummary] = useState<ModuleCompletionSummary | null>(null);

  const glowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const burstTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dialogCounterRef = useRef(0);

  const currentQ = questions[index];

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

  const handleCheck = () => {
    if (!selectedId || solved) return;

    if (selectedId === currentQ.correctOptionId) {
      setSolved(true);
      const delta = recordCorrectAnswer(topic.trackId, 15);
      setSessionAffection((prev) => prev + delta.appliedAffection);
      triggerHeartBurst(delta.appliedAffection);
      say(pickLine(dialogs.correct), "happy");
    } else {
      if (!wrongAttempts.includes(selectedId)) {
        setWrongAttempts((prev) => [...prev, selectedId]);
      }
      setFirstTryMistakes((prev) => ({ ...prev, [currentQ.id]: true }));
      say(pickLine(dialogs.strict), "strict");
    }
  };

  const handleHint = () => {
    setShowHint(true);
    say(pickLine(dialogs.thinking), "thinking");
  };

  const handleNext = () => {
    if (index < questions.length - 1) {
      setIndex((prev) => prev + 1);
      setSelectedId(null);
      setWrongAttempts([]);
      setSolved(false);
      setShowHint(false);
      say(
        `Frage ${index + 2} von ${questions.length} – konzentrier dich kurz und prüfe genau!`,
        "neutral"
      );
      return;
    }

    const mistakeCount = Object.keys(firstTryMistakes).length;
    const accuracy = Math.round(((questions.length - mistakeCount) / questions.length) * 100);
    const perfectRun = mistakeCount === 0;

    const result = completeModule({
      trackId: topic.trackId,
      topicId: topic.id,
      moduleType: "quiz",
      score: accuracy,
      perfectRun,
      xpReward: topic.modulesMeta.quiz.xpReward,
    });

    setCompletionSummary({
      earnedXp: result.earnedXp,
      liveAffection: sessionAffection,
      bonusAffection: result.totalBonusAffection,
      perfectRun,
      headlineMetricLabel: "Trefferquote",
      headlineMetricValue: `${accuracy}%`,
      secondaryMetricLabel: "Direkt richtig",
      secondaryMetricValue: `${questions.length - mistakeCount}/${questions.length}`,
      rewardDelta: result,
    });
  };

  const handleReplay = () => {
    setIndex(0);
    setSelectedId(null);
    setWrongAttempts([]);
    setSolved(false);
    setShowHint(false);
    setFirstTryMistakes({});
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
        moduleType="quiz"
        summary={completionSummary}
        onReplay={handleReplay}
      />
    );
  }

  const progressPct = Math.round(((index + (solved ? 1 : 0.3)) / questions.length) * 100);

  return (
    <div className="space-y-5">
      <ModuleTopBar
        trackId={topic.trackId}
        levelId={topic.levelId}
        topicId={topic.id}
        moduleType="quiz"
        topicTitle={topic.title}
        progressLabel={`Frage ${index + 1} / ${questions.length}`}
        progressPercent={progressPct}
        sessionAffection={sessionAffection}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Editorial Quiz Card */}
        <section className="space-y-5 rounded-2xl border border-[#E6E2DA] bg-white p-6 shadow-[0_1px_2px_rgba(31,30,29,0.04)] sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-1 text-[11px] font-medium text-[#6B6860]">
                {currentQ.format === "true_false" ? "Richtig / Falsch" : "Multiple Choice"}
              </span>
              <span className="rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-[#8C877E]">
                {currentQ.difficulty}
              </span>
            </div>

            {!solved && (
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

          <div className="rounded-xl border border-[#E6E2DA] bg-[#FDFCFB] p-5 text-base leading-relaxed font-medium text-[#1F1E1D] sm:text-lg">
            <MathText text={currentQ.prompt} />
          </div>

          {showHint && !solved && (
            <div className="animate-speech-pop rounded-xl border border-[#E7D5B3] bg-[#FAF3E6] px-4 py-3 text-xs leading-relaxed text-[#7A5317] sm:text-sm">
              <span className="font-semibold">Hinweis von {tutor.name}: </span>
              <MathText text={currentQ.hint} />
            </div>
          )}

          <div
            className={`grid gap-2.5 ${
              currentQ.format === "true_false" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
            }`}
          >
            {currentQ.options.map((opt) => {
              const isSelected = selectedId === opt.id;
              const isCorrectOption = solved && opt.id === currentQ.correctOptionId;
              const isTriedWrong = wrongAttempts.includes(opt.id);

              let stateClasses =
                "border-[#E6E2DA] bg-white text-[#1F1E1D] hover:border-[#C96442]/50 hover:bg-[#FAF9F6]";
              if (isCorrectOption) {
                stateClasses = "border-[#4F7A65] bg-[#EDF3F0] text-[#1F1E1D]";
              } else if (isTriedWrong) {
                stateClasses = "border-[#E7D5B3] bg-[#FAF3E6]/70 text-[#8C877E]";
              } else if (isSelected) {
                stateClasses = "border-[#C96442] bg-[#F7ECE7]/75 text-[#1F1E1D]";
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={solved}
                  onClick={() => setSelectedId(opt.id)}
                  className={`flex items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors ${stateClasses}`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                      isCorrectOption
                        ? "bg-[#4F7A65] text-white"
                        : isTriedWrong
                          ? "bg-[#E7D5B3] text-[#7A5317]"
                          : isSelected
                            ? "bg-[#C96442] text-white"
                            : "bg-[#F5F3EE] text-[#6B6860]"
                    }`}
                  >
                    {isCorrectOption ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : isTriedWrong ? (
                      <XCircle className="h-4 w-4" />
                    ) : (
                      opt.label
                    )}
                  </span>
                  <span className="text-sm leading-snug font-medium">
                    <MathText text={opt.text} />
                  </span>
                </button>
              );
            })}
          </div>

          {solved && (
            <div className="animate-speech-pop rounded-xl border border-[#C8DACF] bg-[#EDF3F0] p-4 text-sm leading-relaxed text-[#1F1E1D]">
              <div className="mb-1 text-xs font-semibold text-[#3F6351] uppercase">
                Richtig (+5 ♥ Affection)
              </div>
              <MathText text={currentQ.explanation} />
            </div>
          )}

          <div className="flex items-center justify-between gap-3 border-t border-[#F0ECE4] pt-4">
            <span className="text-xs text-[#8C877E]">
              {solved
                ? "Bereit für die nächste Frage"
                : wrongAttempts.length > 0
                  ? "Kein Affection-Abzug – versuch es direkt nochmal."
                  : "Wähle eine Antwort und prüfe sie."}
            </span>

            {!solved ? (
              <button
                type="button"
                disabled={!selectedId}
                onClick={handleCheck}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B55535] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <span>Antwort prüfen</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B55535]"
              >
                <span>
                  {index === questions.length - 1 ? "Quiz auswerten" : "Nächste Frage"}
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
