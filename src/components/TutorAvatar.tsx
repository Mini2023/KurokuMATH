"use client";

import React, { useEffect, useRef, useState } from "react";
import { TUTORS } from "@/data/tutors";
import {
  getAvailableTutorSpriteUrls,
  getTutorReferenceSprite,
  getTutorSprite,
} from "@/lib/tutorSprites";
import type { FrameId, StagePosition, TutorEmotion, TutorId } from "@/types/learning";

/**
 * Preloads only the actually existing transparent WebP sprites for a tutor
 * so pose transitions inside Visual Novel and 1-on-1 Bond Scenes never flicker
 * AND never trigger 404 console errors for upcoming ComfyUI emotion slots.
 */
export function usePreloadTutorPoses(tutorId: TutorId) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const urls = getAvailableTutorSpriteUrls(tutorId);
    const imgs: HTMLImageElement[] = urls.map((src) => {
      const img = new window.Image();
      img.src = src;
      return img;
    });
    return () => {
      imgs.length = 0;
    };
  }, [tutorId]);
}

interface TutorAvatarProps {
  tutorId: TutorId;
  emotion?: TutorEmotion;
  /** Optional stage position / pose slot (`lean_desk`, `sit_desk`) with zero-404 fallback */
  pose?: StagePosition;
  frame?: FrameId;
  className?: string;
  imgClassName?: string;
  alt?: string;
  framed?: boolean;
  /** Enables smooth crossfade + subtle bounce when switching poses */
  animatePose?: boolean;
}

export function getFrameClasses(
  frame: FrameId,
  tutorId: TutorId
): {
  wrapper: string;
  style?: React.CSSProperties;
  badgeText?: string;
  badgeClass?: string;
} {
  const accent = TUTORS[tutorId].accentHex;

  switch (frame) {
    case "prism":
      return {
        wrapper: "border shadow-[0_1px_3px_rgba(31,30,29,0.06)]",
        style: { borderColor: `${accent}70` },
        badgeText: "Prism",
        badgeClass: "bg-white/95 text-[#1F1E1D] border-[#E6E2DA]",
      };
    case "sakura":
      return {
        wrapper: "border border-[#C26D6A]/55 shadow-[0_1px_3px_rgba(194,109,106,0.12)]",
        badgeText: "Sakura",
        badgeClass: "bg-[#F6EAE9] text-[#9E4F4C] border-[#DFC0BE]",
      };
    case "academy_gold":
      return {
        wrapper: "border border-[#C28432]/65 shadow-[0_1px_3px_rgba(194,132,50,0.14)]",
        badgeText: "Gold",
        badgeClass: "bg-[#FAF3E6] text-[#8F5E1B] border-[#E5CFA7]",
      };
    case "crystal":
    default:
      return {
        wrapper: "border border-[#E6E2DA]",
      };
  }
}

/**
 * Displays the resolved transparent WebP pose via `getTutorSprite(tutorId, emotion)`.
 * Supports all 9 `TutorEmotion` slots with automatic zero-404 fallback to existing
 * base sprites, keeping `reference.jpg` solely as a last-resort `onError` safety net.
 */
export function TutorAvatar({
  tutorId,
  emotion = "neutral",
  pose,
  frame = "crystal",
  className = "",
  imgClassName = "",
  alt,
  framed = false,
  animatePose = false,
}: TutorAvatarProps) {
  const primarySrc = getTutorSprite(tutorId, emotion, pose);
  const safetyFallbackSrc = getTutorReferenceSprite(tutorId);

  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const usingSafetyNet = failedSrc === primarySrc;
  const currentSrc = usingSafetyNet ? safetyFallbackSrc : primarySrc;

  // Track previous pose sprite briefly for smooth fade + bounce crossfade
  const [prevSrc, setPrevSrc] = useState<string | null>(null);
  const [poseKey, setPoseKey] = useState(0);
  const lastSrcRef = useRef(currentSrc);

  useEffect(() => {
    if (lastSrcRef.current === currentSrc) return;
    if (animatePose) {
      setPrevSrc(lastSrcRef.current);
      setPoseKey((k) => k + 1);
      lastSrcRef.current = currentSrc;
      const timer = setTimeout(() => setPrevSrc(null), 320);
      return () => clearTimeout(timer);
    }
    lastSrcRef.current = currentSrc;
    setPrevSrc(null);
  }, [currentSrc, animatePose]);

  const tutorName = TUTORS[tutorId].name;
  const frameVisual = framed ? getFrameClasses(frame, tutorId) : null;

  const handleError = () => {
    if (!usingSafetyNet) {
      setFailedSrc(primarySrc);
    }
  };

  const renderAnimatedSprites = (baseImgClass: string) => (
    <>
      {animatePose && prevSrc && (
        <img
          src={prevSrc}
          alt=""
          aria-hidden="true"
          className={`animate-pose-out pointer-events-none absolute inset-0 z-10 h-full w-full object-contain object-bottom ${imgClassName}`}
        />
      )}
      <img
        key={animatePose ? `${currentSrc}-${poseKey}` : currentSrc}
        src={currentSrc}
        alt={alt ?? `${tutorName} (${emotion})`}
        onError={handleError}
        className={`${baseImgClass} ${animatePose && poseKey > 0 ? "animate-pose-in" : ""} ${imgClassName}`}
      />
    </>
  );

  if (framed && frameVisual) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl bg-[#FAF9F6] transition-colors duration-200 ${frameVisual.wrapper} ${className}`}
        style={frameVisual.style}
      >
        {renderAnimatedSprites(
          "relative z-10 h-full w-full object-contain object-bottom transition-all duration-300"
        )}
        {frameVisual.badgeText && (
          <span
            className={`pointer-events-none absolute top-2 right-2 z-20 rounded-full border px-2 py-0.5 text-[10px] font-medium ${frameVisual.badgeClass}`}
          >
            {frameVisual.badgeText}
          </span>
        )}
      </div>
    );
  }

  if (animatePose) {
    return (
      <div className={`relative ${className}`}>
        {renderAnimatedSprites(
          "relative z-10 h-full w-full object-contain object-bottom select-none"
        )}
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt ?? `${tutorName} (${emotion})`}
      onError={handleError}
      className={`object-contain object-bottom transition-all duration-300 ${imgClassName} ${className}`}
    />
  );
}
