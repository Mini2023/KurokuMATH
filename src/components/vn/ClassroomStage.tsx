"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, CheckCircle2 } from "lucide-react";
import type { BondTier, StagePosition, TutorEmotion, TutorId } from "@/types/learning";
import type { StoryReactionBeat } from "@/types/story";
import { TutorInteractivePortrait } from "./TutorInteractivePortrait";

interface ClassroomStageProps {
  backHref: string;
  backLabel: string;
  trackName: string;
  levelLabel: string | null;
  accentHex: string;
  episodeTitle: string;
  boardTitle: string;
  progressLabel: string;
  progressPercent: number;
  reactionBeat: StoryReactionBeat | null;

  /** Active tutor & dynamic camera/stage state */
  tutorId: TutorId;
  emotion: TutorEmotion;
  stagePosition: StagePosition;
  bondTier: BondTier;
  heartWhisperKey: number;
  resetKey: string | number;

  /** Visual reaction juice triggers */
  boardShakeKey: number;
  boardHighlightKey: number;
  tutorShakeKey: number;
  tutorGlowKey: number;

  /** True when the current node has an active board interaction (quiz / math_input / bug_hunt) */
  hasActiveInteraction: boolean;
  /** True when the current node modifies or emphasizes whiteboard content */
  hasBoardFocus: boolean;

  /** Mounted Academy Whiteboard body (persistent KaTeX lines + active inline interaction) */
  boardContent: React.ReactNode;
  /** Floating Bottom Dialogue Box interior */
  dialogueContent: React.ReactNode;
  /** Optional modal overlays (e.g. Dialog-Log) */
  overlay?: React.ReactNode;
}

/**
 * Full-screen calm anime classroom Visual Novel stage (`Option B`).
 * Pure CSS + inline SVG room architecture (warm cream wall `#F6F3EC`, sunlit
 * left classroom window with gentle daylight beams, wooden-framed ivory
 * whiteboard with marker ledge, free-standing tutor with smooth camera/pose
 * transitions, darker wooden desk silhouette, and floating translucent
 * bottom dialogue box).
 */
