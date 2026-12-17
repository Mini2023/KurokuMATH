"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { TUTORS, TUTOR_ORDER, isTutorSpecialtyTrack, normalizeTutorId } from "@/data/tutors";
import { normalizeTrackId } from "@/data/tracks";
import {
  AFFECTION_BOND_SCENE_BONUS,
  AFFECTION_MODULE_BONUS,
  AFFECTION_PER_CORRECT,
  AFFECTION_PERFECT_BONUS,
  CHARACTER_FRAMES,
  applyTutorTrackBonus,
  getBondStatus,
  getUnlockedFrameIds,
  type BondStatus,
} from "@/lib/bond";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import type {
  BondScene,
  CompletedModuleRecord,
  FrameId,
  OnboardingLevelChoice,
  ProgressModuleKeyType,
  ProgressState,
  SecretStudyNote,
  TrackId,
  TutorId,
} from "@/types/learning";

const STORAGE_KEY = "kurokumath_progress_v1";
const LEGACY_STORAGE_KEY = "kurokumint_progress_v1";
const ONBOARDING_FLAG_KEY = "kurokumath_onboarding_done_v1";

function createDefaultAffection(): Record<TutorId, number> {
  return {
    sora: 0,
    kuroha: 0,
    midori: 0,
    akane: 0,
    haruka: 0,
  };
}

function createDefaultFrames(): Record<TutorId, FrameId> {
  return {
    sora: "crystal",
    kuroha: "crystal",
    midori: "crystal",
    akane: "crystal",
    haruka: "crystal",
  };
}

function getTodayIso(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function computeNextStreak(lastStudyDate: string | null, currentStreak: number): number {
  const today = getTodayIso();
  if (!lastStudyDate) return Math.max(1, currentStreak);
  if (lastStudyDate === today) return Math.max(1, currentStreak);

  const prev = new Date(`${lastStudyDate}T00:00:00`);
  const curr = new Date(`${today}T00:00:00`);
  const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) return currentStreak + 1;
  return 1;
}

function computeAllUnlockedNotes(affection: Record<TutorId, number>): string[] {
  const unlocked: string[] = [];
  for (const tutorId of TUTOR_ORDER) {
    const level = getBondStatus(affection[tutorId] ?? 0).level;
    for (const note of TUTORS[tutorId].secretNotes) {
      if (level >= note.requiredBondLevel) {
        unlocked.push(note.id);
      }
    }
  }
  return unlocked;
}

export function getModuleKey(topicId: string, moduleType: ProgressModuleKeyType): string {
  return `${topicId}:${moduleType}`;
}

const DEFAULT_STATE: ProgressState = {
  profile: {
    id: "local-student",
    displayName: "Mathe-Gast",
    email: null,
    authMode: "local",
  },
  activeTutorId: "sora",
  onboardingCompleted: false,
  recommendedStart: null,
  xp: 0,
  streak: 1,
  lastStudyDate: null,
  completedModules: {},
  tutorAffection: createDefaultAffection(),
  unlockedNotes: [],
  completedBondScenes: [],
  equippedFrames: createDefaultFrames(),
};

export interface RewardDelta {
  tutorId: TutorId;
  prevBond: BondStatus;
  newBond: BondStatus;
  leveledUp: boolean;
  appliedAffection: number;
  bonusAffection: number;
  hasTrackBonus: boolean;
  newlyUnlockedNotes: SecretStudyNote[];
  newlyUnlockedBondScenes: BondScene[];
  newlyUnlockedFrames: FrameId[];
}

