"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coffee,
  Heart,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { useProgress, type RewardDelta } from "@/context/ProgressContext";
import { getTrackLevelLabel, TRACKS } from "@/data/tracks";
import { TUTORS, getTutorDialogsForTopic } from "@/data/tutors";
import { getBondStatus } from "@/lib/bond";
import { getVnClosingImpression } from "@/lib/vnUtils";
import type { TopicData } from "@/types/learning";
import type { StoryClosingVerdict } from "@/types/story";
import { MathText } from "../MathText";
import { TutorAvatar } from "../TutorAvatar";

export interface VnSessionResultData {
  totalSteps: number;
  totalChecks: number;
  solvedChecks: number;
  firstTryChecks: number;
  banterCount: number;
  mistakes?: number;
  bestStreak?: number;
  customVerdict?: StoryClosingVerdict | null;
  rewardDelta: RewardDelta;
}

interface VnSessionSummaryProps {
  topic: TopicData;
  result: VnSessionResultData;
  onReplay: () => void;
}

export function VnSessionSummary({ topic, result, onReplay }: VnSessionSummaryProps) {
  const { state, hydrated, openBondDrawer } = useProgress();
  const track = TRACKS[topic.trackId];
  const levelLabel = getTrackLevelLabel(topic.levelId);
  const activeTutorId = hydrated ? state.activeTutorId : "sora";
  const tutor = TUTORS[activeTutorId];
  const affection = hydrated ? (state.tutorAffection[activeTutorId] ?? 0) : 0;
  const bond = getBondStatus(affection);
  const equippedFrame = hydrated ? state.equippedFrames[activeTutorId] : "crystal";

  const fallbackCompleteLine = getTutorDialogsForTopic(
    activeTutorId,
    topic.bond_level_dialogs
  )[bond.tier].complete;

  const fallbackImpression = getVnClosingImpression({
    tutorId: activeTutorId,
    tutorName: tutor.name,
    bondTier: bond.tier,
    totalChecks: result.totalChecks,
    firstTryChecks: result.firstTryChecks,
    banterCount: result.banterCount,
    fallbackCompleteLine,
  });

  const useCustomVerdict = result.customVerdict && activeTutorId === "sora";
  const impression = useCustomVerdict && result.customVerdict
    ? {
        emotion: result.customVerdict.emotion ?? fallbackImpression.emotion,
        impressionLabel: result.customVerdict.impressionLabel,
        impressionSublabel:
          result.customVerdict.impressionSublabel ?? fallbackImpression.impressionSublabel,
        closingQuote: result.customVerdict.quote,
      }
    : fallbackImpression;

  const hasNewBondScene = result.rewardDelta.newlyUnlockedBondScenes.length > 0;
  const leveledUp = result.rewardDelta.leveledUp;
  const hasAnyBondScene = tutor.bondScenes.length > 0;

  return (
    <div className="mx-auto max-w-4xl">
      <section className="overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white shadow-[0_1px_3px_rgba(31,30,29,0.05)]">
        {/* Quiet Editorial Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0ECE4] bg-[#FDFCFB] px-6 py-3.5 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[#6B6860]">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: track.accentHex }}
            />
            <span>{track.name}</span>
            {levelLabel && (
              <>
                <span className="text-[#D5CFC4]">·</span>
                <span>{levelLabel}</span>
              </>
            )}
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-2.5 py-0.5 text-[11px] font-medium text-[#3F6351]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Tafel-Session abgeschlossen</span>
          </span>
        </div>

        {/* Main Content */}
        <div className="p-6 sm:p-9">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center">
            {/* Tutor Portrait in Fitting Pose */}
            <div className="mx-auto w-52 shrink-0 sm:w-60 lg:mx-0">
              <TutorAvatar
                tutorId={activeTutorId}
                emotion={impression.emotion}
                frame={equippedFrame}
                framed
                animatePose
                className="aspect-square w-full"
              />
            </div>

            {/* Right Editorial Column */}
            <div className="flex-1 space-y-5">
              <div>
                <p className="text-[11px] font-medium tracking-wider text-[#8C877E] uppercase">
                  Abschluss · Main Story
                </p>
                <h1 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#1F1E1D] sm:text-3xl">
                  {topic.storyMeta?.episodeTitle ?? topic.title}
                </h1>
              </div>

              {/* Personal Closing Quote */}
              <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] px-4 py-3.5 text-sm leading-relaxed text-[#1F1E1D]">
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-xs font-semibold" style={{ color: tutor.accentHex }}>
                    {tutor.name}
                  </span>
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F6EAE9] text-[#C26D6A]">
                    <Heart className="h-3 w-3 fill-[#C26D6A]" />
                  </span>
                  {result.rewardDelta.hasTrackBonus && (
                    <span className="rounded-full bg-[#F6EAE9] px-2 py-0.5 text-[10px] font-semibold text-[#9E4F4C]">
                      +20 % Lieblingsgebiet
                    </span>
                  )}
                </div>
                <p>
                  „<MathText text={impression.closingQuote} />“
                </p>
              </div>

              {/* Compact, Qualitative Summary Strip */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E6E2DA] bg-[#FDFCFB] px-4 py-3.5">
                  <div className="text-[11px] font-medium tracking-wide text-[#8C877E] uppercase">
                    {result.totalChecks > 0 ? "Tafel-Checks" : "Tafel-Schritte"}
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-serif text-xl font-semibold text-[#1F1E1D]">
                      {result.totalChecks > 0
                        ? `${result.solvedChecks} von ${result.totalChecks} gelöst`
                        : `${result.totalSteps} von ${result.totalSteps} Szenen`}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#6B6860]">
                    {result.totalChecks > 0 && result.firstTryChecks === result.totalChecks
                      ? "Alle direkt auf Anhieb getroffen"
                      : result.banterCount > 0
                        ? `${result.banterCount} gemeinsame Dialog-Momente`
                        : "Alle Kernschritte an der Tafel gesichert"}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E2C9C8] bg-[#FBF4F3] px-4 py-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-[#9E4F4C] uppercase">
                    <Heart className="h-3 w-3 fill-[#C26D6A] text-[#C26D6A]" />
                    <span>Bindung</span>
                  </div>
                  <div className="mt-1 font-serif text-xl font-semibold text-[#1F1E1D]">
                    {impression.impressionLabel}
                  </div>
                  <p className="mt-0.5 text-xs text-[#8A5A58]">
                    Rang {bond.level} · {bond.title}
                  </p>
                </div>
              </div>

              {/* Subtle Bond-Up / New 1-on-1 Pause Unlock Notice */}
              {(leveledUp || hasNewBondScene) && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2C9C8] bg-[#F6EAE9]/65 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#9E4F4C] sm:text-sm">
                    <Sparkles className="h-4 w-4 shrink-0 text-[#C26D6A]" />
                    <span>
                      {hasNewBondScene
                        ? `Neue 1-on-1 Pause freigeschaltet: „${result.rewardDelta.newlyUnlockedBondScenes[0].title}“`
                        : `Bindung vertieft – jetzt Rang ${result.rewardDelta.newBond.level} (${result.rewardDelta.newBond.title})`}
                    </span>
                  </div>
                  {hasAnyBondScene && (
                    <button
                      type="button"
                      onClick={() => openBondDrawer(activeTutorId)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8B4B2] bg-white px-3 py-1.5 text-xs font-medium text-[#9E4F4C] transition-colors hover:bg-[#FAF9F6]"
                    >
                      <Coffee className="h-3.5 w-3.5" />
                      <span>1-on-1 Pause öffnen</span>
                    </button>
                  )}
                </div>
              )}

              {/* Clear Next Side-Quest CTA + Back to Lesson */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Link
                  href={`/gebiet/${topic.trackId}/${topic.id}/quiz`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#B55535]"
                >
                  <span>Side-Quest: Blitz-Abfrage</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href={`/gebiet/${topic.trackId}/${topic.id}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#1F1E1D] transition-colors hover:border-[#D5CFC4]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Zurück zur Lektion</span>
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
      </section>
    </div>
  );
}