export function ClassroomStage({
  backHref,
  backLabel,
  trackName,
  levelLabel,
  accentHex,
  episodeTitle,
  boardTitle,
  progressLabel,
  progressPercent,
  reactionBeat,
  tutorId,
  emotion,
  stagePosition,
  bondTier,
  heartWhisperKey,
  resetKey,
  boardShakeKey,
  boardHighlightKey,
  tutorShakeKey,
  tutorGlowKey,
  hasActiveInteraction,
  hasBoardFocus,
  boardContent,
  dialogueContent,
  overlay,
}: ClassroomStageProps) {
  const [boardShaking, setBoardShaking] = useState(false);
  const [boardGlowing, setBoardGlowing] = useState(false);

  // Prevent outer document double-scrollbars while the full-viewport classroom stage is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Trigger crisp whiteboard shake on wrong answer / board error
  useEffect(() => {
    if (boardShakeKey <= 0) return;
    setBoardShaking(false);
    const raf = requestAnimationFrame(() => setBoardShaking(true));
    const timer = setTimeout(() => setBoardShaking(false), 380);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [boardShakeKey]);

  // Trigger soft luminous highlight around the whiteboard on correct answer
  useEffect(() => {
    if (boardHighlightKey <= 0) return;
    setBoardGlowing(false);
    const raf = requestAnimationFrame(() => setBoardGlowing(true));
    const timer = setTimeout(() => setBoardGlowing(false), 880);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [boardHighlightKey]);

  const isCloseUp = stagePosition === "close_up";
  const isPureBanterCenter =
    !hasActiveInteraction &&
    (stagePosition === "center" || (isCloseUp && !hasBoardFocus));

  const tutorCameraStyle = getDesktopTutorCameraStyle(
    stagePosition,
    hasActiveInteraction || hasBoardFocus
  );

  const mobileTutorScaleClass = isCloseUp
    ? "scale-[1.18] translate-y-3"
    : stagePosition === "lean_desk"
      ? "scale-[1.08] translate-y-2 -rotate-1"
      : stagePosition === "sit_desk"
        ? "scale-[1.02] translate-y-5"
        : "scale-100 translate-y-0";

  return (
    <div
      data-stage-position={stagePosition}
      className="fixed inset-x-0 top-[61px] bottom-0 z-20 flex flex-col overflow-x-hidden overflow-y-auto bg-[#F6F3EC] md:overflow-hidden [@media(max-height:580px)]:overflow-y-auto"
    >
      {/* =================================================================== */}
      {/* Layer 0: Pure CSS/SVG Calm Anime Classroom Background               */}
      {/* =================================================================== */}
      <ClassroomRoomBackdrop isCloseUp={isCloseUp} />

      {/* =================================================================== */}
      {/* Layer 1: Compact Translucent Top Classroom HUD                      */}
      {/* =================================================================== */}
      <header className="relative z-30 shrink-0 border-b border-[#E4DDD1]/80 bg-[#FAF8F3]/82 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-6 lg:px-10">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              href={backHref}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E2DBD0] bg-white/90 px-2.5 py-1 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#C96442]/45 hover:text-[#1F1E1D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{backLabel}</span>
            </Link>

            <span className="hidden h-3.5 w-px bg-[#DFD8CC] sm:inline-block" />

            <div className="flex min-w-0 items-center gap-2">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: accentHex }}
              />
              <span className="hidden shrink-0 text-[11px] font-medium text-[#8C877E] md:inline">
                {trackName}
                {levelLabel ? ` · ${levelLabel}` : ""}
              </span>
              <span className="hidden text-[#D5CFC4] md:inline">/</span>
              <h1 className="truncate font-serif text-sm font-semibold text-[#1F1E1D] sm:text-base">
                {episodeTitle}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            {reactionBeat && (
              <span
                key={reactionBeat.id}
                className={`animate-reaction-beat inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                  reactionBeat.kind === "success"
                    ? "border-[#BBD5C6] bg-[#EDF3F0] text-[#3F6351]"
                    : "border-[#E5C1B5] bg-[#FDF3EF] text-[#B55535]"
                }`}
              >
                {reactionBeat.kind === "success" ? (
                  <CheckCircle2 className="h-3 w-3" />
                ) : (
                  <AlertCircle className="h-3 w-3" />
                )}
                <span>{reactionBeat.label}</span>
              </span>
            )}

            <span className="rounded-full border border-[#E4DDD1] bg-white/85 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#6B6860]">
              {progressLabel}
            </span>
          </div>
        </div>

        {/* Hairline Classroom Session Progress Rail */}
        <div className="h-[3px] w-full bg-[#EAE4D9]/85">
          <div
            className="h-full transition-all duration-500 ease-out"
            style={{
              width: `${Math.max(4, Math.min(100, progressPercent))}%`,
              backgroundColor: accentHex,
            }}
          />
        </div>
      </header>

      {/* =================================================================== */}
      {/* Layer 2–4: Main Classroom Space (Whiteboard + Free-Standing Tutor)  */}
      {/* =================================================================== */}
      <div className="relative flex flex-1 flex-col md:min-h-0">
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-3 pt-3 sm:px-6 md:min-h-0 md:pt-0 lg:px-10">
          {/* --------------------------------------------------------------- */}
          {/* Mounted Warm-Ivory Classroom Whiteboard with Fine Wood Frame    */}
          {/* --------------------------------------------------------------- */}
          <div
            className={`relative z-10 flex w-full flex-col transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:absolute md:top-3.5 md:bottom-[208px] md:left-6 md:max-h-[620px] md:w-[60%] lg:top-4 lg:bottom-[210px] lg:left-[6%] lg:w-[60%] xl:left-[7%] xl:w-[59%] ${
              isPureBanterCenter
                ? "md:pointer-events-none md:scale-[0.98] md:opacity-35"
                : "md:scale-100 md:opacity-100"
            }`}
          >
            <div
              className={`flex max-h-[46vh] flex-col overflow-hidden rounded-2xl border-[6px] bg-[#FDFCF9] ring-1 transition-colors duration-300 md:h-full md:max-h-none ${
                boardShaking
                  ? "animate-board-shake border-[#C96442]/80 ring-[#C96442]/45 shadow-[0_14px_34px_rgba(201,100,66,0.14)]"
                  : boardGlowing
                    ? "animate-stage-highlight border-[#8EB69F] ring-[#6F9E84]/45"
                    : "border-[#D5C2A6] ring-[#BEA686]/65 shadow-[0_14px_34px_rgba(31,30,29,0.09),0_2px_6px_rgba(31,30,29,0.04)]"
              }`}
            >
              {/* Crisp Whiteboard Header Bar */}
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#EAE4D8] bg-[#FAF8F3]/95 px-4 py-2.5 sm:px-5">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: accentHex }}
                  />
                  <span className="shrink-0 text-[10px] font-semibold tracking-wider text-[#8C877E] uppercase">
                    Akademie-Tafel
                  </span>
                  <span className="text-[#D5CFC4]">|</span>
                  <h2 className="truncate font-serif text-sm font-semibold text-[#1F1E1D] sm:text-base">
                    {boardTitle}
                  </h2>
                </div>

                <span className="hidden rounded-full border border-[#E6E0D6] bg-white px-2 py-0.5 text-[10px] font-medium text-[#8C877E] sm:inline-block">
                  {trackName}
                  {levelLabel ? ` · ${levelLabel}` : ""}
                </span>
              </div>

              {/* Persistent KaTeX Derivation & Interactive Board Surface */}
              <div className="whiteboard-surface classroom-scroll flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
                {boardContent}
              </div>
            </div>

            {/* Subtle Wooden Marker Tray / Ablage below the Whiteboard Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative mx-6 flex h-3 items-center justify-between rounded-b-lg border-x border-b border-[#A78B67]/65 bg-gradient-to-b from-[#CCB492] via-[#BC9F7B] to-[#A98B66] px-5 shadow-[0_5px_12px_rgba(31,30,29,0.14)]"
            >
              {/* Minimalist colored whiteboard markers resting on the tray */}
              <div className="flex items-center gap-2.5 -translate-y-[2px]">
                <span className="h-[5px] w-9 rounded-full bg-[#C96442] shadow-[0_1px_1px_rgba(31,30,29,0.2)]" />
                <span className="h-[5px] w-8 rounded-full bg-[#4A6B82] shadow-[0_1px_1px_rgba(31,30,29,0.2)]" />
                <span className="h-[5px] w-7 rounded-full bg-[#3D3A36] shadow-[0_1px_1px_rgba(31,30,29,0.2)]" />
              </div>

              {/* Tiny felt whiteboard eraser block */}
              <div className="flex h-[7px] w-11 -translate-y-[2px] flex-col overflow-hidden rounded-[2px] shadow-[0_1px_2px_rgba(31,30,29,0.22)]">
                <span className="h-[4px] w-full bg-[#E5DDD0]" />
                <span className="h-[3px] w-full bg-[#49433D]" />
              </div>
            </div>
          </div>

          {/* --------------------------------------------------------------- */}
          {/* Free-Standing Tutor Sprite (Desktop / Laptop Camera Layer)      */}
          {/* --------------------------------------------------------------- */}
          <div
            style={tutorCameraStyle}
            className="pointer-events-none absolute bottom-[40px] z-20 hidden h-[clamp(340px,66vh,640px)] w-[clamp(340px,66vh,640px)] max-w-[44vw] origin-bottom transition-[left,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform md:block lg:bottom-[44px]"
          >
            <TutorInteractivePortrait
              tutorId={tutorId}
              emotion={emotion}
              pose={stagePosition}
              bondTier={bondTier}
              heartWhisperKey={heartWhisperKey}
              reactionShakeKey={tutorShakeKey}
              reactionGlowKey={tutorGlowKey}
              resetKey={resetKey}
              showNameBadge={false}
              freeStanding
              sizeClassName="h-full w-full"
            />
          </div>

          {/* --------------------------------------------------------------- */}
          {/* Compact Free-Standing Tutor Strip (Mobile < md)                 */}
          {/* --------------------------------------------------------------- */}
          <div className="relative z-20 mx-auto mt-2 flex h-[205px] w-full max-w-[270px] items-end justify-center overflow-visible md:hidden">
            <div
              className={`h-[225px] w-[225px] origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileTutorScaleClass}`}
            >
              <TutorInteractivePortrait
                tutorId={tutorId}
                emotion={emotion}
                pose={stagePosition}
                bondTier={bondTier}
                heartWhisperKey={heartWhisperKey}
                reactionShakeKey={tutorShakeKey}
                reactionGlowKey={tutorGlowKey}
                resetKey={resetKey}
                showNameBadge={false}
                freeStanding
                sizeClassName="h-full w-full"
              />
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* Layer 5: Subtle Darker Wooden Desk Silhouette (Pult-Silhouette)   */}
        {/* ================================================================= */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-[25] -mt-6 h-[76px] w-full shrink-0 select-none md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:h-[88px] lg:h-[94px]"
        >
          {/* Perspective wooden desk top bevel */}
          <div className="h-3.5 w-full border-t border-[#C4A682]/80 bg-gradient-to-b from-[#A3815D] via-[#8D6C4A] to-[#74563A] shadow-[0_-8px_22px_rgba(31,30,29,0.12)]" />
          {/* Darker walnut desk front apron with whisper-subtle wood tone */}
          <div className="relative h-full w-full bg-gradient-to-b from-[#5E4531] via-[#4A3525] to-[#3A291C]">
            <div className="absolute inset-x-0 top-0 h-px bg-[#2D1F15]/45" />
            {/* Quiet left/right sunlit rim highlight on desk edge */}
            <div className="absolute top-0 left-0 h-6 w-[30%] bg-gradient-to-r from-[#FFF5DF]/10 to-transparent" />
          </div>
        </div>

        {/* ================================================================= */}
        {/* Layer 6: Floating Semi-Transparent Bottom Dialogue Box            */}
        {/* ================================================================= */}
        <div className="relative z-30 -mt-14 w-full shrink-0 px-3 pb-3 sm:px-5 sm:pb-4 md:pointer-events-none md:absolute md:inset-x-0 md:bottom-0 md:mt-0">
          <div className="pointer-events-auto mx-auto w-full max-w-4xl rounded-2xl border border-[#E2DBD0]/95 bg-[#FDFCFB]/92 px-4 py-3.5 shadow-[0_12px_36px_rgba(31,30,29,0.13),0_2px_6px_rgba(31,30,29,0.05)] backdrop-blur-md sm:px-6 sm:py-4">
            {dialogueContent}
          </div>
        </div>
      </div>

      {overlay}
    </div>
  );
}

