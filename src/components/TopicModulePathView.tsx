"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Heart,
  Sparkles,
  Zap,
} from "lucide-react";
import { getModuleKey, useProgress } from "@/context/ProgressContext";
import { MODULE_DESCRIPTORS, MODULE_ORDER } from "@/data/topics";
import { getTrackHref, getTrackLevelLabel, TRACKS } from "@/data/tracks";
import { TUTORS, isTutorSpecialtyTrack } from "@/data/tutors";
import { AFFECTION_MODULE_BONUS, applyTutorTrackBonus, getBondStatus } from "@/lib/bond";
import type { ChapterData, ModuleType, TopicData } from "@/types/learning";
import { TutorAvatar } from "./TutorAvatar";
import { getModuleAccentStyles, ModuleIcon } from "./modules/ModuleIcon";

interface TopicModulePathViewProps {
  topic: TopicData;
  chapter?: ChapterData;
}

const SIDE_QUEST_MODULES: Exclude<ModuleType, "vn">[] = ["quiz", "calc", "bughunt", "drill"];

const SIDE_QUEST_META: Record<
  Exclude<ModuleType, "vn">,
  { questIndex: string; title: string; hook: string }
> = {
  quiz: {
    questIndex: "Side-Quest 01",
    title: "Blitz-Abfrage",
    hook: "Zeig kurz, ob du’s wirklich verstanden hast.",
  },
  calc: {
    questIndex: "Side-Quest 02",
    title: "Tafel-Herausforderung",
    hook: "Rechne selbst nach – ohne Ausreden.",
  },
  bughunt: {
    questIndex: "Side-Quest 03",
    title: "Korrektur-Auftrag",
    hook: "Spür den versteckten Patzer in meiner Rechnung auf.",
  },
  drill: {
    questIndex: "Side-Quest 04",
    title: "60s-Reflex-Sprint",
    hook: "Wie viele schaffst du, bevor der Timer abläuft?",
  },
};

