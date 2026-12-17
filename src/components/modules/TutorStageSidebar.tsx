"use client";

import React from "react";
import { Heart } from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { TUTORS, isTutorSpecialtyTrack } from "@/data/tutors";
import type { TrackId, TutorEmotion } from "@/types/learning";
import { AffectionBar } from "../AffectionBar";
import { MathText } from "../MathText";
import { TutorAvatar } from "../TutorAvatar";

export interface HeartBurstEvent {
  id: number;
  amount: number;
}

interface TutorStageSidebarProps {
  trackId: TrackId;
  emotion: TutorEmotion;
  speech: string;
  speechKey: number;
  heartBurst: HeartBurstEvent | null;
  affectionGlowing: boolean;
  extraBadge?: React.ReactNode;
}

/**
 * Minimalized warm editorial Tutor sidebar for Quiz, Calc, Bug-Hunt, Speed-Drill & Exam:
 * 1. Cleanly cut-out active Tutor Avatar with dynamic pose & floating +♥ burst
 * 2. Compact warm speech bubble with name + current line
 * 3. Slim minimal dusty-rose Affection bar at the bottom
 */
export function TutorStageSidebar({
  trackId,
  emotion,
  speech,
  speechKey,
  heartBurst,
  affectionGlowing,
  extraBadge,
}: TutorStageSidebarProps) {
  const { state, hydrated } = useProgress();
  const activeTutorId = hydrated ? state.activeTutorId : "sora";
  const tutor = TUTORS[activeTutorId];
  const affection = hydrated ? (state.tutorAffection[activeTutorId] ?? 0) : 0;
  const hasBonus = isTutorSpecialtyTrack(activeTutorId, trackId);

  return (
    <aside className="relative flex flex-col gap-3.5 rounded-2xl border border-[#E6E2DA] bg-white p-5 shadow-[0_1px_2px_rgba(31,30,29,0.04)] lg:sticky lg:top-24">
      {/* 1. Cleanly cut-out Tutor Avatar on subtle warm paper backing */}
      <div className="relative mx-auto w-full max-w-[230px] rounded-xl bg-[#FAF9F6] px-2 pt-2">
        {heartBurst && (
          <div
            key={heartBurst.id}
            className="animate-heart-burst pointer-events-none absolute top-3 right-2 z-30 inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-white px-3 py-1 font-mono text-sm font-semibold text-[#C26D6A] shadow-sm"
          >
            <Heart className="h-3.5 w-3.5 fill-[#C26D6A] text-[#C26D6A]" />+{heartBurst.amount} ♥
          </div>
        )}

        {extraBadge && <div className="absolute top-2 left-2 z-20">{extraBadge}</div>}

        <TutorAvatar
          tutorId={activeTutorId}
          emotion={emotion}
          framed={false}
          animatePose
          className="relative z-10 aspect-square w-full"
        />
      </div>

      {/* 2. Compact Editorial Speech Bubble */}
      <div
        key={speechKey}
        className="animate-speech-pop rounded-xl border border-[#E6E2DA] bg-[#FDFCFB] px-4 py-3 text-sm leading-relaxed text-[#1F1E1D]"
      >
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold" style={{ color: tutor.accentHex }}>
            {tutor.name}
          </span>
          {hasBonus && (
            <span className="rounded-full bg-[#F6EAE9] px-1.5 py-0.5 text-[10px] font-semibold text-[#9E4F4C]">
              +20 % Bond
            </span>
          )}
        </div>
        <MathText text={speech} />
      </div>

      {/* 3. Minimalized Slim Affection Bar */}
      <AffectionBar affection={affection} minimal glowing={affectionGlowing} />
    </aside>
  );
}
