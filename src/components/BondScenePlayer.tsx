"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coffee,
  Eye,
  Heart,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { TUTORS } from "@/data/tutors";
import { getBondStatus } from "@/lib/bond";
import { tokenizeForTypewriter } from "@/lib/vnUtils";
import type { BondScene, BondSceneChoice, TutorEmotion } from "@/types/learning";
import { MathText } from "./MathText";
import { TutorAvatar } from "./TutorAvatar";
import { TutorInteractivePortrait } from "./vn/TutorInteractivePortrait";

interface BondScenePlayerProps {
  scene: BondScene;
  previewMode?: boolean;
  onClose: () => void;
}

const MOOD_STAGE_CLASS: Record<NonNullable<BondScene["moodTint"]>, string> = {
  afternoon: "bg-gradient-to-b from-[#FAF3E6] via-[#FAF9F6] to-[#F5EFE4]",
  rain: "bg-gradient-to-b from-[#EFF3F6] via-[#FAF9F6] to-[#F2F1EC]",
  evening: "bg-gradient-to-b from-[#F6EEE0] via-[#FAF6EE] to-[#F1E8D9]",
};

export function BondScenePlayer({
  scene,
  previewMode = false,
  onClose,
}: BondScenePlayerProps) {
  const { state, hydrated, completeBondScene } = useProgress();
  const tutor = TUTORS[scene.tutorId];
  const affection = hydrated ? (state.tutorAffection[scene.tutorId] ?? 0) : 0;
  const bond = getBondStatus(affection);
  const equippedFrame = hydrated ? state.equippedFrames[scene.tutorId] : "crystal";

  const [lineIndex, setLineIndex] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>({});
  const [heartWhisperKey, setHeartWhisperKey] = useState(0);
  const [heartPulseKey, setHeartPulseKey] = useState(0);
  const [heartLit, setHeartLit] = useState(false);
  const [finished, setFinished] = useState(false);
  const [firstTimeCompleted, setFirstTimeCompleted] = useState(false);

  const heartLitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentLine = scene.lines[lineIndex];
  const chosenId = selectedChoices[currentLine.id];
  const chosenOption: BondSceneChoice | undefined = currentLine.choices?.find(
    (c) => c.id === chosenId
  );

  const activeText = chosenOption ? chosenOption.responseText : currentLine.text;
  const activeEmotion: TutorEmotion = chosenOption
    ? chosenOption.responseEmotion
    : currentLine.emotion;

  const tokens = useMemo(() => tokenizeForTypewriter(activeText), [activeText]);
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    setVisibleCount(0);
  }, [activeText, lineIndex]);

  useEffect(() => {
    if (visibleCount >= tokens.length) return;
    const timer = setTimeout(() => {
      setVisibleCount((prev) => Math.min(tokens.length, prev + 1));
    }, 16);
    return () => clearTimeout(timer);
  }, [visibleCount, tokens.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [onClose]);

  useEffect(() => {
    return () => {
      if (heartLitTimerRef.current) clearTimeout(heartLitTimerRef.current);
    };
  }, []);

  const triggerHeartPulse = useCallback(() => {
    const now = Date.now();
    setHeartWhisperKey(now);
    setHeartPulseKey(now);
    setHeartLit(true);
    if (heartLitTimerRef.current) clearTimeout(heartLitTimerRef.current);
    heartLitTimerRef.current = setTimeout(() => setHeartLit(false), 1100);
  }, []);

  const isTyping = visibleCount < tokens.length;
  const displayedText = useMemo(
    () => (isTyping ? tokens.slice(0, visibleCount).join("") : activeText),
    [isTyping, tokens, visibleCount, activeText]
  );

  const skipTypewriter = useCallback(() => {
    setVisibleCount(tokens.length);
  }, [tokens.length]);

  const handleSelectChoice = (choice: BondSceneChoice) => {
    const alreadyPicked = Boolean(selectedChoices[currentLine.id]);
    setSelectedChoices((prev) => ({ ...prev, [currentLine.id]: choice.id }));
    if (!alreadyPicked) {
      triggerHeartPulse();
    }
  };

  const hasUnansweredChoice = Boolean(currentLine.choices?.length && !chosenOption);

  const handleNext = () => {
    if (isTyping) {
      skipTypewriter();
      return;
    }
    if (hasUnansweredChoice) return;

    if (lineIndex < scene.lines.length - 1) {
      setLineIndex((prev) => prev + 1);
      return;
    }

    if (!previewMode) {
      const outcome = completeBondScene(scene.tutorId, scene.id);
      setFirstTimeCompleted(outcome.isFirstTime);
    }
    setFinished(true);
  };

  const handleBack = () => {
    if (lineIndex > 0) {
      setLineIndex((prev) => prev - 1);
    }
  };

  const handleReplay = () => {
    setLineIndex(0);
    setSelectedChoices({});
    setFinished(false);
    setFirstTimeCompleted(false);
  };

  const stageBgClass = MOOD_STAGE_CLASS[scene.moodTint ?? "afternoon"];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#1F1E1D]/45 backdrop-blur-[3px]"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={`1-on-1 Nachhilfe-Pause: ${scene.title}`}
        className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white shadow-2xl"
      >
        {/* Top Atmospheric Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E6E2DA] bg-[#FDFCFB] px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2.5 py-0.5 text-[11px] font-medium text-[#9E4F4C]">
                <Coffee className="h-3 w-3" />
                <span>{scene.settingTag}</span>
              </span>
              {previewMode && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E7D5B3] bg-[#FAF3E6] px-2 py-0.5 text-[10px] font-medium text-[#8F5E1B]">
                  <Eye className="h-3 w-3" />
                  <span>Vorschau · ab Rang {scene.requiredBondLevel}</span>
                </span>
              )}
            </div>
            <h2 className="mt-1 truncate font-serif text-lg font-semibold text-[#1F1E1D] sm:text-xl">
              {scene.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Szene schließen"
            className="shrink-0 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] p-1.5 text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Playable Scene OR Closing Card */}
        {finished ? (
          <div className="overflow-y-auto p-6 sm:p-8">
            <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-left">
              <div className="w-44 shrink-0 sm:w-48">
                <TutorAvatar
                  tutorId={scene.tutorId}
                  emotion="happy"
                  frame={equippedFrame}
                  framed
                  animatePose
                  className="aspect-square w-full"
                />
              </div>

              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-2.5 py-0.5 text-xs font-medium text-[#3F6351]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{previewMode ? "Vorschau beendet" : "Pause erlebt"}</span>
                  </span>
                  {firstTimeCompleted && !previewMode && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2.5 py-0.5 text-xs font-medium text-[#9E4F4C]">
                      <Heart className="h-3 w-3 fill-[#C26D6A] text-[#C26D6A]" />
                      <span>Bindung vertieft</span>
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1F1E1D]">
                    {scene.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#8C877E]">
                    {tutor.name} · {scene.settingTag}
                  </p>
                </div>

                {scene.closingNote && (
                  <div className="rounded-xl border border-[#E7D5B3] bg-[#FAF6EC] px-4 py-3.5 text-left">
                    <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[#8F5E1B] uppercase">
                      <Sparkles className="h-3.5 w-3.5 text-[#B87B28]" />
                      <span>{scene.closingNote.label}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#1F1E1D] sm:text-sm">
                      <MathText text={scene.closingNote.content} />
                    </p>
                  </div>
                )}

                {previewMode && (
                  <p className="text-xs text-[#8C877E]">
                    Erreiche Bond-Rang {scene.requiredBondLevel} mit {tutor.firstName}, um diese
                    1-on-1 Pause dauerhaft freizuschalten und abzuschließen.
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 sm:justify-start">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B55535]"
                  >
                    <span>Zurück zu Tutorinnen &amp; Bonds</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] px-4 py-2.5 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Nochmal erleben</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-y-auto">
            <div
              className={`relative flex min-h-[250px] flex-col items-center justify-end overflow-hidden px-4 pt-6 sm:min-h-[300px] ${stageBgClass}`}
            >
              <TutorInteractivePortrait
                tutorId={scene.tutorId}
                emotion={activeEmotion}
                bondTier={bond.tier}
                heartWhisperKey={heartWhisperKey}
                resetKey={currentLine.id}
                showNameBadge={false}
                sizeClassName="h-[235px] w-[235px] sm:h-[285px] sm:w-[285px]"
              />
            </div>

            <div className="border-t border-[#E6E2DA] bg-[#FDFCFB] px-5 py-5 sm:px-7 sm:py-6">
              {currentLine.narration && !chosenOption && (
                <p className="mb-3 rounded-lg border border-[#EFEAE0] bg-[#FAF9F6] px-3.5 py-2 text-xs leading-relaxed text-[#6B6860] italic">
                  {currentLine.narration}
                </p>
              )}

              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white"
                    style={{ backgroundColor: tutor.accentHex }}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    {tutor.name}
                  </span>

                  <span
                    key={heartPulseKey}
                    aria-hidden="true"
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full border transition-colors duration-500 ${
                      heartLit
                        ? "animate-dialogue-heart border-[#C26D6A]/65 bg-[#F6EAE9] text-[#C26D6A]"
                        : "border-[#EAE2E1] bg-white text-[#D0A5A3]"
                    }`}
                  >
                    <Heart
                      className={`h-3.5 w-3.5 transition-all duration-300 ${
                        heartLit ? "fill-[#C26D6A] text-[#C26D6A]" : "fill-transparent"
                      }`}
                    />
                  </span>
                </div>

                <span className="font-mono text-[11px] text-[#8C877E]">
                  {lineIndex + 1} / {scene.lines.length}
                </span>
              </div>

              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (isTyping) skipTypewriter();
                }}
                onKeyDown={(e) => {
                  if ((e.key === " " || e.key === "Enter") && isTyping) {
                    e.preventDefault();
                    skipTypewriter();
                  }
                }}
                className="min-h-[70px] cursor-pointer rounded-xl border border-[#E6E2DA] bg-white px-4 py-3.5 text-sm leading-relaxed text-[#1F1E1D] transition-colors hover:border-[#D5CFC4] sm:text-base"
              >
                <MathText text={displayedText} />
                {isTyping && (
                  <span className="animate-caret ml-0.5 inline-block h-4 w-0.5 bg-[#C96442] align-middle" />
                )}
              </div>

              {currentLine.choices && currentLine.choices.length > 0 && (
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#6B6860]">
                    <MessageCircle className="h-3.5 w-3.5 text-[#C96442]" />
                    <span>
                      {chosenOption
                        ? "Deine Antwort (du kannst auch die andere Option lesen):"
                        : "Was sagst du?"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {currentLine.choices.map((choice) => {
                      const isPicked = chosenId === choice.id;
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onClick={() => handleSelectChoice(choice)}
                          className={`flex items-center justify-between gap-2.5 rounded-xl border px-4 py-3 text-left text-xs font-medium transition-all sm:text-sm ${
                            isPicked
                              ? "border-[#C96442] bg-[#F7ECE7] text-[#1F1E1D]"
                              : "border-[#E6E2DA] bg-white text-[#1F1E1D] hover:border-[#C96442]/55 hover:bg-[#FAF9F6]"
                          }`}
                        >
                          <span className="min-w-0 flex-1 leading-snug">{choice.label}</span>
                          {choice.toneTag && !isPicked && (
                            <span className="shrink-0 rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2 py-0.5 text-[10px] font-medium text-[#8C877E]">
                              {choice.toneTag}
                            </span>
                          )}
                          {isPicked && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C96442]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F0ECE4] pt-4">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={lineIndex === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Zurück</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {scene.lines.map((l, idx) => (
                    <span
                      key={l.id}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === lineIndex
                          ? "w-5 bg-[#C96442]"
                          : idx < lineIndex
                            ? "w-1.5 bg-[#B8B2A7]"
                            : "w-1.5 bg-[#E6E2DA]"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!isTyping && hasUnansweredChoice}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#C96442] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#B55535] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
                >
                  <span>
                    {isTyping
                      ? "Überspringen"
                      : hasUnansweredChoice
                        ? "Antwort wählen"
                        : lineIndex === scene.lines.length - 1
                          ? "Pause beenden"
                          : "Weiter"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