/**
 * Computes smooth GPU-accelerated camera placement & scale for each `StagePosition`
 * on desktop/laptop screens (`md+`).
 */
function getDesktopTutorCameraStyle(
  stagePosition: StagePosition,
  keepBoardClear: boolean
): React.CSSProperties {
  switch (stagePosition) {
    case "center":
      return {
        left: keepBoardClear ? "80%" : "50%",
        transform: "translateX(-50%) translateY(0%) scale(1.06)",
      };

    case "close_up":
      return {
        // Stay right beside the whiteboard when formulas/inputs are active,
        // or glide to dramatic center-stage close-up during pure banter/blush beats.
        left: keepBoardClear ? "80.5%" : "50%",
        transform: "translateX(-50%) translateY(9%) scale(1.28)",
      };

    case "lean_desk":
      return {
        left: "79%",
        transform: "translateX(-50%) translateY(5%) scale(1.11) rotate(-1.2deg)",
      };

    case "sit_desk":
      return {
        left: "78%",
        transform: "translateX(-50%) translateY(15%) scale(1.03)",
      };

    case "right":
    default:
      return {
        left: "81.5%",
        transform: "translateX(-50%) translateY(0%) scale(1)",
      };
  }
}

/**
 * Pure CSS + SVG sunlit Japanese anime classroom architecture.
 * Zero external image dependencies, ultra-calm contrast so KaTeX stays crisp.
 */
