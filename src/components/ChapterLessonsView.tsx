"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  GraduationCap,
  Heart,
  Zap,
} from "lucide-react";
import { getModuleKey, useProgress } from "@/context/ProgressContext";
import { MODULE_ORDER } from "@/data/topics";
import { getTrackHref, getTrackLevelLabel, TRACKS } from "@/data/tracks";
import { TUTORS, isTutorSpecialtyTrack } from "@/data/tutors";
import { getBondStatus } from "@/lib/bond";
import type { ChapterData } from "@/types/learning";
import { TutorAvatar } from "./TutorAvatar";

interface ChapterLessonsViewProps {
  chapter: ChapterData;
}

export function ChapterLessonsView({ chapter }: ChapterLessonsViewProps) {
  const { state, hydrated } = useProgress();
  const track = TRACKS[chapter.trackId];
  const levelLabel = getTrackLevelLabel(chapter.levelId);
  const trackHref = `/gebiet/${chapter.trackId}`;
  const levelHref = getTrackHref(chapter.trackId, chapter.levelId);

  const activeTutorId = hydrated ? state.activeTutorId : "sora";
  const activeTutor = TUTORS[activeTutorId];
  const hasBonus = isTutorSpecialtyTrack(activeTutorId, chapter.trackId);
  const affection = hydrated ? (state.tutorAffection[activeTutorId] ?? 0) : 0;
  const bond = getBondStatus(affection);

  const sortedLessons = [...chapter.lessons].sort((a, b) => a.order - b.order);

  const totalModules = sortedLessons.length * MODULE_ORDER.length;
  const doneModules = hydrated
    ? sortedLessons.reduce(
        (sum, lesson) =>
          sum +
          MODULE_ORDER.filter((m) => Boolean(state.completedModules[getModuleKey(lesson.id, m)]))
            .length,
        0
      )
    : 0;
  const chapterPct = totalModules > 0 ? Math.round((doneModules / totalModules) * 100) : 0;

  const examRecord =
    hydrated && chapter.finalExam
      ? state.completedModules[getModuleKey(chapter.id, "exam")]
      : undefined;

  const nextLessonId =
    sortedLessons.find((lesson) => {
      if (!hydrated) return lesson.order === 1;
      const count = MODULE_ORDER.filter((m) =>
        Boolean(state.completedModules[getModuleKey(lesson.id, m)])
      ).length;
      return count < MODULE_ORDER.length;
    })?.id ?? null;

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      {/* Compact Editorial Chapter Header with Full Breadcrumb */}
      <header className="rounded-2xl border border-[#E6E2DA] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(31,30,29,0.04)] sm:px-6 sm:py-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <Link
              href={levelHref}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Zurück zu {levelLabel ?? track.shortName}</span>
            </Link>

            <div className="hidden h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] sm:block">
              <TutorAvatar
                tutorId={activeTutorId}
                emotion={bond.level >= 3 ? "happy" : "neutral"}
                framed={false}
                className="h-full w-full"
              />
            </div>

            <div className="min-w-0">
              {/* Hierarchy Breadcrumb: Track / Level / Unterthema */}
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#8C877E]"
              >
                <Link href={trackHref} className="transition-colors hover:text-[#1F1E1D]">
                  {track.name}
                </Link>
                {levelLabel && (
                  <>
                    <span>/</span>
                    <Link
                      href={levelHref}
                      className="transition-colors hover:text-[#1F1E1D]"
                      style={{ color: track.accentHex }}
                    >
                      {levelLabel}
                    </Link>
                  </>
                )}
                <span>/</span>
                <span className="font-semibold text-[#1F1E1D]">{chapter.title}</span>
              </nav>

              <div className="mt-0.5 flex flex-wrap items-center gap-2">
                <h1 className="font-serif text-xl font-semibold tracking-tight text-[#1F1E1D] sm:text-2xl">
                  {chapter.title}
                </h1>
                {hasBonus && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2 py-0.5 text-[10px] font-semibold text-[#9E4F4C]">
                    <Heart className="h-2.5 w-2.5 fill-[#C26D6A] text-[#C26D6A]" />
                    <span>+20 % mit {activeTutor.firstName}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="w-full sm:w-48">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium">
              <span className="text-[#8C877E]">Kapitel</span>
              <span className="font-mono font-semibold text-[#1F1E1D]">
                {doneModules}/{totalModules} Module
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ECE8E0]">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${Math.max(chapterPct, doneModules > 0 ? 8 : 0)}%`,
                  backgroundColor: track.accentHex,
                }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Section Title */}
      <div className="space-y-0.5">
        <h2 className="font-serif text-xl font-semibold text-[#1F1E1D]">
          Lektionen ({sortedLessons.length} Micro-Units)
        </h2>
        <p className="text-sm text-[#6B6860]">
          Jede Lektion enthält ihren eigenen 5-Module-Pfad – jederzeit frei wählbar.
        </p>
      </div>

      {/* Micro-Lessons Grid */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {sortedLessons.map((lesson) => {
          const doneCount = hydrated
            ? MODULE_ORDER.filter((m) =>
                Boolean(state.completedModules[getModuleKey(lesson.id, m)])
              ).length
            : 0;
          const pct = Math.round((doneCount / MODULE_ORDER.length) * 100);
          const allDone = doneCount === MODULE_ORDER.length;
          const isNext = nextLessonId === lesson.id;

          return (
            <Link
              key={lesson.id}
              href={`/gebiet/${chapter.trackId}/${lesson.id}`}
              className={`group flex flex-col justify-between rounded-2xl border p-5 shadow-[0_1px_2px_rgba(31,30,29,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(31,30,29,0.06)] sm:p-6 ${
                isNext
                  ? "border-[#C96442]/55 bg-white"
                  : allDone
                    ? "border-[#C8DACF] bg-white hover:border-[#4F7A65]"
                    : "border-[#E6E2DA] bg-white hover:border-[#C96442]/45"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-semibold text-white"
                    style={{ backgroundColor: track.accentHex }}
                  >
                    0{lesson.order}
                  </span>

                  {levelLabel && (
                    <span className="rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-[#6B6860]">
                      {levelLabel}
                    </span>
                  )}

                  <span className="ml-auto">
                    {allDone ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-2.5 py-0.5 text-[11px] font-medium text-[#3F6351]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Abgeschlossen
                      </span>
                    ) : isNext ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#E6C7BA] bg-[#F7ECE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#B55535]">
                        Nächste Lektion
                      </span>
                    ) : (
                      <span className="rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-[#8C877E]">
                        5 Module
                      </span>
                    )}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-semibold tracking-tight text-[#1F1E1D]">
                  {lesson.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B6860] sm:text-sm">
                  {lesson.subtitle}
                </p>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-[#F0ECE4] pt-4">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="font-mono text-[#6B6860]">
                    {doneCount}/{MODULE_ORDER.length} Module
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#C96442] transition-transform group-hover:translate-x-0.5">
                    <span>5-Module-Pfad</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ECE8E0]">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${Math.max(pct, doneCount > 0 ? 10 : 0)}%`,
                      backgroundColor: track.accentHex,
                    }}
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </section>

      {/* Editorial Final Exam Card */}
      {chapter.finalExam && (
        <section className="pt-1">
          <Link
            href={`/gebiet/${chapter.trackId}/${chapter.id}/abschlusstest`}
            className="group flex flex-col justify-between gap-5 rounded-2xl border border-[#DFC7B8] bg-[#FDFCFB] p-6 shadow-[0_1px_2px_rgba(31,30,29,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C96442]/70 hover:shadow-[0_6px_16px_rgba(31,30,29,0.06)] sm:flex-row sm:items-center sm:p-7"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E6C7BA] bg-[#F7ECE7] text-[#C96442]">
                {examRecord ? (
                  <Award className="h-5 w-5" />
                ) : (
                  <GraduationCap className="h-5 w-5" />
                )}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#E6E2DA] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#6B6860]">
                    Klausur-Check · {chapter.finalExam.questions.length} gemischte Aufgaben
                  </span>
                  {examRecord && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-2.5 py-0.5 text-[11px] font-medium text-[#3F6351]">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Bestanden ({examRecord.bestScore}%)
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#1F1E1D]">
                  {chapter.finalExam.title}
                </h3>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#6B6860] sm:text-sm">
                  {chapter.finalExam.subtitle}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E6E2DA] bg-white px-2.5 py-1 font-mono text-xs font-medium text-[#6B6860]">
                  <Zap className="h-3.5 w-3.5 text-[#8C877E]" />+{chapter.finalExam.xpReward} XP
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2.5 py-1 font-mono text-xs font-semibold text-[#C26D6A]">
                  <Heart className="h-3.5 w-3.5 fill-[#C26D6A] text-[#C26D6A]" />+
                  {chapter.finalExam.affectionBonus} ♥
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#C96442] px-4 py-2.5 text-xs font-medium text-white transition-colors group-hover:bg-[#B55535]">
                <span>{examRecord ? "Abschlusstest wiederholen" : "Abschlusstest starten"}</span>
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </section>
      )}
    </div>
  );
}
