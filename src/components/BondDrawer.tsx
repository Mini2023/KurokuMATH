"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Coffee,
  Crown,
  Eye,
  Heart,
  Lock,
  MessageCircleHeart,
  Play,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { TRACKS } from "@/data/tracks";
import { TUTORS, TUTOR_ORDER } from "@/data/tutors";
import { BOND_RANKS, CHARACTER_FRAMES, getBondStatus } from "@/lib/bond";
import type { BondScene, TutorEmotion, TutorId } from "@/types/learning";
import { AffectionBar } from "./AffectionBar";
import { BondScenePlayer } from "./BondScenePlayer";
import { FormulaBlock, MathText } from "./MathText";
import { TrackIcon } from "./TrackIcon";
import { TutorAvatar } from "./TutorAvatar";

type DrawerTab = "scenes" | "voices" | "frames" | "ranks";

export function BondDrawer() {
  const {
    state,
    bondDrawerOpen,
    bondDrawerTutorId,
    openBondDrawer,
    closeBondDrawer,
    setActiveTutor,
    equipFrame,
  } = useProgress();

  const [activeTab, setActiveTab] = useState<DrawerTab>("scenes");
  const [previewEmotion, setPreviewEmotion] = useState<TutorEmotion>("neutral");
  const [activeQuote, setActiveQuote] = useState<string | null>(null);
  const [activeScene, setActiveScene] = useState<{
    scene: BondScene;
    preview: boolean;
  } | null>(null);
  const [notesExpanded, setNotesExpanded] = useState(false);

  const selectedTutorId: TutorId = bondDrawerTutorId;
  const tutor = TUTORS[selectedTutorId];
  const bonusTrack = TRACKS[tutor.bonusTrackId];
  const isCurrentActiveTutor = state.activeTutorId === selectedTutorId;
  const affection = state.tutorAffection[selectedTutorId] ?? 0;
  const bond = getBondStatus(affection);
  const equippedFrame = state.equippedFrames[selectedTutorId] ?? "crystal";

  useEffect(() => {
    setPreviewEmotion(bond.level >= 3 ? "happy" : "neutral");
    setActiveQuote(null);
    setNotesExpanded(false);
  }, [selectedTutorId, bond.level, bondDrawerOpen]);

  useEffect(() => {
    if (!bondDrawerOpen || activeScene) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBondDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [bondDrawerOpen, activeScene, closeBondDrawer]);

  if (!bondDrawerOpen) return null;

  const hasBondScenes = tutor.bondScenes.length > 0;

  return (
    <>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Warm Dimmed Backdrop */}
        <div
          onClick={closeBondDrawer}
          className="fixed inset-0 bg-[#1F1E1D]/25 backdrop-blur-[2px] transition-opacity"
        />

        {/* Editorial Drawer Panel */}
        <aside className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#E6E2DA] bg-[#FAF9F6] shadow-2xl">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-[#E6E2DA] bg-white px-5 py-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2C9C8] bg-[#F6EAE9] text-[#C26D6A]">
                <Heart className="h-4 w-4 fill-current" />
              </span>
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#1F1E1D]">
                  Mathe-Tutorinnen &amp; Bonds
                </h2>
                <p className="text-xs text-[#8C877E]">
                  Frei wählbar · +20 % Bond-XP im Lieblingsgebiet
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeBondDrawer}
              aria-label="Schließen"
              className="rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] p-1.5 text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Tutor Selector Pills */}
          <div className="flex gap-1.5 overflow-x-auto border-b border-[#E6E2DA] bg-[#FDFCFB] px-5 py-2.5">
            {TUTOR_ORDER.map((tid) => {
              const t = TUTORS[tid];
              const tBond = getBondStatus(state.tutorAffection[tid] ?? 0);
              const active = tid === selectedTutorId;
              const isEquippedTutor = state.activeTutorId === tid;

              return (
                <button
                  key={tid}
                  type="button"
                  onClick={() => openBondDrawer(tid)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#C96442]/50 bg-[#F7ECE7] text-[#1F1E1D]"
                      : "border-transparent bg-transparent text-[#6B6860] hover:bg-[#F5F3EE] hover:text-[#1F1E1D]"
                  }`}
                >
                  <span style={{ color: t.accentHex }}>
                    <TrackIcon trackId={t.bonusTrackId} className="h-3.5 w-3.5" />
                  </span>
                  <span>{t.firstName}</span>
                  {isEquippedTutor && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#4F7A65]"
                      title="Aktive Tutorin"
                    />
                  )}
                  <span className="rounded-full bg-[#F6EAE9] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#C26D6A]">
                    R{tBond.level}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-5 py-5">
            {/* Tutor Hero Card */}
            <div className="rounded-2xl border border-[#E6E2DA] bg-white p-4 shadow-[0_1px_2px_rgba(31,30,29,0.04)]">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-stretch">
                <TutorAvatar
                  tutorId={selectedTutorId}
                  emotion={previewEmotion}
                  frame={equippedFrame}
                  framed
                  animatePose
                  className="h-40 w-40 shrink-0"
                />
                <div className="flex flex-1 flex-col justify-between text-center sm:text-left">
                  <div>
                    <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2.5 py-0.5 text-[11px] font-semibold text-[#9E4F4C]">
                        <span style={{ color: bonusTrack.accentHex }}>
                          <TrackIcon trackId={bonusTrack.id} className="h-3 w-3" />
                        </span>
                        <span>+20 % · {bonusTrack.shortName}</span>
                      </span>
                      {tutor.recommendedBadge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#E6C7BA] bg-[#F7ECE7] px-2 py-0.5 text-[10px] font-medium text-[#B55535]">
                          <Sparkles className="h-2.5 w-2.5" />
                          <span>{tutor.recommendedBadge}</span>
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-[#1F1E1D]">
                      {tutor.name}
                    </h3>
                    <p className="text-xs text-[#8C877E]">{tutor.title}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#6B6860]">
                      {tutor.personality}
                    </p>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    <AffectionBar affection={affection} />

                    {isCurrentActiveTutor ? (
                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8DACF] bg-[#EDF3F0] px-3 py-1.5 text-xs font-medium text-[#3F6351]">
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>Deine aktive Tutorin</span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveTutor(selectedTutorId)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#C96442]/50 bg-[#F7ECE7] px-3 py-1.5 text-xs font-semibold text-[#B55535] transition-colors hover:bg-[#F3E1D9]"
                      >
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>Als aktive Tutorin wählen</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-3.5 rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] px-4 py-3 text-xs leading-relaxed text-[#1F1E1D]">
                <span className="mr-1.5 font-semibold" style={{ color: tutor.accentHex }}>
                  {tutor.name}:
                </span>
                „{activeQuote ?? tutor.catchphrase}“
              </div>
            </div>

            {/* Sub-Navigation Tabs */}
            <div className="mt-5 grid grid-cols-4 gap-1 rounded-xl border border-[#E6E2DA] bg-[#F5F3EE] p-1">
              {(
                [
                  { id: "scenes", label: "1-on-1 Pausen", icon: Coffee },
                  { id: "voices", label: "Sprüche", icon: MessageCircleHeart },
                  { id: "frames", label: "Rahmen", icon: Sparkles },
                  { id: "ranks", label: "Ränge 1–10", icon: Crown },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-medium transition-colors ${
                    activeTab === id
                      ? "bg-[#C96442] text-white"
                      : "text-[#6B6860] hover:bg-white/70 hover:text-[#1F1E1D]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{label}</span>
                </button>
              ))}
            </div>

            {/* Tab 1: 1-on-1 Nachhilfe-Pausen + Study Notes */}
            {activeTab === "scenes" && (
              <div className="mt-4 space-y-3.5">
                {hasBondScenes ? (
                  <>
                    <div className="space-y-3">
                      {tutor.bondScenes.map((scene, idx) => {
                        const unlocked = bond.level >= scene.requiredBondLevel;
                        const completed = state.completedBondScenes.includes(scene.id);
                        return (
                          <div
                            key={scene.id}
                            className={`rounded-xl border p-4 transition-colors ${
                              unlocked
                                ? "border-[#E6E2DA] bg-white shadow-[0_1px_2px_rgba(31,30,29,0.03)]"
                                : "border-[#E6E2DA] bg-[#F5F3EE]/75"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#6B6860]">
                                    Pause 0{idx + 1}
                                  </span>
                                  <span className="rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2 py-0.5 text-[10px] font-medium text-[#9E4F4C]">
                                    {scene.settingTag}
                                  </span>
                                  <span className="text-[10px] text-[#8C877E]">
                                    · {scene.durationLabel}
                                  </span>
                                </div>
                                <h4 className="mt-1.5 font-serif text-base font-semibold text-[#1F1E1D]">
                                  {scene.title}
                                </h4>
                              </div>

                              {completed ? (
                                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-2 py-0.5 text-[10px] font-medium text-[#3F6351]">
                                  <Check className="h-3 w-3" /> Erlebt
                                </span>
                              ) : unlocked ? (
                                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2 py-0.5 text-[10px] font-medium text-[#9E4F4C]">
                                  <Heart className="h-2.5 w-2.5 fill-current" /> Offen
                                </span>
                              ) : (
                                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2 py-0.5 text-[10px] font-medium text-[#8C877E]">
                                  <Lock className="h-3 w-3" /> Ab Rang {scene.requiredBondLevel}
                                </span>
                              )}
                            </div>

                            <p className="mt-2 text-xs leading-relaxed text-[#6B6860]">
                              {scene.teaser}
                            </p>

                            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                              {unlocked ? (
                                <button
                                  type="button"
                                  onClick={() => setActiveScene({ scene, preview: false })}
                                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#C96442] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#B55535]"
                                >
                                  <Play className="h-3.5 w-3.5 fill-current" />
                                  <span>
                                    {completed
                                      ? "Szene nochmal erleben"
                                      : "Nachhilfe-Pause starten"}
                                  </span>
                                </button>
                              ) : (
                                <>
                                  <span className="text-[11px] text-[#8C877E]">
                                    Regulär ab Bond-Rang {scene.requiredBondLevel} mit{" "}
                                    {tutor.firstName}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => setActiveScene({ scene, preview: true })}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5CFC4] bg-white px-3 py-1.5 text-[11px] font-medium text-[#6B6860] transition-colors hover:border-[#C96442]/60 hover:text-[#1F1E1D]"
                                  >
                                    <Eye className="h-3.5 w-3.5 text-[#C96442]" />
                                    <span>Vorschau testen</span>
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Discreet collapsible Study Notes archive below Sora's 1-on-1 scenes */}
                    {tutor.secretNotes.length > 0 && (
                      <div className="rounded-xl border border-[#E6E2DA] bg-[#FDFCFB]">
                        <button
                          type="button"
                          onClick={() => setNotesExpanded((v) => !v)}
                          className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-medium text-[#6B6860] transition-colors hover:text-[#1F1E1D]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <BookOpen className="h-3.5 w-3.5 text-[#8C877E]" />
                            <span>Merksatz-Karten ({tutor.secretNotes.length})</span>
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-[#8C877E] transition-transform ${
                              notesExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {notesExpanded && (
                          <div className="space-y-3 border-t border-[#F0ECE4] p-3.5">
                            {tutor.secretNotes.map((note) => {
                              const unlocked = bond.level >= note.requiredBondLevel;
                              return (
                                <div
                                  key={note.id}
                                  className="rounded-lg border border-[#E6E2DA] bg-white p-3.5"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <h5 className="font-serif text-sm font-semibold text-[#1F1E1D]">
                                      {note.title}
                                    </h5>
                                    <span className="text-[10px] text-[#8C877E]">
                                      {unlocked ? "Offen" : `Ab Rang ${note.requiredBondLevel}`}
                                    </span>
                                  </div>
                                  {unlocked ? (
                                    <div className="mt-2 space-y-2 text-xs leading-relaxed text-[#6B6860]">
                                      <p>
                                        <MathText text={note.content} />
                                      </p>
                                      <FormulaBlock
                                        latex={note.formula}
                                        accentHex={tutor.accentHex}
                                      />
                                    </div>
                                  ) : (
                                    <p className="mt-1.5 text-xs text-[#8C877E]">
                                      Ab Bond-Rang {note.requiredBondLevel} mit {tutor.firstName}{" "}
                                      freigeschaltet.
                                    </p>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    {/* Graceful info card + pure-math Study Notes for the other 4 tutors */}
                    <div className="rounded-xl border border-[#E6E2DA] bg-white p-4">
                      <div>
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2 py-0.5 text-[10px] font-medium text-[#9E4F4C]">
                          <Coffee className="h-3 w-3" /> In Vorbereitung
                        </span>
                        <h4 className="mt-1.5 font-serif text-base font-semibold text-[#1F1E1D]">
                          1-on-1 Pausen mit {tutor.name}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#6B6860]">
                          Die persönlichen Nachhilfe-Pausen für {tutor.firstName} folgen bald. Bis
                          dahin findest du hier ihre freischaltbaren Mathe-Study-Notes – oder
                          probiere direkt Soras 1-on-1 Szenen aus!
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openBondDrawer("sora")}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#E6C7BA] bg-[#F7ECE7] px-3 py-1.5 text-xs font-medium text-[#B55535] transition-colors hover:bg-[#F3E1D9]"
                      >
                        <span>Zu Soras 1-on-1 Pausen</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {tutor.secretNotes.map((note) => {
                      const unlocked = bond.level >= note.requiredBondLevel;
                      return (
                        <div
                          key={note.id}
                          className={`rounded-xl border p-4 ${
                            unlocked
                              ? "border-[#E6E2DA] bg-white shadow-[0_1px_2px_rgba(31,30,29,0.03)]"
                              : "border-[#E6E2DA] bg-[#F5F3EE]/80 opacity-80"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="inline-block rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2 py-0.5 text-[10px] font-medium text-[#6B6860]">
                                {note.tag} · ab Rang {note.requiredBondLevel}
                              </span>
                              <h4 className="mt-1.5 font-serif text-base font-semibold text-[#1F1E1D]">
                                {note.title}
                              </h4>
                            </div>
                            {unlocked ? (
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-2 py-0.5 text-[10px] font-medium text-[#3F6351]">
                                <Check className="h-3 w-3" /> Offen
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2 py-0.5 text-[10px] font-medium text-[#8C877E]">
                                <Lock className="h-3 w-3" /> Gesperrt
                              </span>
                            )}
                          </div>

                          {unlocked ? (
                            <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#6B6860]">
                              <p>
                                <MathText text={note.content} />
                              </p>
                              <FormulaBlock latex={note.formula} accentHex={tutor.accentHex} />
                              <div className="rounded-lg border border-[#E7D5B3] bg-[#FAF3E6] px-3 py-2 text-[#7A5317]">
                                <span className="font-semibold">Mathe-Tipp: </span>
                                <MathText text={note.proTip} />
                              </div>
                            </div>
                          ) : (
                            <p className="mt-2 text-xs text-[#8C877E]">
                              Erreiche Bond-Rang {note.requiredBondLevel} mit{" "}
                              <strong className="text-[#6B6860]">{tutor.name}</strong>, um diesen
                              Spickzettel freizuschalten.
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </>
                )}
              </div>
            )}

            {/* Tab 2: Voice / Dialog Unlocks */}
            {activeTab === "voices" && (
              <div className="mt-4 space-y-2.5">
                {tutor.voiceUnlocks.map((voice) => {
                  const unlocked = bond.level >= voice.requiredBondLevel;
                  const isPlaying = activeQuote === voice.quote;
                  return (
                    <button
                      key={voice.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => {
                        if (!unlocked) return;
                        setActiveQuote(voice.quote);
                        setPreviewEmotion(voice.emotion);
                      }}
                      className={`w-full rounded-xl border p-4 text-left transition-colors ${
                        unlocked
                          ? isPlaying
                            ? "border-[#C26D6A]/60 bg-[#F6EAE9]"
                            : "border-[#E6E2DA] bg-white hover:border-[#C26D6A]/40"
                          : "cursor-not-allowed border-[#E6E2DA] bg-[#F5F3EE]/80 opacity-75"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#1F1E1D]">{voice.title}</span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            unlocked
                              ? "bg-[#F6EAE9] text-[#C26D6A]"
                              : "bg-[#E6E2DA] text-[#6B6860]"
                          }`}
                        >
                          {unlocked ? (
                            <>
                              <Heart className="h-2.5 w-2.5 fill-current" /> Rang{" "}
                              {voice.requiredBondLevel}
                            </>
                          ) : (
                            <>
                              <Lock className="h-2.5 w-2.5" /> Ab Rang {voice.requiredBondLevel}
                            </>
                          )}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#6B6860]">
                        {unlocked
                          ? `„${voice.quote}“`
                          : "Erreiche das benötigte Bond-Level, um diesen persönlichen Dialog freizuschalten."}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Tab 3: Character Card Frames */}
            {activeTab === "frames" && (
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {CHARACTER_FRAMES.map((frame) => {
                  const unlocked = bond.level >= frame.requiredBondLevel;
                  const equipped = equippedFrame === frame.id;
                  return (
                    <div
                      key={frame.id}
                      className={`flex flex-col justify-between rounded-xl border p-3.5 ${
                        equipped
                          ? "border-[#C96442]/50 bg-[#F7ECE7]/50"
                          : unlocked
                            ? "border-[#E6E2DA] bg-white"
                            : "border-[#E6E2DA] bg-[#F5F3EE]/80 opacity-75"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#1F1E1D]">{frame.name}</span>
                          <span className="rounded-full bg-[#F5F3EE] px-2 py-0.5 text-[10px] font-medium text-[#6B6860]">
                            Rang {frame.requiredBondLevel}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-[#6B6860]">
                          {frame.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={!unlocked || equipped}
                        onClick={() => equipFrame(selectedTutorId, frame.id)}
                        className={`mt-3 w-full rounded-lg py-1.5 text-xs font-medium transition-colors ${
                          equipped
                            ? "border border-[#C8DACF] bg-[#EDF3F0] text-[#3F6351]"
                            : unlocked
                              ? "bg-[#C96442] text-white hover:bg-[#B55535]"
                              : "cursor-not-allowed bg-[#E6E2DA] text-[#8C877E]"
                        }`}
                      >
                        {equipped
                          ? "Aktiv ausgerüstet"
                          : unlocked
                            ? "Rahmen anlegen"
                            : `Ab Rang ${frame.requiredBondLevel}`}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tab 4: Bond Ranks 1-10 */}
            {activeTab === "ranks" && (
              <div className="mt-4 space-y-2">
                {BOND_RANKS.map((rank) => {
                  const reached = bond.level >= rank.level;
                  const isCurrent = bond.level === rank.level;
                  return (
                    <div
                      key={rank.level}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-xs ${
                        isCurrent
                          ? "border-[#C26D6A]/60 bg-[#F6EAE9]"
                          : reached
                            ? "border-[#E6E2DA] bg-white"
                            : "border-[#E6E2DA] bg-[#F5F3EE]/60 text-[#8C877E]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full font-mono text-[11px] font-semibold ${
                            reached
                              ? "bg-[#C26D6A] text-white"
                              : "bg-[#E6E2DA] text-[#6B6860]"
                          }`}
                        >
                          {rank.level}
                        </span>
                        <div>
                          <div className="font-semibold text-[#1F1E1D]">{rank.title}</div>
                          {rank.unlockSummary && (
                            <div className="text-[11px] text-[#8C877E]">{rank.unlockSummary}</div>
                          )}
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] font-semibold text-[#C26D6A]">
                        {rank.minAffection} ♥
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer CTA */}
          <div className="border-t border-[#E6E2DA] bg-white px-5 py-3.5">
            <Link
              href={`/gebiet/${bonusTrack.id}`}
              onClick={() => {
                setActiveTutor(selectedTutorId);
                closeBondDrawer();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C96442] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B55535]"
            >
              <span>
                Mit {tutor.firstName} in {bonusTrack.shortName} lernen (+20 % Bond-XP)
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </div>

      {/* Playable 1-on-1 Nachhilfe-Pause Modal */}
      {activeScene && (
        <BondScenePlayer
          scene={activeScene.scene}
          previewMode={activeScene.preview}
          onClose={() => setActiveScene(null)}
        />
      )}
    </>
  );
}