function ClassroomRoomBackdrop({ isCloseUp }: { isCloseUp: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden select-none transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isCloseUp ? "scale-[1.035]" : "scale-100"
      }`}
    >
      {/* Warm cream plaster wall (#F6F3EC) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F9F6F0] via-[#F6F3EC] to-[#EFEAE0]" />

      {/* Subtle upper ceiling cornice molding */}
      <div className="absolute inset-x-0 top-[14px] h-px bg-[#E5DEC9]/80" />
      <div className="absolute inset-x-0 top-[18px] h-[2px] bg-[#ECE6D8]/70" />

      {/* Calm lower classroom wainscoting & wooden chair rail */}
      <div className="absolute inset-x-0 bottom-[74px] h-[24%] border-t border-[#DED4C2] bg-gradient-to-b from-[#ECE4D6]/80 via-[#E7DEC9]/75 to-[#DFD4BF]/85 md:bottom-[86px]">
        <div className="h-[5px] w-full border-b border-[#D6C9B4] bg-[#EFE8DA]/90" />
        {/* Whisper-thin vertical paneling lines */}
        <div
          className="h-full w-full opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(168, 152, 128, 0.22) 1px, transparent 1px)",
            backgroundSize: "96px 100%",
          }}
        />
      </div>

      {/* Left Sunlit Classroom Window (SVG) */}
      <div className="absolute top-[20px] bottom-[92px] left-0 w-[26%] max-w-[330px] min-w-[115px] opacity-90 sm:opacity-95">
        <svg
          viewBox="0 0 260 560"
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="classroomSkyGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFDF7" />
              <stop offset="48%" stopColor="#EFF5F8" />
              <stop offset="100%" stopColor="#FAF6EB" />
            </linearGradient>
            <radialGradient id="windowSunGlow" cx="18%" cy="14%" r="72%">
              <stop offset="0%" stopColor="#FFF6DA" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#FFF9E8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FFFDF7" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="woodFrameGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#DFD2BE" />
              <stop offset="100%" stopColor="#CEBC9F" />
            </linearGradient>
          </defs>

          {/* Outer warm birch window frame */}
          <rect x="0" y="18" width="206" height="444" rx="3" fill="url(#woodFrameGrad)" />

          {/* Sunlit window glass area */}
          <rect x="0" y="28" width="194" height="422" fill="url(#classroomSkyGrad)" />
          <rect x="0" y="28" width="194" height="422" fill="url(#windowSunGlow)" />

          {/* Whisper-faint soft distant clouds & serene sage foliage hint */}
          <ellipse cx="78" cy="148" rx="64" ry="18" fill="#FFFFFF" fillOpacity="0.7" />
          <ellipse cx="145" cy="192" rx="44" ry="13" fill="#FFFFFF" fillOpacity="0.55" />
          <path
            d="M0 402 Q42 384 86 396 T194 388 L194 450 L0 450 Z"
            fill="#9EB3A3"
            fillOpacity="0.16"
          />

          {/* Subtle diagonal glass reflection */}
          <polygon
            points="16,28 58,28 0,165 0,98"
            fill="#FFFFFF"
            fillOpacity="0.45"
          />
          <polygon
            points="92,28 118,28 24,250 0,250"
            fill="#FFFFFF"
            fillOpacity="0.25"
          />

          {/* Japanese school window mullions & transom */}
          <rect x="0" y="128" width="196" height="10" fill="#DACBB5" />
          <rect x="0" y="137" width="196" height="2" fill="#C4B196" fillOpacity="0.6" />
          <rect x="92" y="28" width="9" height="422" fill="#DACBB5" />
          <rect x="101" y="28" width="2" height="422" fill="#C4B196" fillOpacity="0.45" />
          <rect x="0" y="290" width="196" height="6" fill="#DFD2BE" />

          {/* Subtle vertical frame shadow on wall */}
          <rect x="206" y="24" width="10" height="440" fill="#C9B99F" fillOpacity="0.18" />

          {/* Warm wooden window sill ledge */}
          <rect x="0" y="458" width="220" height="13" rx="2" fill="#D2BFA2" />
          <rect x="0" y="471" width="218" height="4" fill="#B69F7F" fillOpacity="0.45" />
        </svg>
      </div>

      {/* Gentle diagonal afternoon sunlight shafts sweeping softly across the wall */}
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="sunShaftPrimary" x1="0" y1="0" x2="0.85" y2="0.85">
            <stop offset="0%" stopColor="#FFF7DE" stopOpacity="0.44" />
            <stop offset="48%" stopColor="#FFF9E7" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FFF9E7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sunShaftSecondary" x1="0" y1="0" x2="0.9" y2="0.8">
            <stop offset="0%" stopColor="#FFF6D6" stopOpacity="0.32" />
            <stop offset="52%" stopColor="#FFF8E2" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#FFF8E2" stopOpacity="0" />
          </linearGradient>
        </defs>

        <polygon points="0,45 270,45 780,680 340,680" fill="url(#sunShaftPrimary)" />
        <polygon points="0,245 215,245 540,740 120,740" fill="url(#sunShaftSecondary)" />
      </svg>

      {/* Ultra-minimalist classroom wall clock on upper right wall (desktop only) */}
      <div className="absolute top-6 right-[8%] hidden opacity-65 lg:block">
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
          <circle
            cx="28"
            cy="28"
            r="24"
            fill="#FAF8F3"
            stroke="#D6CBB8"
            strokeWidth="2.5"
          />
          <circle cx="28" cy="28" r="20.5" stroke="#EAE3D5" strokeWidth="1" />
          {/* Quiet cardinal ticks */}
          <line x1="28" y1="9" x2="28" y2="12.5" stroke="#B7AEA0" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="28" y1="43.5" x2="28" y2="47" stroke="#B7AEA0" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="9" y1="28" x2="12.5" y2="28" stroke="#B7AEA0" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="43.5" y1="28" x2="47" y2="28" stroke="#B7AEA0" strokeWidth="1.5" strokeLinecap="round" />
          {/* Calm after-school hands (~15:40) */}
          <line x1="28" y1="28" x2="38" y2="30.5" stroke="#8C8478" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="28" y1="28" x2="18.5" y2="34.5" stroke="#A39A8E" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="28" cy="28" r="2" fill="#C96442" fillOpacity="0.65" />
        </svg>
      </div>
    </div>
  );
}
