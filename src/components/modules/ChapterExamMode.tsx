"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  Eye,
  GraduationCap,
  Heart,
  HelpCircle,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from "lucide-react";
import { useProgress, type RewardDelta } from "@/context/ProgressContext";
import { getTrackLevelLabel, TRACKS } from "@/data/tracks";
import { TUTORS, getTutorDialogsForTopic } from "@/data/tutors";
import { checkAnswer, type AnswerCheckResult } from "@/lib/answerChecker";
import { CHARACTER_FRAMES, getBondStatus } from "@/lib/bond";
import type { ChapterData, TutorEmotion } from "@/types/learning";
import { AffectionBar } from "../AffectionBar";
import { MathText } from "../MathText";
import { TutorAvatar } from "../TutorAvatar";
import { TutorStageSidebar, type HeartBurstEvent } from "./TutorStageSidebar";

interface ChapterExamModeProps {
  chapter: ChapterData;
}

interface ExamSummary {
  accuracy: number;
  directCorrect: number;
  total: number;
  earnedXp: number;
  liveAffection: number;
  bonusAffection: number;
  perfectRun: boolean;
  rewardDelta: RewardDelta;
}

export function ChapterExamMode({ chapter }: ChapterExamModeProps) {
  const exam = chapter.finalExam!;
  const { state, hydrated, recordCorrectAnswer, completeModule } = useProgress();
  const track = TRACKS[chapter.trackId];
  const levelLabel = getTrackLevelLabel(chapter.levelId);
  const activeTutorId = hydrated ? state.activeTutorId : "sora";
  const tutor = TUTORS[activeTutorId];
  const questions = exam.questions;

  const affection = hydrated ? (state.tutorAffection[activeTutorId] ?? 0) : 0;
  const bond = getBondStatus(affection);
  const dialogs = getTutorDialogsForTopic(activeTutorId, exam.bond_level_dialogs)[bond.tier];

  const [index, setIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [wrongOptionIds, setWrongOptionIds] = useState<string[]>([]);
  const [rawValue, setRawValue] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("");
  const [lastCheck, setLastCheck] = useState<AnswerCheckResult | null>(null);
  const [wrongCalcCount, setWrongCalcCount] = useState(0);
  const [revealedSolution, setRevealedSolution] = useState(false);

  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [mistakeIds, setMistakeIds] = useState<Record<string, boolean>>({});
  const [sessionAffection, setSessionAffection] = useState(0);
  const [emotion, setEmotion] = useState<TutorEmotion>("neutral");
  const [speech, setSpeech] = useState<string>(
    `Klausur-Check **${chapter.title}**! Dich erwarten ${questions.length} gemischte Fragen aus allen Lektionen – am Ende warten **+${exam.affectionBonus} ♥** Bonus!`
  );
  const [speechKey, setSpeechKey] = useState(1);
  const [heartBurst, setHeartBurst] = useState<HeartBurstEvent | null>(null);
  const [affectionGlowing, setAffectionGlowing] = useState(false);
  const [summary, setSummary] = useState<ExamSummary | null>(null);

  const glowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const burstTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dialogCounterRef = useRef(0);

  const current = questions[index];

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

  const handleCheckQuiz = () => {
    if (current.kind !== "quiz" || !selectedOptionId || solved) return;
    if (selectedOptionId === current.correctOptionId) {
      setSolved(true);
      const delta = recordCorrectAnswer(chapter.trackId, 20);
      setSessionAffection((a) => a + delta.appliedAffection);
      triggerHeartBurst(delta.appliedAffection);
      say(pickLine(dialogs.correct), "happy");
    } else {
      if (!wrongOptionIds.includes(selectedOptionId)) {
        setWrongOptionIds((prev) => [...prev, selectedOptionId]);
      }
      setMistakeIds((prev) => ({ ...prev, [current.id]: true }));
      say(pickLine(dialogs.strict), "strict");
    }
  };

  const handleCheckCalc = (e: React.FormEvent) => {
    e.preventDefault();
    if (current.kind !== "calc" || solved || !rawValue.trim()) return;

    const result = checkAnswer(
      { rawValue, rawUnit: selectedUnit || undefined },
      {
        expectedValue: current.expectedValue,
        tolerance: current.tolerance,
        relativeTolerance: current.relativeTolerance,
        acceptedAnswers: current.acceptedAnswers,
        acceptedUnits: current.acceptedUnits,
        unitRequired: current.unitRequired,
      }
    );

    setLastCheck(result);

    if (result.isCorrect) {
      setSolved(true);
      const delta = recordCorrectAnswer(chapter.trackId, 25);
      setSessionAffection((a) => a + delta.appliedAffection);
      triggerHeartBurst(delta.appliedAffection);
      say(pickLine(dialogs.correct), "happy");
      return;
    }

    if (result.isNearMiss) {
      say(result.feedbackMessage, "thinking");
      return;
    }

    setWrongCalcCount((c) => c + 1);
    setMistakeIds((prev) => ({ ...prev, [current.id]: true }));
    say(pickLine(dialogs.strict), "strict");
  };

  const handleHint = () => {
    setShowHint(true);
    say(pickLine(dialogs.thinking), "thinking");
  };

  const handleRevealCalcSolution = () => {
    setRevealedSolution(true);
    setSolved(true);
    setMistakeIds((prev) => ({ ...prev, [current.id]: true }));
    say("Schau dir den Lösungsweg kurz an – beim nächsten Versuch klappt es!", "thinking");
  };

  const resetQuestionState = () => {
    setSelectedOptionId(null);
    setWrongOptionIds([]);
    setRawValue("");
    setSelectedUnit("");
    setLastCheck(null);
    setWrongCalcCount(0);
    setRevealedSolution(false);
    setSolved(false);
    setShowHint(false);
  };

  const handleNext = () => {
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
      resetQuestionState();
      say(`Aufgabe ${index + 2} von ${questions.length} – konzentriert weiter!`, "neutral");
      return;
    }

    const mistakeCount = Object.keys(mistakeIds).length;
    const directCorrect = questions.length - mistakeCount;
    const accuracy = Math.round((directCorrect / questions.length) * 100);
    const perfectRun = mistakeCount === 0;

    const result = completeModule({
      trackId: chapter.trackId,
      topicId: chapter.id,
      moduleType: "exam",
      score: accuracy,
      perfectRun,
      xpReward: exam.xpReward,
      affectionBaseBonus: exam.affectionBonus,
    });

    setSummary({
      accuracy,
      directCorrect,
      total: questions.length,
      earnedXp: result.earnedXp,
      liveAffection: sessionAffection,
      bonusAffection: result.totalBonusAffection,
      perfectRun,
      rewardDelta: result,
    });
  };

  const handleReplay = () => {
    setIndex(0);
    resetQuestionState();
    setMistakeIds({});
    setSessionAffection(0);
    setSummary(null);
    setEmotion("neutral");
    setSpeech(`Neue Klausur-Runde für **${chapter.title}** – zeig, was du kannst!`);
    setSpeechKey((k) => k + 1);
  };

  if (summary) {
    const currentAff = hydrated ? (state.tutorAffection[activeTutorId] ?? 0) : 0;
    const currentBond = getBondStatus(currentAff);
    const equippedFrame = hydrated ? state.equippedFrames[activeTutorId] : "crystal";
    const totalAffEarned = summary.liveAffection + summary.bonusAffection;
    const summaryCompleteLine = getTutorDialogsForTopic(activeTutorId, exam.bond_level_dialogs)[
      currentBond.tier
    ].complete;

    return (
      <div className="mx-auto max-w-4xl">
        <div className="rounded-2xl border border-[#E6E2DA] bg-white p-6 shadow-[0_1px_3px_rgba(31,30,29,0.05)] sm:p-9">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center">
            <div className="mx-auto w-52 shrink-0 sm:w-60 lg:mx-0">
              <TutorAvatar
                tutorId={activeTutorId}
                emotion="happy"
                frame={equippedFrame}
                framed
                className="aspect-square w-full"
              />
            </div>

            <div className="flex-1 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-3 py-1 text-xs font-medium text-[#3F6351]">
                  <Trophy className="h-3.5 w-3.5" />
                  Abschlusstest bestanden
                </span>
                {summary.perfectRun && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#E7D5B3] bg-[#FAF3E6] px-2.5 py-1 text-xs font-medium text-[#8F5E1B]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Fehlerfrei (+10 ♥)
                  </span>
                )}
              </div>

              <div>
                <h1 className="font-serif text-2xl font-semibold tracking-tight text-[#1F1E1D] sm:text-3xl">
                  {exam.title}
                </h1>
                <p className="mt-1 text-sm text-[#8C877E]">
                  {track.name}
                  {levelLabel ? ` · ${levelLabel}` : ""}
                </p>
              </div>

              <div className="rounded-xl border border-[#E6E2DA] bg-[#FDFCFB] px-4 py-3.5 text-sm leading-relaxed text-[#1F1E1D]">
                <div className="mb-1 text-xs font-semibold" style={{ color: tutor.accentHex }}>
                  {tutor.name} (Rang {currentBond.level} · {currentBond.title}):
                </div>
                <MathText text={summaryCompleteLine} />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-3.5">
                  <div className="text-[11px] font-medium text-[#8C877E]">Ergebnis</div>
                  <div className="mt-1 font-mono text-2xl font-semibold text-[#1F1E1D]">
                    {summary.accuracy}%
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#6B6860]">
                    Direkt richtig: {summary.directCorrect}/{summary.total}
                  </div>
                </div>

                <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-3.5">
                  <div className="flex items-center gap-1 text-[11px] font-medium text-[#8C877E]">
                    <Zap className="h-3.5 w-3.5" />
                    XP
                  </div>
                  <div className="mt-1 font-mono text-2xl font-semibold text-[#1F1E1D]">
                    +{summary.earnedXp}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#8C877E]">Gesamt: {state.xp} XP</div>
                </div>

                <div className="col-span-2 rounded-xl border border-[#E2C9C8] bg-[#F6EAE9] p-3.5 sm:col-span-1">
                  <div className="flex items-center gap-1 text-[11px] font-medium text-[#9E4F4C]">
                    <Heart className="h-3.5 w-3.5 fill-[#C26D6A] text-[#C26D6A]" />
                    Affection
                  </div>
                  <div className="mt-1 font-mono text-2xl font-semibold text-[#C26D6A]">
                    +{totalAffEarned} ♥
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#9E4F4C]/80">
                    +{summary.liveAffection} live · +{summary.bonusAffection} Bonus
                  </div>
                </div>
              </div>

              <AffectionBar affection={currentAff} glowing />

              {(summary.rewardDelta.leveledUp ||
                summary.rewardDelta.newlyUnlockedNotes.length > 0 ||
                summary.rewardDelta.newlyUnlockedFrames.length > 0) && (
                <div className="rounded-xl border border-[#E2C9C8] bg-[#F6EAE9]/70 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#9E4F4C]">
                    <Award className="h-4 w-4 text-[#C26D6A]" />
                    <span>
                      {summary.rewardDelta.leveledUp
                        ? `Bond-Aufstieg! Rang ${summary.rewardDelta.newBond.level}: ${summary.rewardDelta.newBond.title}`
                        : "Neue Bond-Belohnung freigeschaltet!"}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {summary.rewardDelta.newlyUnlockedNotes.map((note) => (
                      <span
                        key={note.id}
                        className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-white px-2.5 py-1 text-xs font-medium text-[#9E4F4C]"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Study Note: {note.title}
                      </span>
                    ))}
                    {summary.rewardDelta.newlyUnlockedFrames.map((frameId) => {
                      const frame = CHARACTER_FRAMES.find((f) => f.id === frameId);
                      return (
                        <span
                          key={frameId}
                          className="inline-flex items-center gap-1 rounded-full border border-[#E7D5B3] bg-white px-2.5 py-1 text-xs font-medium text-[#8F5E1B]"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          Rahmen: {frame?.name ?? frameId}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Link
                  href={`/gebiet/${chapter.trackId}/${chapter.id}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#B55535]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Zurück zu {chapter.title}</span>
                </Link>

                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#1F1E1D] hover:border-[#D5CFC4]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Nochmal testen</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((index + (solved ? 1 : 0.25)) / questions.length) * 100);
  const needsUnit =
    current.kind === "calc" && Boolean(current.unitRequired && current.unitOptions?.length);

  return (
    <div className="space-y-5">
      {/* Exam Top Bar */}
      <div className="rounded-xl border border-[#DFC7B8] bg-white px-4 py-3 shadow-[0_1px_2px_rgba(31,30,29,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              href={`/gebiet/${chapter.trackId}/${chapter.id}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{chapter.title}</span>
            </Link>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E6C7BA] bg-[#F7ECE7] px-2.5 py-1 text-[11px] font-semibold text-[#B55535]">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Abschlusstest</span>
            </span>

            <span className="hidden truncate text-xs font-medium text-[#6B6860] md:inline">
              {current.lessonTag}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#C26D6A]">
              <Heart className="h-3 w-3 fill-[#C26D6A] text-[#C26D6A]" />+{sessionAffection} ♥
            </span>
            <span className="font-mono text-xs font-medium text-[#8C877E]">
              Aufgabe {index + 1} / {questions.length}
            </span>
          </div>
        </div>

        <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#ECE8E0]">
          <div
            className="h-full rounded-full bg-[#C96442] transition-all duration-500 ease-out"
            style={{ width: `${Math.max(5, progressPct)}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="space-y-5 rounded-2xl border border-[#E6E2DA] bg-white p-6 shadow-[0_1px_2px_rgba(31,30,29,0.04)] sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-1 text-[11px] font-medium text-[#6B6860]">
                {current.kind === "quiz" ? (
                  <ListChecks className="h-3.5 w-3.5" style={{ color: track.accentHex }} />
                ) : (
                  <Calculator className="h-3.5 w-3.5" style={{ color: track.accentHex }} />
                )}
                <span>{current.lessonTag}</span>
              </span>
              <span className="rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-[#8C877E]">
                {current.difficulty}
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

          <div className="whiteboard-surface rounded-xl border border-[#E6E2DA] p-5 text-base leading-relaxed font-medium text-[#1F1E1D] sm:text-lg">
            <MathText text={current.prompt} />
          </div>

          {showHint && !solved && (
            <div className="animate-speech-pop rounded-xl border border-[#E7D5B3] bg-[#FAF3E6] px-4 py-3 text-xs leading-relaxed text-[#7A5317] sm:text-sm">
              <span className="font-semibold">Hinweis von {tutor.name}: </span>
              <MathText text={current.hint} />
            </div>
          )}

          {/* QUIZ VARIANT */}
          {current.kind === "quiz" && (
            <>
              <div className="grid grid-cols-1 gap-2.5">
                {current.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;
                  const isCorrectOpt = solved && opt.id === current.correctOptionId;
                  const isTriedWrong = wrongOptionIds.includes(opt.id);

                  let cls =
                    "border-[#E6E2DA] bg-white text-[#1F1E1D] hover:border-[#C96442]/50 hover:bg-[#FAF9F6]";
                  if (isCorrectOpt) {
                    cls = "border-[#4F7A65] bg-[#EDF3F0] text-[#1F1E1D]";
                  } else if (isTriedWrong) {
                    cls = "border-[#E7D5B3] bg-[#FAF3E6]/70 text-[#8C877E]";
                  } else if (isSelected) {
                    cls = "border-[#C96442] bg-[#F7ECE7]/75 text-[#1F1E1D]";
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={solved}
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={`flex items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors ${cls}`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                          isCorrectOpt
                            ? "bg-[#4F7A65] text-white"
                            : isTriedWrong
                              ? "bg-[#E7D5B3] text-[#7A5317]"
                              : isSelected
                                ? "bg-[#C96442] text-white"
                                : "bg-[#F5F3EE] text-[#6B6860]"
                        }`}
                      >
                        {isCorrectOpt ? (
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
                    Richtig (+5 ♥)
                  </div>
                  <MathText text={current.explanation} />
                </div>
              )}

              <div className="flex items-center justify-end border-t border-[#F0ECE4] pt-4">
                {!solved ? (
                  <button
                    type="button"
                    disabled={!selectedOptionId}
                    onClick={handleCheckQuiz}
                    className="rounded-xl bg-[#C96442] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B55535] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Antwort prüfen
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B55535]"
                  >
                    <span>
                      {index === questions.length - 1
                        ? "Abschlusstest auswerten"
                        : "Nächste Aufgabe"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </>
          )}

          {/* CALC VARIANT */}
          {current.kind === "calc" && (
            <>
              <form onSubmit={handleCheckCalc} className="space-y-4">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <input
                    type="text"
                    value={rawValue}
                    disabled={solved}
                    onChange={(e) => {
                      setRawValue(e.target.value);
                      if (lastCheck && !lastCheck.isCorrect) setLastCheck(null);
                    }}
                    placeholder={current.placeholder ?? "Ergebnis eingeben..."}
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

                {needsUnit && current.unitOptions && (
                  <div className="flex flex-wrap gap-2">
                    {current.unitOptions.map((unit) => {
                      const active = selectedUnit === unit;
                      return (
                        <button
                          key={unit}
                          type="button"
                          disabled={solved}
                          onClick={() => setSelectedUnit(unit)}
                          className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                            active
                              ? "border-[#C96442] bg-[#F7ECE7] text-[#1F1E1D]"
                              : "border-[#E6E2DA] bg-white text-[#6B6860] hover:border-[#D5CFC4]"
                          }`}
                        >
                          {unit}
                        </button>
                      );
                    })}
                  </div>
                )}
              </form>

              {lastCheck && lastCheck.isNearMiss && !solved && (
                <div className="animate-speech-pop flex items-start gap-3 rounded-xl border border-[#E7D5B3] bg-[#FAF3E6] p-4 text-sm text-[#7A5317]">
                  <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#B87B28]" />
                  <div>
                    <div className="font-semibold">{lastCheck.feedbackTitle}</div>
                    <p className="mt-0.5 text-xs sm:text-sm">{lastCheck.feedbackMessage}</p>
                  </div>
                </div>
              )}

              {lastCheck && lastCheck.status === "wrong" && !solved && (
                <div className="animate-speech-pop flex items-start justify-between gap-3 rounded-xl border border-[#E2C9C8] bg-[#F6EAE9] p-4 text-sm text-[#7C3A38]">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C26D6A]" />
                    <div>
                      <div className="font-semibold">{lastCheck.feedbackTitle}</div>
                      <p className="mt-0.5 text-xs">{lastCheck.feedbackMessage}</p>
                    </div>
                  </div>
                  {wrongCalcCount >= 2 && (
                    <button
                      type="button"
                      onClick={handleRevealCalcSolution}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#D5CFC4] bg-white px-3 py-1.5 text-xs font-medium text-[#1F1E1D]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Lösung</span>
                    </button>
                  )}
                </div>
              )}

              {solved && (
                <>
                  <div
                    className={`animate-speech-pop rounded-xl border p-4 text-sm leading-relaxed ${
                      revealedSolution
                        ? "border-[#E6E2DA] bg-[#FAF9F6] text-[#1F1E1D]"
                        : "border-[#C8DACF] bg-[#EDF3F0] text-[#1F1E1D]"
                    }`}
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-semibold uppercase ${
                          revealedSolution ? "text-[#6B6860]" : "text-[#3F6351]"
                        }`}
                      >
                        {revealedSolution ? "Musterlösung" : "Exakt gelöst (+5 ♥)"}
                      </span>
                      <span className="rounded-lg border border-[#E6E2DA] bg-white px-2.5 py-0.5 text-xs font-semibold text-[#1F1E1D]">
                        <MathText text={current.displayAnswer} />
                      </span>
                    </div>
                    <MathText text={current.explanation} />
                  </div>

                  <div className="flex items-center justify-end border-t border-[#F0ECE4] pt-4">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B55535]"
                    >
                      <span>
                        {index === questions.length - 1
                          ? "Abschlusstest auswerten"
                          : "Nächste Aufgabe"}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </section>

        <div className="lg:col-span-5">
          <TutorStageSidebar
            trackId={chapter.trackId}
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
