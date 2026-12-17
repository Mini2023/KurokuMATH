"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Heart,
  RotateCcw,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { useProgress, type RewardDelta } from "@/context/ProgressContext";
import { MODULE_DESCRIPTORS, MODULE_ORDER } from "@/data/topics";
import { getTrackLevelLabel, TRACKS } from "@/data/tracks";
import { TUTORS, getTutorDialogsForTopic } from "@/data/tutors";
import { CHARACTER_FRAMES, getBondStatus } from "@/lib/bond";
import type { ModuleType, TopicData } from "@/types/learning";
import { AffectionBar } from "../AffectionBar";
import { MathText } from "../MathText";
import { TutorAvatar } from "../TutorAvatar";
import { ModuleIcon } from "./ModuleIcon";

export interface ModuleCompletionSummary {
  earnedXp: number;
  liveAffection: number;
  bonusAffection: number;
  perfectRun: boolean;
  headlineMetricLabel: string;
  headlineMetricValue: string;
  secondaryMetricLabel?: string;
  secondaryMetricValue?: string;
  rewardDelta: RewardDelta;
}

interface ModuleResultCardProps {
  topic: TopicData;
  moduleType: ModuleType;
  summary: ModuleCompletionSummary;
  onReplay: () => void;
}

export function ModuleResultCard({
  topic,
  moduleType,
  summary,
  onReplay,
}: ModuleResultCardProps) {
  const { state, hydrated } = useProgress();
  const track = TRACKS[topic.trackId];
  const levelLabel = getTrackLevelLabel(topic.levelId);
  const modDesc = MODULE_DESCRIPTORS[moduleType];

  const activeTutorId = hydrated ? state.activeTutorId : "sora";
  const tutor = TUTORS[activeTutorId];
  const affection = hydrated ? (state.tutorAffection[activeTutorId] ?? 0) : 0;
  const bond = getBondStatus(affection);
  const equippedFrame = hydrated ? state.equippedFrames[activeTutorId] : "crystal";

  const currentIdx = MODULE_ORDER.indexOf(moduleType);
  const nextModuleType =
    currentIdx >= 0 && currentIdx < MODULE_ORDER.length - 1
      ? MODULE_ORDER[currentIdx + 1]
      : null;

  const totalAffectionEarned = summary.liveAffection + summary.bonusAffection;
  const completeLine = getTutorDialogsForTopic(activeTutorId, topic.bond_level_dialogs)[bond.tier]
    .complete;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="rounded-2xl border border-[#E6E2DA] bg-white p-6 shadow-[0_1px_3px_rgba(31,30,29,0.05)] sm:p-9">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-center">
          {/* Celebratory Tutor */}
          <div className="mx-auto w-52 shrink-0 sm:w-60 lg:mx-0">
            <TutorAvatar
              tutorId={activeTutorId}
              emotion="happy"
              frame={equippedFrame}
              framed
              className="aspect-square w-full"
            />
          </div>

          {/* Right Content */}
          <div className="flex-1 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-3 py-1 text-xs font-medium text-[#3F6351]">
                <Trophy className="h-3.5 w-3.5" />
                Modul abgeschlossen
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-[#6B6860]">
                <ModuleIcon type={moduleType} className="h-3.5 w-3.5" />
                {modDesc.title}
              </span>
              {summary.perfectRun && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E7D5B3] bg-[#FAF3E6] px-2.5 py-1 text-xs font-medium text-[#8F5E1B]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Fehlerfrei (+10 ♥)
                </span>
              )}
              {summary.rewardDelta.hasTrackBonus && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2.5 py-1 text-xs font-medium text-[#9E4F4C]">
                  <Heart className="h-3 w-3 fill-[#C26D6A] text-[#C26D6A]" />
                  +20 % Lieblingsgebiet
                </span>
              )}
            </div>

            <div>
              <h1 className="font-serif text-2xl font-semibold tracking-tight text-[#1F1E1D] sm:text-3xl">
                {topic.title}
              </h1>
              <p className="mt-1 text-sm text-[#8C877E]">
                {track.name}
                {levelLabel ? ` · ${levelLabel}` : ""}
              </p>
            </div>

            {/* Tutor Speech */}
            <div className="rounded-xl border border-[#E6E2DA] bg-[#FDFCFB] px-4 py-3.5 text-sm leading-relaxed text-[#1F1E1D]">
              <div className="mb-1 text-xs font-semibold" style={{ color: tutor.accentHex }}>
                {tutor.name} (Rang {bond.level} · {bond.title}):
              </div>
              <MathText text={completeLine} />
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-3.5">
                <div className="text-[11px] font-medium text-[#8C877E]">
                  {summary.headlineMetricLabel}
                </div>
                <div className="mt-1 font-mono text-2xl font-semibold text-[#1F1E1D]">
                  {summary.headlineMetricValue}
                </div>
                {summary.secondaryMetricLabel && summary.secondaryMetricValue && (
                  <div className="mt-0.5 text-[11px] text-[#6B6860]">
                    {summary.secondaryMetricLabel}: {summary.secondaryMetricValue}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-3.5">
                <div className="flex items-center gap-1 text-[11px] font-medium text-[#8C877E]">
                  <Zap className="h-3.5 w-3.5" />
                  XP erhalten
                </div>
                <div className="mt-1 font-mono text-2xl font-semibold text-[#1F1E1D]">
                  +{summary.earnedXp}
                </div>
                <div className="mt-0.5 text-[11px] text-[#8C877E]">Gesamt: {state.xp} XP</div>
              </div>

              <div className="col-span-2 rounded-xl border border-[#E2C9C8] bg-[#F6EAE9] p-3.5 sm:col-span-1">
                <div className="flex items-center gap-1 text-[11px] font-medium text-[#9E4F4C]">
                  <Heart className="h-3.5 w-3.5 fill-[#C26D6A] text-[#C26D6A]" />
                  Bond-XP
                </div>
                <div className="mt-1 font-mono text-2xl font-semibold text-[#C26D6A]">
                  +{totalAffectionEarned} ♥
                </div>
                <div className="mt-0.5 text-[11px] text-[#9E4F4C]/80">
                  {summary.liveAffection > 0
                    ? `+${summary.liveAffection} live · +${summary.bonusAffection} Bonus`
                    : `+${summary.bonusAffection} Abschluss-Bonus`}
                </div>
              </div>
            </div>

            <AffectionBar affection={affection} glowing />

            {(summary.rewardDelta.leveledUp ||
              summary.rewardDelta.newlyUnlockedBondScenes.length > 0 ||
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
                  {summary.rewardDelta.newlyUnlockedBondScenes.map((scene) => (
                    <span
                      key={scene.id}
                      className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-white px-2.5 py-1 text-xs font-medium text-[#9E4F4C]"
                    >
                      <Heart className="h-3.5 w-3.5 fill-[#C26D6A] text-[#C26D6A]" />
                      1-on-1 Pause: {scene.title}
                    </span>
                  ))}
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

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {nextModuleType && (
                <Link
                  href={`/gebiet/${topic.trackId}/${topic.id}/${nextModuleType}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#B55535]"
                >
                  <ModuleIcon type={nextModuleType} className="h-4 w-4" />
                  <span>Weiter: {MODULE_DESCRIPTORS[nextModuleType].title}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}

              <Link
                href={`/gebiet/${topic.trackId}/${topic.id}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#1F1E1D] transition-colors hover:border-[#D5CFC4]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Modul-Pfad</span>
              </Link>

              <button
                type="button"
                onClick={onReplay}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-3 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Nochmal</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
