"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  GraduationCap,
  Heart,
  Layers,
  Lock,
} from "lucide-react";
import { getModuleKey, useProgress } from "@/context/ProgressContext";
import {
  getChaptersForTrack,
  getTopicsForTrack,
  isMultiLessonChapter,
  MODULE_ORDER,
} from "@/data/topics";
import { ROADMAP_CHAPTERS, TRACKS } from "@/data/tracks";
import { TUTORS, isTutorSpecialtyTrack } from "@/data/tutors";
import { getBondStatus } from "@/lib/bond";
import type { TrackId, TrackLevelId } from "@/types/learning";
import { TrackIcon } from "./TrackIcon";
import { TutorAvatar } from "./TutorAvatar";

interface TrackPathViewProps {
  trackId: TrackId;
  initialLevelId?: TrackLevelId | null;
}

export function TrackPathView({ trackId, initialLevelId }: TrackPathViewProps) {
  const { state, hydrated, setActiveTutor } = useProgress();
  const track = TRACKS[trackId];
  const levels = track.levels;
  const hasLevels = levels.length > 0;

  const allChapters = getChaptersForTrack(trackId);
  const allPlayableTopics = getTopicsForTrack(trackId);
  const allRoadmapItems = ROADMAP_CHAPTERS[trackId];

  const resolvedInitialLevel = useMemo<TrackLevelId | null>(() => {
    if (!hasLevels) return null;
    if (initialLevelId && levels.some((l) => l.id === initialLevelId)) {
      return initialLevelId;
    }
    return track.defaultLevel ?? levels[0]?.id ?? null;
  }, [hasLevels, initialLevelId, levels, track.defaultLevel]);

  const [activeLevelId, setActiveLevelId] = useState<TrackLevelId | null>(resolvedInitialLevel);

  const activeLevelMeta = hasLevels
    ? (levels.find((l) => l.id === activeLevelId) ?? levels[0])
    : null;

  const activePlayableChapters = allChapters
    .filter((c) => (hasLevels ? c.levelId === activeLevelMeta?.id : c.levelId === null))
    .sort((a, b) => a.order - b.order);

  const activePlaceholderChapters = allRoadmapItems
    .filter(
      (item) =>
        !item.playable &&
        (hasLevels ? item.levelId === activeLevelMeta?.id : item.levelId === null)
    )
    .sort((a, b) => a.order - b.order);

  const activeTutorId = hydrated ? state.activeTutorId : "sora";
  const activeTutor = TUTORS[activeTutorId];
  const specialtyTutor = TUTORS[track.specialtyTutorId];
  const hasSpecialtyBonus = isTutorSpecialtyTrack(activeTutorId, trackId);
  const affection = hydrated ? (state.tutorAffection[activeTutorId] ?? 0) : 0;
  const bond = getBondStatus(affection);

  const totalPlayableModules = allPlayableTopics.length * MODULE_ORDER.length;
  const completedInTrack = hydrated
    ? allPlayableTopics.reduce(
        (sum, topic) =>
          sum +
          MODULE_ORDER.filter((m) => Boolean(state.completedModules[getModuleKey(topic.id, m)]))
            .length,
        0
      )
    : 0;
  const trackProgressPct =
    totalPlayableModules > 0 ? Math.round((completedInTrack / totalPlayableModules) * 100) : 0;

  return (
    <div className="space-y-7">
      {/* Compact Editorial Track Header */}
      <header className="rounded-2xl border border-[#E6E2DA] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(31,30,29,0.04)] sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <Link
              href="/"
              aria-label="Zurück zu allen Gebieten"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Gebiete</span>
            </Link>

            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#E6E2DA] bg-[#FAF9F6]">
              <TutorAvatar
                tutorId={activeTutorId}
                emotion={bond.level >= 3 ? "happy" : "neutral"}
                framed={false}
                className="h-full w-full"
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-serif text-xl font-semibold tracking-tight text-[#1F1E1D] sm:text-2xl">
                  {track.name}
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-[#6B6860]">
                  <span style={{ color: track.accentHex }}>
                    <TrackIcon trackId={trackId} className="h-3 w-3" />
                  </span>
                  <span>{activeTutor.name}</span>
                </span>
                {hasSpecialtyBonus ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2.5 py-0.5 text-[11px] font-semibold text-[#9E4F4C]">
                    <Heart className="h-3 w-3 fill-[#C26D6A] text-[#C26D6A]" />
                    <span>+20 % Bond-XP aktiv</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTutor(specialtyTutor.id)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#E6E2DA] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#8C877E] transition-colors hover:border-[#C26D6A]/50 hover:text-[#9E4F4C]"
                  >
                    <Heart className="h-3 w-3 text-[#C26D6A]" />
                    <span>Zu {specialtyTutor.firstName} wechseln (+20 %)</span>
                  </button>
                )}
              </div>
              <p className="mt-0.5 text-xs text-[#8C877E]">{track.tagline}</p>
            </div>
          </div>

          {totalPlayableModules > 0 ? (
            <div className="w-full sm:w-52">
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium">
                <span className="text-[#8C877E]">Gesamtfortschritt</span>
                <span className="font-mono font-semibold text-[#1F1E1D]">
                  {completedInTrack}/{totalPlayableModules} Module
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ECE8E0]">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${Math.max(trackProgressPct, completedInTrack > 0 ? 8 : 0)}%`,
                    backgroundColor: track.accentHex,
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] px-3.5 py-2 text-xs text-[#6B6860]">
              <span className="font-mono font-semibold text-[#1F1E1D]">
                {allRoadmapItems.length}
              </span>{" "}
              Unterthemen geplant
            </div>
          )}
        </div>
      </header>

      {/* Level Pill-Tabs (ONLY for tracks with levels; omitted for Grundlagen!) */}
      {hasLevels && activeLevelMeta ? (
        <nav aria-label={`Level in ${track.name}`} className="space-y-4">
          <div
            role="tablist"
            className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-[#E6E2DA] bg-[#F5F3EE] p-1"
          >
            {levels.map((lvl) => {
              const isActive = lvl.id === activeLevelMeta.id;
              const levelChapterCount = allRoadmapItems.filter(
                (item) => item.levelId === lvl.id
              ).length;

              return (
                <button
                  key={lvl.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveLevelId(lvl.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    isActive
                      ? "bg-[#C96442] text-white shadow-[0_1px_2px_rgba(31,30,29,0.08)]"
                      : "text-[#6B6860] hover:bg-white/70 hover:text-[#1F1E1D]"
                  }`}
                >
                  <span>{lvl.label}</span>
                  <span
                    className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 font-mono text-[10px] font-semibold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#E6E2DA]/80 text-[#6B6860]"
                    }`}
                  >
                    {levelChapterCount}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1F1E1D]">
                {track.name} · {activeLevelMeta.label}
              </h2>
              <p className="text-sm text-[#6B6860]">{activeLevelMeta.description}</p>
            </div>
            <span className="font-mono text-xs font-medium text-[#8C877E]">
              {activePlayableChapters.length > 0 && activePlaceholderChapters.length > 0
                ? `${activePlayableChapters.length} aktiv · ${activePlaceholderChapters.length} geplant`
                : activePlayableChapters.length > 0
                  ? `${activePlayableChapters.length} Kapitel aktiv`
                  : `${activePlaceholderChapters.length} Kapitel geplant`}
            </span>
          </div>
        </nav>
      ) : (
        /* Grundlagen: Clean header directly without level selection */
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1F1E1D]">
              Basis-Wiederholung
            </h2>
            <p className="text-sm text-[#6B6860]">{track.description}</p>
          </div>
          <span className="font-mono text-xs font-medium text-[#8C877E]">
            {activePlaceholderChapters.length} Unterthemen geplant
          </span>
        </div>
      )}

      {/* Filtered Chapter Cards Grid */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {activePlayableChapters.map((chapter) => {
          const multi = isMultiLessonChapter(chapter);
          const totalMods = chapter.lessons.length * MODULE_ORDER.length;
          const doneMods = hydrated
            ? chapter.lessons.reduce(
                (sum, lesson) =>
                  sum +
                  MODULE_ORDER.filter((m) =>
                    Boolean(state.completedModules[getModuleKey(lesson.id, m)])
                  ).length,
                0
              )
            : 0;
          const examDone =
            hydrated && chapter.finalExam
              ? Boolean(state.completedModules[getModuleKey(chapter.id, "exam")])
              : false;

          const pct = totalMods > 0 ? Math.round((doneMods / totalMods) * 100) : 0;
          const allDone = doneMods === totalMods && (!chapter.finalExam || examDone);

          return (
            <Link
              key={chapter.id}
              href={`/gebiet/${trackId}/${chapter.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#E6E2DA] bg-white p-5 shadow-[0_1px_2px_rgba(31,30,29,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C96442]/45 hover:shadow-[0_6px_16px_rgba(31,30,29,0.06)] sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-semibold text-white"
                    style={{ backgroundColor: track.accentHex }}
                  >
                    0{chapter.order}
                  </span>

                  {activeLevelMeta && (
                    <span className="rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-[#6B6860]">
                      {activeLevelMeta.label}
                    </span>
                  )}

                  {multi && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#E6D5C8] bg-[#F7ECE7] px-2.5 py-0.5 text-[11px] font-medium text-[#A34B2D]">
                      <Layers className="h-3 w-3" />
                      {chapter.lessons.length} Lektionen{chapter.finalExam ? " + Test" : ""}
                    </span>
                  )}

                  <span
                    className={`ml-auto inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      allDone
                        ? "border-[#C8DACF] bg-[#EDF3F0] text-[#3F6351]"
                        : "border-[#E6E2DA] bg-[#FAF9F6] text-[#6B6860]"
                    }`}
                  >
                    {allDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Abgeschlossen
                      </>
                    ) : (
                      <span>Bereit</span>
                    )}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-semibold tracking-tight text-[#1F1E1D]">
                  {chapter.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B6860] sm:text-sm">
                  {chapter.subtitle}
                </p>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-[#F0ECE4] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[#6B6860]">
                      {doneMods} / {totalMods} Module
                    </span>
                    {chapter.finalExam && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          examDone
                            ? "bg-[#EDF3F0] text-[#3F6351]"
                            : "bg-[#F5F3EE] text-[#6B6860]"
                        }`}
                      >
                        <GraduationCap className="h-3 w-3" />
                        {examDone ? "Test ✓" : "Abschlusstest"}
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 font-medium text-[#C96442] transition-transform group-hover:translate-x-0.5">
                    <span>{multi ? "Lektionen öffnen" : "Modul-Pfad öffnen"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ECE8E0]">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${Math.max(pct, doneMods > 0 ? 8 : 0)}%`,
                      backgroundColor: track.accentHex,
                    }}
                  />
                </div>
              </div>
            </Link>
          );
        })}

        {/* Calm Editorial Placeholder Chapters */}
        {activePlaceholderChapters.map((item) => (
          <div
            key={item.id}
            aria-disabled="true"
            className="flex flex-col justify-between rounded-2xl border border-[#E6E2DA] bg-[#FDFCFB] p-5 opacity-80 select-none sm:p-6"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#E6E2DA] bg-[#F5F3EE] font-mono text-xs font-semibold text-[#8C877E]">
                  0{item.order}
                </span>

                {activeLevelMeta ? (
                  <span className="rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-[#8C877E]">
                    {activeLevelMeta.label}
                  </span>
                ) : (
                  <span className="rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-[#8C877E]">
                    Basis
                  </span>
                )}

                <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-[#E6E2DA] bg-[#F5F3EE] px-2.5 py-0.5 text-[11px] font-medium text-[#8C877E]">
                  <Lock className="h-3 w-3" /> Bald verfügbar
                </span>
              </div>

              <h3 className="mt-4 font-serif text-xl font-semibold tracking-tight text-[#6B6860]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#8C877E]">{item.subtitle}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#F0ECE4] pt-3.5 text-[11px] font-medium text-[#8C877E]">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> In Vorbereitung
              </span>
              <span>~{item.durationMinutes} Min.</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