export function TopicModulePathView({ topic, chapter }: TopicModulePathViewProps) {
  const { state, hydrated } = useProgress();
  const track = TRACKS[topic.trackId];
  const levelLabel = getTrackLevelLabel(topic.levelId);
  const trackHref = `/gebiet/${topic.trackId}`;
  const levelHref = getTrackHref(topic.trackId, topic.levelId);
  const backHref = chapter ? `/gebiet/${topic.trackId}/${chapter.id}` : levelHref;
  const backLabel = chapter ? chapter.title : (levelLabel ?? track.shortName);

  const activeTutorId = hydrated ? state.activeTutorId : "sora";
  const activeTutor = TUTORS[activeTutorId];
  const hasBonus = isTutorSpecialtyTrack(activeTutorId, topic.trackId);
  const effectiveModuleAffection = applyTutorTrackBonus(AFFECTION_MODULE_BONUS, hasBonus).total;

  const affection = hydrated ? (state.tutorAffection[activeTutorId] ?? 0) : 0;
  const bond = getBondStatus(affection);
  const equippedFrame = hydrated ? state.equippedFrames[activeTutorId] : "crystal";

  const completedMap = hydrated
    ? MODULE_ORDER.reduce<Record<ModuleType, boolean>>(
        (acc, mod) => {
          acc[mod] = Boolean(state.completedModules[getModuleKey(topic.id, mod)]);
          return acc;
        },
        { vn: false, quiz: false, calc: false, bughunt: false, drill: false }
      )
    : { vn: false, quiz: false, calc: false, bughunt: false, drill: false };

  const doneCount = MODULE_ORDER.filter((m) => completedMap[m]).length;
  const progressPct = Math.round((doneCount / MODULE_ORDER.length) * 100);

  const vnMeta = topic.modulesMeta.vn;
  const vnDone = completedMap.vn;
  const episodeTitle =
    topic.storyMeta?.episodeTitle ?? topic.storyGraph?.episodeTitle ?? topic.title;
  const storyIntro =
    topic.storyMeta?.intro ??
    topic.storyGraph?.intro ??
    `${activeTutor.firstName} nimmt dich mit an die Akademie-Tafel: ${topic.subtitle}`;

  const nextSideQuest = SIDE_QUEST_MODULES.find((m) => !completedMap[m]) ?? null;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Compact Editorial Breadcrumb & Progress Header */}
      <header className="rounded-2xl border border-[#E6E2DA] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(31,30,29,0.04)] sm:px-6 sm:py-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <Link
              href={backHref}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Zurück zu {backLabel}</span>
            </Link>

            <div className="min-w-0">
              {/* Clear 4-tier Breadcrumb: Überthema / Level / Unterthema / Lektion */}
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
                      style={chapter ? undefined : { color: track.accentHex }}
                    >
                      {levelLabel}
                    </Link>
                  </>
                )}
                {chapter && (
                  <>
                    <span>/</span>
                    <Link
                      href={`/gebiet/${topic.trackId}/${chapter.id}`}
                      className="transition-colors hover:text-[#1F1E1D]"
                      style={{ color: track.accentHex }}
                    >
                      {chapter.title}
                    </Link>
                  </>
                )}
                <span>/</span>
                <span className="font-semibold text-[#1F1E1D]">{topic.title}</span>
              </nav>

              <h1 className="mt-0.5 font-serif text-xl font-semibold tracking-tight text-[#1F1E1D] sm:text-2xl">
                {topic.title}
              </h1>
            </div>
          </div>

          <div className="w-full sm:w-44">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium">
              <span className="text-[#8C877E]">Lektions-Fortschritt</span>
              <span className="font-mono font-semibold text-[#1F1E1D]">
                {doneCount}/{MODULE_ORDER.length}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ECE8E0]">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${Math.max(progressPct, doneCount > 0 ? 10 : 0)}%`,
                  backgroundColor: track.accentHex,
                }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* ================================================================== */}
      {/* CENTERPIECE HERO CARD: MAIN STORY · Visual Novel                   */}
      {/* ================================================================== */}
      <section className="overflow-hidden rounded-2xl border border-[#DFC7B8] bg-white shadow-[0_2px_10px_rgba(31,30,29,0.05)]">
        <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
          {/* Left / Main Story Copy & CTA */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-8">
            <div className="space-y-4">
              {/* Top Story Eyebrow & Status */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C7BA] bg-[#F7ECE7] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#B55535] uppercase">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>MAIN STORY · Visual Novel</span>
                </span>

                {vnDone ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-2.5 py-0.5 text-[11px] font-medium text-[#3F6351]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Abgeschlossen</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-[#6B6860]">
                    <Sparkles className="h-3 w-3 text-[#C96442]" />
                    <span>Startpunkt der Lektion</span>
                  </span>
                )}

                <span className="inline-flex items-center gap-1 text-xs text-[#8C877E]">
                  <Clock className="h-3.5 w-3.5" />~{vnMeta.durationMinutes} Min.
                </span>
              </div>

              {/* Episode Title & Story Teaser */}
              <div>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1F1E1D] sm:text-3xl">
                  {episodeTitle}
                </h2>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#6B6860]">
                  {storyIntro}
                </p>
              </div>
            </div>

            {/* Bottom CTA Row */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0ECE4] pt-5">
              <Link
                href={`/gebiet/${topic.trackId}/${topic.id}/vn`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-6 py-3 text-sm font-medium text-white shadow-[0_1px_2px_rgba(31,30,29,0.08)] transition-all hover:bg-[#B55535]"
              >
                <span>{vnDone ? "Hauptstunde erneut spielen" : "Hauptstunde starten"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[11px] font-medium text-[#6B6860]">
                  <Zap className="h-3 w-3 text-[#8C877E]" />+{vnMeta.xpReward} XP
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#C26D6A]">
                  <Heart className="h-3 w-3 fill-[#C26D6A] text-[#C26D6A]" />+
                  {effectiveModuleAffection} ♥{hasBonus ? " (+20 %)" : ""}
                </span>
              </div>
            </div>
          </div>

          {/* Right Portrait Showcase */}
          <div className="relative flex min-h-[220px] flex-col items-center justify-end overflow-hidden border-t border-[#F0ECE4] bg-gradient-to-b from-[#FAF7F1] to-[#F5EFE6] px-4 pt-5 md:col-span-4 md:border-t-0 md:border-l">
            <div className="absolute top-3.5 right-3.5 rounded-full border border-[#E6E2DA] bg-white/95 px-2.5 py-0.5 text-[11px] font-medium text-[#6B6860]">
              {activeTutor.name}
            </div>

            <div className="animate-tutor-idle h-52 w-52 sm:h-56 sm:w-56">
              <TutorAvatar
                tutorId={activeTutorId}
                emotion={vnDone || bond.level >= 3 ? "happy" : "neutral"}
                frame={equippedFrame}
                framed={false}
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* SIDE-QUESTS: 2×2 Compact In-Character Quest Grid                   */}
      {/* ================================================================== */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 px-0.5">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#8C877E] uppercase">
              SIDE-QUESTS
            </p>
            <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#1F1E1D]">
              Trainings-Aufträge mit {activeTutor.firstName}
            </h3>
          </div>
          <p className="text-xs text-[#6B6860]">Alle 4 Side-Quests jederzeit frei spielbar</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SIDE_QUEST_MODULES.map((modType) => {
            const quest = SIDE_QUEST_META[modType];
            const desc = MODULE_DESCRIPTORS[modType];
            const meta = topic.modulesMeta[modType];
            const modKey = getModuleKey(topic.id, modType);
            const record = hydrated ? state.completedModules[modKey] : undefined;
            const isDone = Boolean(record);
            const isRecommendedNext = vnDone && nextSideQuest === modType;
            const modStyle = getModuleAccentStyles(modType);

            return (
              <Link
                key={modType}
                href={`/gebiet/${topic.trackId}/${topic.id}/${modType}`}
                className={`group flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-[0_1px_2px_rgba(31,30,29,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(31,30,29,0.06)] ${
                  isRecommendedNext
                    ? "border-[#C96442]/60"
                    : isDone
                      ? "border-[#C8DACF] hover:border-[#4F7A65]"
                      : "border-[#E6E2DA] hover:border-[#C96442]/45"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                          isDone
                            ? "border-[#C8DACF] bg-[#EDF3F0] text-[#4F7A65]"
                            : isRecommendedNext
                              ? "border-[#C96442] bg-[#C96442] text-white"
                              : `border-[#E6E2DA] ${modStyle.iconBg}`
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-4.5 w-4.5" />
                        ) : (
                          <ModuleIcon type={modType} className="h-4.5 w-4.5" />
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[10px] font-semibold tracking-wide text-[#8C877E] uppercase">
                            {quest.questIndex}
                          </span>
                          <span className="text-[#D5CFC4]">·</span>
                          <span className="text-[10px] font-medium text-[#8C877E]">
                            {desc.shortTag}
                          </span>
                        </div>
                        <h4 className="mt-0.5 font-serif text-lg font-semibold tracking-tight text-[#1F1E1D]">
                          {quest.title}
                        </h4>
                      </div>
                    </div>

                    {isDone ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-2 py-0.5 text-[11px] font-medium text-[#3F6351]">
                        <CheckCircle2 className="h-3 w-3" />
                        {modType === "drill" ? `${record?.bestScore} Pkt` : `${record?.bestScore}%`}
                      </span>
                    ) : isRecommendedNext ? (
                      <span className="shrink-0 rounded-full border border-[#E6C7BA] bg-[#F7ECE7] px-2 py-0.5 text-[10px] font-semibold text-[#B55535]">
                        Empfohlen
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#6B6860] sm:text-sm">
                    „{quest.hook}“
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F0ECE4] pt-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2 py-0.5 font-mono text-[11px] font-medium text-[#6B6860]">
                      <Zap className="h-3 w-3 text-[#8C877E]" />+{meta.xpReward} XP
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#C26D6A]">
                      <Heart className="h-3 w-3 fill-[#C26D6A] text-[#C26D6A]" />+
                      {effectiveModuleAffection} ♥
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C96442] transition-transform group-hover:translate-x-0.5">
                    <span>{isDone ? "Nochmal" : "Starten"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
