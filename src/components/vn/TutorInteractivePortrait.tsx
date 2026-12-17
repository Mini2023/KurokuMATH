"use client";

import React, { useEffect, useRef, useState } from "react";
import { TUTORS } from "@/data/tutors";
import type {
  AvatarTapReaction,
  BondTier,
  StagePosition,
  TutorEmotion,
  TutorId,
} from "@/types/learning";
import { MathText } from "../MathText";
import { TutorAvatar, usePreloadTutorPoses } from "../TutorAvatar";

interface TutorInteractivePortraitProps {
  tutorId: TutorId;
  emotion: TutorEmotion;
  /** Optional stage position / pose slot (`lean_desk`, `sit_desk`) */
  pose?: StagePosition;
  bondTier: BondTier;
  /** Increment whenever affection increases to trigger the subtle fading `+♥` whisper */
  heartWhisperKey: number;
  /** Increment on mistake to trigger a brief gentle sprite shake */
  reactionShakeKey?: number;
  /** Increment on correct answer to trigger a soft warm highlight pulse */
  reactionGlowKey?: number;
  /** Resets any active avatar-click micro-bubble when the scene step changes */
  resetKey?: string | number;
  /** Size class for the inner sprite container */
  sizeClassName?: string;
  /** Optional top-left pill badge (e.g. tutor name) */
  showNameBadge?: boolean;
  /** Adds natural soft room depth drop-shadow for free-standing classroom mode */
  freeStanding?: boolean;
}

export function TutorInteractivePortrait({
  tutorId,
  emotion,
  pose,
  bondTier,
  heartWhisperKey,
  reactionShakeKey = 0,
  reactionGlowKey = 0,
  resetKey,
  sizeClassName = "h-[250px] w-[250px] sm:h-[290px] sm:w-[290px] lg:h-[360px] lg:w-[340px]",
  showNameBadge = true,
  freeStanding = false,
}: TutorInteractivePortraitProps) {
  usePreloadTutorPoses(tutorId);

  const tutor = TUTORS[tutorId];
  const reactions = tutor.avatarTapReactions[bondTier] ?? [];

  const [tapIndex, setTapIndex] = useState(0);
  const [activeReaction, setActiveReaction] = useState<{
    id: number;
    reaction: AvatarTapReaction;
  } | null>(null);
  const [visibleWhisperId, setVisibleWhisperId] = useState<number>(0);
  const [isShaking, setIsShaking] = useState(false);
  const [isGlowing, setIsGlowing] = useState(false);

  const reactionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const whisperTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shakeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const glowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear micro-reaction when moving to a new scene step or switching tutor
  useEffect(() => {
    setActiveReaction(null);
    if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
  }, [resetKey, tutorId]);

  // Show minimal `+♥` whisper briefly when heartWhisperKey increments
  useEffect(() => {
    if (heartWhisperKey <= 0) return;
    setVisibleWhisperId(heartWhisperKey);
    if (whisperTimerRef.current) clearTimeout(whisperTimerRef.current);
    whisperTimerRef.current = setTimeout(() => {
      setVisibleWhisperId(0);
    }, 1200);
  }, [heartWhisperKey]);

  // Brief shake reaction on wrong answer / board error
  useEffect(() => {
    if (reactionShakeKey <= 0) return;
    setIsShaking(false);
    const raf = requestAnimationFrame(() => setIsShaking(true));
    if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
    shakeTimerRef.current = setTimeout(() => setIsShaking(false), 380);
    return () => cancelAnimationFrame(raf);
  }, [reactionShakeKey]);

  // Soft luminous highlight on correct answer
  useEffect(() => {
    if (reactionGlowKey <= 0) return;
    setIsGlowing(false);
    const raf = requestAnimationFrame(() => setIsGlowing(true));
    if (glowTimerRef.current) clearTimeout(glowTimerRef.current);
    glowTimerRef.current = setTimeout(() => setIsGlowing(false), 780);
    return () => cancelAnimationFrame(raf);
  }, [reactionGlowKey]);

  useEffect(() => {
    return () => {
      if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
      if (whisperTimerRef.current) clearTimeout(whisperTimerRef.current);
      if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
      if (glowTimerRef.current) clearTimeout(glowTimerRef.current);
    };
  }, []);

  const handleAvatarTap = () => {
    if (reactions.length === 0) return;
    const chosen = reactions[tapIndex % reactions.length];
    setTapIndex((prev) => prev + 1);
    setActiveReaction({ id: Date.now(), reaction: chosen });

    if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
    reactionTimerRef.current = setTimeout(() => {
      setActiveReaction(null);
    }, 3900);
  };

  const effectiveEmotion: TutorEmotion = activeReaction?.reaction.emotion ?? emotion;

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-end ${
        freeStanding ? "pointer-events-none" : ""
      }`}
    >
      {/* Subtle name label in top-left */}
      {showNameBadge && (
        <div className="pointer-events-none absolute top-3.5 left-3.5 z-20 rounded-full border border-[#E6E2DA] bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#6B6860]">
          {tutor.name}
        </div>
      )}

      {/* Minimalist fading `+♥` whisper next to the tutor */}
      {visibleWhisperId > 0 && (
        <div
          key={visibleWhisperId}
          aria-hidden="true"
          className={`animate-heart-whisper pointer-events-none absolute z-30 inline-flex items-center gap-0.5 font-serif text-lg font-semibold tracking-tight text-[#C26D6A] select-none ${
            freeStanding ? "top-[12%] right-[16%]" : "top-10 right-6"
          }`}
        >
          <span>+♥</span>
        </div>
      )}

      {/* Floating micro-reaction speech bubble when user taps the avatar */}
      {activeReaction && (
        <div
          key={activeReaction.id}
          role="status"
          aria-live="polite"
          className={`animate-micro-bubble pointer-events-auto absolute right-3 left-3 z-30 mx-auto max-w-[265px] rounded-xl border border-[#DFD8CC] bg-white/97 px-3.5 py-2.5 text-center text-xs leading-relaxed text-[#1F1E1D] shadow-[0_8px_24px_rgba(31,30,29,0.11)] ${
            freeStanding ? "top-[4%]" : "top-11"
          }`}
        >
          <MathText text={activeReaction.reaction.text} />
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-r border-b border-[#DFD8CC] bg-white"
          />
        </div>
      )}

      {/* Clickable Avatar Sprite with subtle breathing idle + springy pose transitions */}
      <button
        type="button"
        onClick={handleAvatarTap}
        aria-label={`${tutor.name} antippen für eine kurze Reaktion`}
        title={`${tutor.name} antippen`}
        className={`group pointer-events-auto relative z-10 cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none ${sizeClassName}`}
      >
        <div
          className={`h-full w-full ${isShaking ? "animate-tutor-shake" : ""} ${
            isGlowing ? "animate-tutor-glow" : ""
          }`}
        >
          <div className="animate-tutor-idle h-full w-full">
            <TutorAvatar
              tutorId={tutorId}
              emotion={effectiveEmotion}
              pose={pose}
              framed={false}
              animatePose
              className="h-full w-full"
              imgClassName={
                freeStanding
                  ? "drop-shadow-[0_12px_22px_rgba(45,35,24,0.14)]"
                  : ""
              }
            />
          </div>
        </div>
      </button>
    </div>
  );
}