interface ProgressContextValue {
  state: ProgressState;
  hydrated: boolean;
  supabaseReady: boolean;
  bondDrawerOpen: boolean;
  bondDrawerTutorId: TutorId;
  authModalOpen: boolean;
  onboardingOpen: boolean;
  openBondDrawer: (tutorId?: TutorId) => void;
  closeBondDrawer: () => void;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  reopenOnboarding: () => void;
  completeOnboarding: (params: {
    tutorId: TutorId;
    levelChoice: OnboardingLevelChoice | null;
  }) => void;
  skipOnboarding: () => void;
  setActiveTutor: (tutorId: TutorId) => void;
  addAffection: (trackId: TrackId, baseAffectionGain: number, xpGain?: number) => RewardDelta;
  recordCorrectAnswer: (trackId: TrackId, xpGain?: number) => RewardDelta;
  completeBondScene: (
    tutorId: TutorId,
    sceneId: string
  ) => { isFirstTime: boolean; rewardDelta: RewardDelta | null };
  completeModule: (params: {
    trackId: TrackId;
    topicId: string;
    moduleType: ProgressModuleKeyType;
    score: number;
    perfectRun: boolean;
    xpReward: number;
    affectionBaseBonus?: number;
    affectionPerfectBonus?: number;
  }) => RewardDelta & { totalBonusAffection: number; earnedXp: number };
  equipFrame: (tutorId: TutorId, frameId: FrameId) => void;
  updateLocalProfile: (displayName: string) => void;
  signInWithSupabase: (email: string, password: string) => Promise<{ error: string | null }>;
  signUpWithSupabase: (
    email: string,
    password: string,
    displayName: string
  ) => Promise<{ error: string | null; message?: string }>;
  signOut: () => Promise<void>;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function sanitizeDisplayName(raw: string | undefined | null): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed || trimmed === "Kursstufen-Gast" || trimmed === "Kursstufen-Schüler") {
    return "Mathe-Gast";
  }
  return trimmed;
}

