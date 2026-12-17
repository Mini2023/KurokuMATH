"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Compass, Heart, Sparkles } from "lucide-react";
import { getModuleKey, useProgress } from "@/context/ProgressContext";
import {
  ALL_TOPICS,
  getTopicsForTrack,
  MODULE_DESCRIPTORS,
  MODULE_ORDER,
} from "@/data/topics";
import {
  getRecommendedTargetForOnboarding,
  getTrackHref,
  ROADMAP_CHAPTERS,
  TRACK_ORDER,
  TRACKS,
} from "@/data/tracks";
import { TUTORS } from "@/data/tutors";
import type { ModuleType, TrackId } from "@/types/learning";
import { TrackIcon } from "./TrackIcon";
import { TutorAvatar } from "./TutorAvatar";

export function DashboardView() {
  const { state, hydrated, openAuthModal } = useProgress();

  const activeTutorId = hydrated ? state.activeTutorId : "sora";
  const activeTutor = TUTORS[activeTutorId];
  const activeBonusTrack = TRACKS[activeTutor.bonusTrackId];
  const recommendedTarget =
    hydrated && state.recommendedStart
      ? getRecommendedTargetForOnboarding(state.recommendedStart)
      : null;

  const totalPlayableModules = ALL_TOPICS.length * MODULE_ORDER.length;
  const completedModulesCount = hydrated
    ? ALL_TOPICS.reduce(
        (sum, topic) =>
          sum +
          MODULE_ORDER.filter((m) => Boolean(state.completedModules[getModuleKey(topic.id, m)]))
            .length,
        0
      )
    : 0;

  let nextTrack: TrackId = "analysis";
  let nextTopic = getTopicsForTrack("analysis")[0];
  let nextMod: ModuleType = "vn";

  // Prefer starting on the gold-standard Stammfunktionen lesson if nothing is started yet
  if (completedModulesCount === 0) {
    const stamm = ALL_TOPICS.find((t) => t.id === "mathe-int-stammfunktionen");
    if (stamm) {
      nextTrack = stamm.trackId;
      nextTopic = stamm;
      nextMod = "vn";
    }
  } else {
    outer: for (const trackId of TRACK_ORDER) {
      for (const topic of getTopicsForTrack(trackId)) {
        for (const mod of MODULE_ORDER) {
          if (!state.completedModules[getModuleKey(topic.id, mod)]) {
            nextTrack = trackId;
            nextTopic = topic;
            nextMod = mod;
            break outer;
          }
        }
      }
    }
  }

  return (
    <div className="space-y-10">
      {/* Calm Editorial Welcome Header */}
      <section className="rounded-2xl border border-[#E6E2DA] bg-white px-6 py-7 shadow-[0_1px_2px_rgba(31,30,29,0.04)] sm:px-8 sm:py-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2.5">
            <p className="text-xs font-medium tracking-wider text-[#8C877E] uppercase">
              ∫ KurokuMATH · Pure Math Lernpfad
            </p>

            <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#1F1E1D] sm:text-4xl">
              Willkommen zurück,{" "}
              <span className="text-[#C96442]">
                {hydrated ? state.profile.displayName : "Mathe-Gast"}
              </span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#6B6860]">
              Wähle ein Mathe-Gebiet und dein gewünschtes Niveau – alle Lektionen, Module und
              Übungen stehen dir jederzeit frei offen.
            </p>

            {/* Quiet Active Tutor + Optional Start-Vorschlag Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={openAuthModal}
                className="inline-flex items-center gap-2 rounded-full border border-[#E6E2DA] bg-[#FAF9F6] py-1 pr-3 pl-1.5 text-xs font-medium text-[#1F1E1D] transition-colors hover:border-[#C96442]/45 hover:bg-white"
              >
                <span className="h-6 w-6 overflow-hidden rounded-full border border-[#E6E2DA] bg-white">
                  <TutorAvatar tutorId={activeTutorId} emotion="happy" className="h-full w-full" />
                </span>
                <span>
                  Tutorin: <strong>{activeTutor.name}</strong>
                </span>
                <span className="inline-flex items-center gap-0.5 rounded-full bg-[#F6EAE9] px-1.5 py-0.5 text-[10px] font-semibold text-[#9E4F4C]">
                  <Heart className="h-2.5 w-2.5 fill-[#C26D6A] text-[#C26D6A]" />
                  +20 % {activeBonusTrack.shortName}
                </span>
                <span className="text-[11px] text-[#8C877E] underline decoration-[#D5CFC4] underline-offset-2">
                  Wechseln
                </span>
              </button>

              {recommendedTarget && (
                <Link
                  href={recommendedTarget.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C7BA] bg-[#F7ECE7]/75 px-3 py-1 text-xs font-medium text-[#A34B2D] transition-colors hover:bg-[#F7ECE7]"
                >
                  <Compass className="h-3.5 w-3.5 text-[#C96442]" />
                  <span>Start-Vorschlag: {recommendedTarget.label}</span>
                </Link>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:shrink-0">
            <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] px-4 py-2.5 text-center">
              <div className="font-mono text-lg font-semibold text-[#1F1E1D]">
                {completedModulesCount}/{totalPlayableModules}
              </div>
              <div className="text-[10px] font-medium tracking-wider text-[#8C877E] uppercase">
                Module fertig
              </div>
            </div>

            {nextTopic && (
              <Link
                href={`/gebiet/${nextTrack}/${nextTopic.id}/${nextMod}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-3.5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(31,30,29,0.08)] transition-colors hover:bg-[#B55535]"
              >
                <span>
                  {completedModulesCount === 0
                    ? `Starten: ${nextTopic.title}`
                    : `Weiter: ${TRACKS[nextTrack].shortName} · ${MODULE_DESCRIPTORS[nextMod].title}`}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Section Title */}
      <div className="space-y-1">
        <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1F1E1D]">
          Deine 5 Mathe-Gebiete
        </h2>
        <p className="text-sm text-[#6B6860]">
          Von kompakten Grundlagen bis zu Quanten-Mathe – klicke ein Gebiet an, um deine Lektion zu
          wählen.
        </p>
      </div>

      {/* Symmetrical 3 + 2 Centered Editorial Card Grid */}
      <section className="flex flex-wrap justify-center gap-5">
        {TRACK_ORDER.map((trackId) => {
          const track = TRACKS[trackId];
          const trackTopics = getTopicsForTrack(trackId);
          const roadmapItems = ROADMAP_CHAPTERS[trackId];
          const totalInTrack = trackTopics.length * MODULE_ORDER.length;
          const doneInTrack = hydrated
            ? trackTopics.reduce(
                (sum, t) =>
                  sum +
                  MODULE_ORDER.filter((m) =>
                    Boolean(state.completedModules[getModuleKey(t.id, m)])
                  ).length,
                0
              )
            : 0;
          const progressPct =
            totalInTrack > 0 ? Math.round((doneInTrack / totalInTrack) * 100) : 0;

          const isBonusActiveHere = activeTutor.bonusTrackId === trackId;
          const isRecommendedTrack = recommendedTarget?.trackId === trackId;
          const cardHref = isRecommendedTrack
            ? getTrackHref(trackId, recommendedTarget.levelId)
            : `/gebiet/${trackId}`;

          return (
            <Link
              key={trackId}
              href={cardHref}
              className={`group flex w-full flex-col overflow-hidden rounded-2xl border bg-white shadow-[0_1px_2px_rgba(31,30,29,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C96442]/50 hover:shadow-[0_6px_18px_rgba(31,30,29,0.06)] focus-visible:ring-2 focus-visible:ring-[#C96442]/40 focus-visible:outline-none md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] ${
                isRecommendedTrack ? "border-[#C96442]/55" : "border-[#E6E2DA]"
              }`}
            >
              {/* Clean Editorial Upper Identity */}
              <div className="px-5 pt-5 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-[#6B6860]">
                      <span style={{ color: track.accentHex }}>
                        <TrackIcon trackId={trackId} className="h-3.5 w-3.5" />
                      </span>
                      <span>
                        {track.levels.length === 0
                          ? "Basis"
                          : `${track.levels.length} Level`}
                      </span>
                    </span>

                    {isRecommendedTrack && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#E6C7BA] bg-[#F7ECE7] px-2 py-0.5 text-[10px] font-semibold text-[#B55535]">
                        <Sparkles className="h-2.5 w-2.5" />
                        <span>Vorschlag</span>
                      </span>
                    )}
                  </div>

                  {isBonusActiveHere && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2 py-0.5 text-[10px] font-semibold text-[#9E4F4C]">
                      <span>{activeTutor.firstName} · +20 % ♥</span>
                    </span>
                  )}
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-2">
                  <h3 className="font-serif text-xl leading-snug font-semibold tracking-tight text-[#1F1E1D] sm:text-2xl">
                    {track.name}
                  </h3>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#B8B2A7] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#C96442]" />
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-[#6B6860]">
                  {track.tagline}
                </p>
              </div>

              {/* Lower Slim Area: Crisp Keywords + Progress/Status */}
              <div className="mt-auto space-y-3 border-t border-[#F0ECE4] bg-[#FDFCFB] px-5 py-4">
                <p className="text-xs font-medium text-[#6B6860]">{track.keywords}</p>

                {totalInTrack > 0 ? (
                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium">
                      <span className="text-[#4F7A65]">Spielbar · Fortschritt</span>
                      <span className="font-mono font-semibold text-[#1F1E1D]">
                        {doneInTrack}/{totalInTrack} Module
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ECE8E0]">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${Math.max(progressPct, doneInTrack > 0 ? 8 : 0)}%`,
                          backgroundColor: track.accentHex,
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between rounded-lg border border-[#ECE8E0] bg-white px-3 py-1.5 text-[11px]">
                    <span className="font-medium text-[#8C877E]">
                      {track.levels.length === 0
                        ? "Ohne Level-Auswahl"
                        : track.levels.map((l) => l.label).join(" · ")}
                    </span>
                    <span className="font-mono font-medium text-[#6B6860]">
                      {roadmapItems.length} Themen
                    </span>
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