function migrateLegacyProgress(rawLegacy: string): Partial<ProgressState> | null {
  try {
    const parsed = JSON.parse(rawLegacy) as Record<string, unknown>;
    const legacyAff = (parsed.tutorAffection ?? {}) as Record<string, number>;
    const migratedAffection = createDefaultAffection();
    for (const [k, v] of Object.entries(legacyAff)) {
      const tutorId = normalizeTutorId(k);
      if (tutorId && typeof v === "number") {
        migratedAffection[tutorId] = Math.max(migratedAffection[tutorId], v);
      }
    }

    const legacyFrames = (parsed.equippedFrames ?? {}) as Record<string, FrameId>;
    const migratedFrames = createDefaultFrames();
    for (const [k, v] of Object.entries(legacyFrames)) {
      const tutorId = normalizeTutorId(k);
      if (tutorId && v) {
        migratedFrames[tutorId] = v;
      }
    }

    const legacyMods = (parsed.completedModules ?? {}) as Record<
      string,
      {
        key: string;
        topicId: string;
        moduleType: ProgressModuleKeyType;
        subject?: string;
        trackId?: string;
        bestScore: number;
        attempts: number;
        perfectRun: boolean;
        completedAt: string;
      }
    >;
    const migratedModules: Record<string, CompletedModuleRecord> = {};
    for (const [modKey, rec] of Object.entries(legacyMods)) {
      if (!rec) continue;
      // Preserve completed math modules under `analysis`
      if (rec.subject === "Mathe" || rec.topicId?.startsWith("mathe-")) {
        migratedModules[modKey] = {
          key: rec.key,
          topicId: rec.topicId,
          moduleType: rec.moduleType,
          trackId: "analysis",
          bestScore: rec.bestScore,
          attempts: rec.attempts,
          perfectRun: rec.perfectRun,
          completedAt: rec.completedAt,
        };
      }
    }

    const legacyProfile = (parsed.profile ?? {}) as Partial<ProgressState["profile"]>;
    return {
      profile: {
        ...DEFAULT_STATE.profile,
        ...legacyProfile,
        displayName: sanitizeDisplayName(legacyProfile.displayName),
      },
      xp: typeof parsed.xp === "number" ? parsed.xp : 0,
      streak: typeof parsed.streak === "number" ? parsed.streak : 1,
      lastStudyDate: typeof parsed.lastStudyDate === "string" ? parsed.lastStudyDate : null,
      completedModules: migratedModules,
      tutorAffection: migratedAffection,
      equippedFrames: migratedFrames,
      completedBondScenes: Array.isArray(parsed.completedBondScenes)
        ? (parsed.completedBondScenes as string[])
        : [],
    };
  } catch {
    return null;
  }
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [bondDrawerOpen, setBondDrawerOpen] = useState(false);
  const [bondDrawerTutorId, setBondDrawerTutorId] = useState<TutorId>("sora");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [onboardingForcedOpen, setOnboardingForcedOpen] = useState(false);

  const supabaseReady = useMemo(() => isSupabaseConfigured(), []);

  useEffect(() => {
    try {
      const onboardingFlag = window.localStorage.getItem(ONBOARDING_FLAG_KEY) === "true";
      const raw = window.localStorage.getItem(STORAGE_KEY);
      let parsed: Partial<ProgressState> | null = null;

      if (raw) {
        parsed = JSON.parse(raw) as Partial<ProgressState>;
      } else {
        const rawLegacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
        if (rawLegacy) {
          parsed = migrateLegacyProgress(rawLegacy);
        }
      }

      if (parsed) {
        const mergedAffection: Record<TutorId, number> = {
          ...createDefaultAffection(),
          ...(parsed.tutorAffection ?? {}),
        };
        const mergedFrames: Record<TutorId, FrameId> = {
          ...createDefaultFrames(),
          ...(parsed.equippedFrames ?? {}),
        };
        const activeTutorId = normalizeTutorId(parsed.activeTutorId) ?? "sora";
        const syncedNotes = Array.from(
          new Set([...(parsed.unlockedNotes ?? []), ...computeAllUnlockedNotes(mergedAffection)])
        );

        setState({
          profile: {
            ...DEFAULT_STATE.profile,
            ...(parsed.profile ?? {}),
            displayName: sanitizeDisplayName(parsed.profile?.displayName),
          },
          activeTutorId,
          onboardingCompleted: Boolean(parsed.onboardingCompleted || onboardingFlag),
          recommendedStart: parsed.recommendedStart ?? null,
          xp: typeof parsed.xp === "number" ? parsed.xp : 0,
          streak: typeof parsed.streak === "number" ? parsed.streak : 1,
          lastStudyDate: parsed.lastStudyDate ?? null,
          completedModules: parsed.completedModules ?? {},
          tutorAffection: mergedAffection,
          unlockedNotes: syncedNotes,
          completedBondScenes: Array.isArray(parsed.completedBondScenes)
            ? parsed.completedBondScenes
            : [],
          equippedFrames: mergedFrames,
        });
        setBondDrawerTutorId(activeTutorId);
      } else if (onboardingFlag) {
        setState((prev) => ({ ...prev, onboardingCompleted: true }));
      }
    } catch {
      // Ignore malformed local storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (state.onboardingCompleted) {
        window.localStorage.setItem(ONBOARDING_FLAG_KEY, "true");
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  // Optional Supabase session sync when configured
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    let mounted = true;
    const syncRemoteProfile = async (
      userId: string,
      email: string | null,
      fallbackName: string
    ) => {
      const [{ data: profileRow }, { data: lessonRows }, { data: affectionRows }] =
        await Promise.all([
          supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
          supabase.from("completed_lessons").select("*").eq("user_id", userId),
          supabase.from("tutor_affection").select("*").eq("user_id", userId),
        ]);

      if (!mounted) return;
      setState((prev) => {
        const nextAffection = { ...prev.tutorAffection };
        const nextFrames = { ...prev.equippedFrames };
        if (affectionRows) {
          for (const row of affectionRows) {
            const tutorId = normalizeTutorId(String(row.subject));
            if (tutorId) {
              nextAffection[tutorId] = Math.max(nextAffection[tutorId], row.affection_points ?? 0);
              if (row.equipped_frame) {
                nextFrames[tutorId] = row.equipped_frame as FrameId;
              }
            }
          }
        }
        const nextModules: Record<string, CompletedModuleRecord> = { ...prev.completedModules };
        if (lessonRows) {
          for (const row of lessonRows) {
            const lid = String(row.lesson_id);
            if (lid.includes(":")) {
              const [topicId, mod] = lid.split(":");
              const trackId = normalizeTrackId(String(row.subject)) ?? "analysis";
              nextModules[lid] = {
                key: lid,
                topicId,
                moduleType: mod as ProgressModuleKeyType,
                trackId,
                bestScore: row.best_accuracy ?? 100,
                attempts: row.attempts ?? 1,
                perfectRun: Boolean(row.perfect_run),
                completedAt: row.completed_at ?? new Date().toISOString(),
              };
            }
          }
        }
        return {
          ...prev,
          profile: {
            id: userId,
            displayName: sanitizeDisplayName(profileRow?.display_name || fallbackName),
            email,
            authMode: "supabase",
          },
          activeTutorId:
            normalizeTutorId(profileRow?.active_tutor_id) ?? prev.activeTutorId,
          xp: Math.max(prev.xp, profileRow?.xp ?? 0),
          streak: Math.max(prev.streak, profileRow?.streak ?? 1),
          lastStudyDate: profileRow?.last_study_date ?? prev.lastStudyDate,
          completedModules: nextModules,
          tutorAffection: nextAffection,
          equippedFrames: nextFrames,
          unlockedNotes: Array.from(
            new Set([
              ...prev.unlockedNotes,
              ...(profileRow?.unlocked_notes ?? []),
              ...computeAllUnlockedNotes(nextAffection),
            ])
          ),
        };
      });
    };

    supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user;
      if (user) {
        const metaName =
          (user.user_metadata?.display_name as string | undefined) ||
          user.email?.split("@")[0] ||
          "Mathe-Lernender";
        void syncRemoteProfile(user.id, user.email ?? null, metaName);
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user;
      if (user) {
        const metaName =
          (user.user_metadata?.display_name as string | undefined) ||
          user.email?.split("@")[0] ||
          "Mathe-Lernender";
        void syncRemoteProfile(user.id, user.email ?? null, metaName);
      }
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const syncAffectionToSupabase = useCallback(
    async (
      userId: string,
      tutorId: TutorId,
      affectionPoints: number,
      equippedFrame: FrameId,
      xp: number,
      streak: number,
      lastStudyDate: string,
      unlockedNotes: string[]
    ) => {
      const supabase = getSupabaseClient();
      if (!supabase) return;
      const bondLevel = getBondStatus(affectionPoints).level;
      await Promise.all([
        supabase.from("tutor_affection").upsert(
          {
            user_id: userId,
            subject: tutorId,
            affection_points: affectionPoints,
            bond_level: bondLevel,
            equipped_frame: equippedFrame,
          },
          { onConflict: "user_id,subject" }
        ),
        supabase.from("profiles").upsert({
          id: userId,
          active_tutor_id: tutorId,
          xp,
          streak,
          last_study_date: lastStudyDate,
          unlocked_notes: unlockedNotes,
        }),
      ]);
    },
    []
  );

  const computeRewardDelta = useCallback(
    (
      tutorId: TutorId,
      prevPoints: number,
      appliedAffection: number,
      bonusAffection: number,
      hasTrackBonus: boolean
    ): RewardDelta => {
      const nextPoints = prevPoints + appliedAffection;
      const prevBond = getBondStatus(prevPoints);
      const newBond = getBondStatus(nextPoints);
      const newlyUnlockedNotes = TUTORS[tutorId].secretNotes.filter(
        (n) => n.requiredBondLevel > prevBond.level && n.requiredBondLevel <= newBond.level
      );
      const newlyUnlockedBondScenes = TUTORS[tutorId].bondScenes.filter(
        (s) => s.requiredBondLevel > prevBond.level && s.requiredBondLevel <= newBond.level
      );
      const prevFrames = new Set(getUnlockedFrameIds(prevBond.level));
      const newlyUnlockedFrames = CHARACTER_FRAMES.filter(
        (f) => f.requiredBondLevel <= newBond.level && !prevFrames.has(f.id)
      ).map((f) => f.id);

      return {
        tutorId,
        prevBond,
        newBond,
        leveledUp: newBond.level > prevBond.level,
        appliedAffection,
        bonusAffection,
        hasTrackBonus,
        newlyUnlockedNotes,
        newlyUnlockedBondScenes,
        newlyUnlockedFrames,
      };
    },
    []
  );

  const setActiveTutor = useCallback((tutorId: TutorId) => {
    setState((prev) => {
      if (prev.profile.authMode === "supabase") {
        const supabase = getSupabaseClient();
        if (supabase) {
          void supabase
            .from("profiles")
            .update({ active_tutor_id: tutorId })
            .eq("id", prev.profile.id);
        }
      }
      return {
        ...prev,
        activeTutorId: tutorId,
      };
    });
    setBondDrawerTutorId(tutorId);
  }, []);

  const addAffection = useCallback(
    (trackId: TrackId, baseAffectionGain: number, xpGain = 0): RewardDelta => {
      const tutorId = state.activeTutorId;
      const hasBonus = isTutorSpecialtyTrack(tutorId, trackId);
      const { total: appliedAffection, bonus: bonusAffection } = applyTutorTrackBonus(
        baseAffectionGain,
        hasBonus
      );
      const prevPoints = state.tutorAffection[tutorId] ?? 0;
      const delta = computeRewardDelta(
        tutorId,
        prevPoints,
        appliedAffection,
        bonusAffection,
        hasBonus
      );
      const today = getTodayIso();

      setState((prev) => {
        const activeId = prev.activeTutorId;
        const activeBonus = isTutorSpecialtyTrack(activeId, trackId);
        const { total } = applyTutorTrackBonus(baseAffectionGain, activeBonus);
        const updatedAffection = {
          ...prev.tutorAffection,
          [activeId]: (prev.tutorAffection[activeId] ?? 0) + total,
        };
        const updatedNotes = Array.from(
          new Set([...prev.unlockedNotes, ...computeAllUnlockedNotes(updatedAffection)])
        );
        const nextXp = prev.xp + xpGain;
        const nextStreak = computeNextStreak(prev.lastStudyDate, prev.streak);

        if (prev.profile.authMode === "supabase") {
          void syncAffectionToSupabase(
            prev.profile.id,
            activeId,
            updatedAffection[activeId],
            prev.equippedFrames[activeId],
            nextXp,
            nextStreak,
            today,
            updatedNotes
          );
        }

        return {
          ...prev,
          xp: nextXp,
          streak: nextStreak,
          lastStudyDate: today,
          tutorAffection: updatedAffection,
          unlockedNotes: updatedNotes,
        };
      });

      return delta;
    },
    [state.activeTutorId, state.tutorAffection, computeRewardDelta, syncAffectionToSupabase]
  );

  const recordCorrectAnswer = useCallback(
    (trackId: TrackId, xpGain = 15): RewardDelta => {
      return addAffection(trackId, AFFECTION_PER_CORRECT, xpGain);
    },
    [addAffection]
  );

  const completeBondScene = useCallback(
    (tutorId: TutorId, sceneId: string) => {
      const alreadyDone = state.completedBondScenes.includes(sceneId);
      if (alreadyDone) {
        return { isFirstTime: false, rewardDelta: null };
      }

      const prevPoints = state.tutorAffection[tutorId] ?? 0;
      const delta = computeRewardDelta(
        tutorId,
        prevPoints,
        AFFECTION_BOND_SCENE_BONUS,
        0,
        false
      );
      const today = getTodayIso();

      setState((prev) => {
        if (prev.completedBondScenes.includes(sceneId)) return prev;
        const updatedAffection = {
          ...prev.tutorAffection,
          [tutorId]: (prev.tutorAffection[tutorId] ?? 0) + AFFECTION_BOND_SCENE_BONUS,
        };
        const updatedNotes = Array.from(
          new Set([...prev.unlockedNotes, ...computeAllUnlockedNotes(updatedAffection)])
        );
        const nextStreak = computeNextStreak(prev.lastStudyDate, prev.streak);

        if (prev.profile.authMode === "supabase") {
          void syncAffectionToSupabase(
            prev.profile.id,
            tutorId,
            updatedAffection[tutorId],
            prev.equippedFrames[tutorId],
            prev.xp,
            nextStreak,
            today,
            updatedNotes
          );
        }

        return {
          ...prev,
          streak: nextStreak,
          lastStudyDate: today,
          tutorAffection: updatedAffection,
          unlockedNotes: updatedNotes,
          completedBondScenes: [...prev.completedBondScenes, sceneId],
        };
      });

      return { isFirstTime: true, rewardDelta: delta };
    },
    [state.completedBondScenes, state.tutorAffection, computeRewardDelta, syncAffectionToSupabase]
  );

  const completeModule = useCallback(
    ({
      trackId,
      topicId,
      moduleType,
      score,
      perfectRun,
      xpReward,
      affectionBaseBonus = AFFECTION_MODULE_BONUS,
      affectionPerfectBonus = AFFECTION_PERFECT_BONUS,
    }: {
      trackId: TrackId;
      topicId: string;
      moduleType: ProgressModuleKeyType;
      score: number;
      perfectRun: boolean;
      xpReward: number;
      affectionBaseBonus?: number;
      affectionPerfectBonus?: number;
    }) => {
      const modKey = getModuleKey(topicId, moduleType);
      const tutorId = state.activeTutorId;
      const hasBonus = isTutorSpecialtyTrack(tutorId, trackId);
      const baseTotal = affectionBaseBonus + (perfectRun ? affectionPerfectBonus : 0);
      const { total: totalBonusAffection, bonus: bonusAffection } = applyTutorTrackBonus(
        baseTotal,
        hasBonus
      );
      const prevPoints = state.tutorAffection[tutorId] ?? 0;
      const delta = computeRewardDelta(
        tutorId,
        prevPoints,
        totalBonusAffection,
        bonusAffection,
        hasBonus
      );
      const today = getTodayIso();
      const alreadyDone = Boolean(state.completedModules[modKey]);
      const earnedXp = alreadyDone ? Math.round(xpReward * 0.5) : xpReward;

      setState((prev) => {
        const activeId = prev.activeTutorId;
        const activeBonus = isTutorSpecialtyTrack(activeId, trackId);
        const { total } = applyTutorTrackBonus(baseTotal, activeBonus);
        const updatedAffection = {
          ...prev.tutorAffection,
          [activeId]: (prev.tutorAffection[activeId] ?? 0) + total,
        };
        const updatedNotes = Array.from(
          new Set([...prev.unlockedNotes, ...computeAllUnlockedNotes(updatedAffection)])
        );
        const existingMod = prev.completedModules[modKey];
        const nextMod: CompletedModuleRecord = {
          key: modKey,
          topicId,
          moduleType,
          trackId,
          bestScore: Math.max(existingMod?.bestScore ?? 0, score),
          attempts: (existingMod?.attempts ?? 0) + 1,
          perfectRun: Boolean(existingMod?.perfectRun || perfectRun),
          completedAt: new Date().toISOString(),
        };
        const nextXp = prev.xp + earnedXp;
        const nextStreak = computeNextStreak(prev.lastStudyDate, prev.streak);

        if (prev.profile.authMode === "supabase") {
          const supabase = getSupabaseClient();
          if (supabase) {
            void supabase.from("completed_lessons").upsert(
              {
                user_id: prev.profile.id,
                subject: trackId,
                lesson_id: modKey,
                best_accuracy: Math.min(100, Math.max(0, nextMod.bestScore)),
                attempts: nextMod.attempts,
                perfect_run: nextMod.perfectRun,
                completed_at: nextMod.completedAt,
              },
              { onConflict: "user_id,lesson_id" }
            );
          }
          void syncAffectionToSupabase(
            prev.profile.id,
            activeId,
            updatedAffection[activeId],
            prev.equippedFrames[activeId],
            nextXp,
            nextStreak,
            today,
            updatedNotes
          );
        }

        return {
          ...prev,
          xp: nextXp,
          streak: nextStreak,
          lastStudyDate: today,
          completedModules: {
            ...prev.completedModules,
            [modKey]: nextMod,
          },
          tutorAffection: updatedAffection,
          unlockedNotes: updatedNotes,
        };
      });

      return { ...delta, totalBonusAffection, earnedXp };
    },
    [
      state.activeTutorId,
      state.tutorAffection,
      state.completedModules,
      computeRewardDelta,
      syncAffectionToSupabase,
    ]
  );

  const equipFrame = useCallback(
    (tutorId: TutorId, frameId: FrameId) => {
      setState((prev) => {
        const nextFrames = { ...prev.equippedFrames, [tutorId]: frameId };
        if (prev.profile.authMode === "supabase") {
          void syncAffectionToSupabase(
            prev.profile.id,
            tutorId,
            prev.tutorAffection[tutorId],
            frameId,
            prev.xp,
            prev.streak,
            prev.lastStudyDate ?? getTodayIso(),
            prev.unlockedNotes
          );
        }
        return { ...prev, equippedFrames: nextFrames };
      });
    },
    [syncAffectionToSupabase]
  );

  const updateLocalProfile = useCallback((displayName: string) => {
    const cleaned = displayName.trim() || "Mathe-Lernender";
    setState((prev) => {
      if (prev.profile.authMode === "supabase") {
        const supabase = getSupabaseClient();
        if (supabase) {
          void supabase
            .from("profiles")
            .update({ display_name: cleaned })
            .eq("id", prev.profile.id);
        }
      }
      return {
        ...prev,
        profile: {
          ...prev.profile,
          displayName: cleaned,
        },
      };
    });
  }, []);

  const signInWithSupabase = useCallback(async (email: string, password: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return { error: "Supabase ist noch nicht konfiguriert (.env.local)." };
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error ? error.message : null };
  }, []);

  const signUpWithSupabase = useCallback(
    async (email: string, password: string, displayName: string) => {
      const supabase = getSupabaseClient();
      if (!supabase) {
        return { error: "Supabase ist noch nicht konfiguriert (.env.local)." };
      }
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: displayName.trim() || email.split("@")[0] },
        },
      });
      if (error) return { error: error.message };
      return {
        error: null,
        message: "Registrierung erfolgreich! Prüfe ggf. dein Postfach zur E-Mail-Bestätigung.",
      };
    },
    []
  );

  const signOut = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setState((prev) => ({
      ...prev,
      profile: {
        ...DEFAULT_STATE.profile,
        displayName: prev.profile.displayName,
      },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      profile: prev.profile,
      activeTutorId: prev.activeTutorId,
      onboardingCompleted: prev.onboardingCompleted,
      recommendedStart: prev.recommendedStart,
    }));
  }, []);

  const completeOnboarding = useCallback(
    ({
      tutorId,
      levelChoice,
    }: {
      tutorId: TutorId;
      levelChoice: OnboardingLevelChoice | null;
    }) => {
      setState((prev) => ({
        ...prev,
        activeTutorId: tutorId,
        recommendedStart: levelChoice,
        onboardingCompleted: true,
      }));
      setBondDrawerTutorId(tutorId);
      setOnboardingForcedOpen(false);
      try {
        window.localStorage.setItem(ONBOARDING_FLAG_KEY, "true");
      } catch {
        // Ignore storage errors
      }
    },
    []
  );

  const skipOnboarding = useCallback(() => {
    setState((prev) => ({
      ...prev,
      onboardingCompleted: true,
    }));
    setOnboardingForcedOpen(false);
    try {
      window.localStorage.setItem(ONBOARDING_FLAG_KEY, "true");
    } catch {
      // Ignore storage errors
    }
  }, []);

  const reopenOnboarding = useCallback(() => {
    setAuthModalOpen(false);
    setBondDrawerOpen(false);
    setOnboardingForcedOpen(true);
  }, []);

  const openBondDrawer = useCallback(
    (tutorId?: TutorId) => {
      setBondDrawerTutorId(tutorId ?? state.activeTutorId);
      setBondDrawerOpen(true);
    },
    [state.activeTutorId]
  );

  const closeBondDrawer = useCallback(() => setBondDrawerOpen(false), []);
  const openAuthModal = useCallback(() => setAuthModalOpen(true), []);
  const closeAuthModal = useCallback(() => setAuthModalOpen(false), []);

  const onboardingOpen = hydrated && (!state.onboardingCompleted || onboardingForcedOpen);

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      hydrated,
      supabaseReady,
      bondDrawerOpen,
      bondDrawerTutorId,
      authModalOpen,
      onboardingOpen,
      openBondDrawer,
      closeBondDrawer,
      openAuthModal,
      closeAuthModal,
      reopenOnboarding,
      completeOnboarding,
      skipOnboarding,
      setActiveTutor,
      addAffection,
      recordCorrectAnswer,
      completeBondScene,
      completeModule,
      equipFrame,
      updateLocalProfile,
      signInWithSupabase,
      signUpWithSupabase,
      signOut,
      resetProgress,
    }),
    [
      state,
      hydrated,
      supabaseReady,
      bondDrawerOpen,
      bondDrawerTutorId,
      authModalOpen,
      onboardingOpen,
      openBondDrawer,
      closeBondDrawer,
      openAuthModal,
      closeAuthModal,
      reopenOnboarding,
      completeOnboarding,
      skipOnboarding,
      setActiveTutor,
      addAffection,
      recordCorrectAnswer,
      completeBondScene,
      completeModule,
      equipFrame,
      updateLocalProfile,
      signInWithSupabase,
      signUpWithSupabase,
      signOut,
      resetProgress,
    ]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return ctx;
}
