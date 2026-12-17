import type { BondTier, FrameId } from "@/types/learning";

export interface BondRankDef {
  level: number;
  title: string;
  minAffection: number;
  tier: BondTier;
  unlockSummary?: string;
}

export const BOND_RANKS: BondRankDef[] = [
  {
    level: 1,
    title: "Fremd",
    minAffection: 0,
    tier: "tier1",
    unlockSummary: "Rahmen „Crystal Glass“ + 1-on-1 Pause I (Sora)",
  },
  {
    level: 2,
    title: "Bekannt",
    minAffection: 25,
    tier: "tier1",
    unlockSummary: "Voice-Spruch I + Study Note #1",
  },
  {
    level: 3,
    title: "Lernkollege",
    minAffection: 60,
    tier: "tier2",
    unlockSummary: "Rahmen „Prism Aura“ + vertrautere Dialoge",
  },
  {
    level: 4,
    title: "Lernpartner",
    minAffection: 105,
    tier: "tier2",
    unlockSummary: "1-on-1 Pause II + Voice-Spruch II",
  },
  {
    level: 5,
    title: "Vertraut",
    minAffection: 160,
    tier: "tier2",
    unlockSummary: "Rahmen „Sakura Bond“",
  },
  {
    level: 6,
    title: "Rechen-Profi",
    minAffection: 225,
    tier: "tier3",
    unlockSummary: "1-on-1 Pause III + persönliche Dialoge (Stufe 3)",
  },
  {
    level: 7,
    title: "Akademie-Assistent",
    minAffection: 300,
    tier: "tier3",
    unlockSummary: "Rahmen „Academy Gold“",
  },
  {
    level: 8,
    title: "Lieblings-Duo",
    minAffection: 385,
    tier: "tier3",
    unlockSummary: "Voice-Spruch III (Exklusiv)",
  },
  {
    level: 9,
    title: "Favorit",
    minAffection: 480,
    tier: "tier3",
    unlockSummary: "Ehren-Abzeichen der Tutorin",
  },
  {
    level: 10,
    title: "Seelenverwandt",
    minAffection: 600,
    tier: "tier3",
    unlockSummary: "Maximaler Bond-Rang erreicht",
  },
];

export interface FrameDef {
  id: FrameId;
  name: string;
  requiredBondLevel: number;
  description: string;
}

export const CHARACTER_FRAMES: FrameDef[] = [
  {
    id: "crystal",
    name: "Crystal Glass",
    requiredBondLevel: 1,
    description: "Klarer Standard-Acrylrahmen der Kuroku-Akademie.",
  },
  {
    id: "prism",
    name: "Prism Aura",
    requiredBondLevel: 3,
    description: "Lichtbrechender Akzent-Rand mit feinem Glanzschimmer.",
  },
  {
    id: "sakura",
    name: "Sakura Bond",
    requiredBondLevel: 5,
    description: "Roségoldener Bond-Rahmen mit sanfter Herz-Signatur.",
  },
  {
    id: "academy_gold",
    name: "Academy Gold",
    requiredBondLevel: 7,
    description: "Auszeichnung für besondere Konstanz – goldener Ehrenrahmen.",
  },
];

export interface BondStatus {
  level: number;
  title: string;
  tier: BondTier;
  affection: number;
  currentMin: number;
  nextMin: number | null;
  progressPercent: number;
  pointsToNext: number;
  isMax: boolean;
}

export function getBondStatus(affection: number): BondStatus {
  const safeAffection = Math.max(0, Math.floor(affection));
  let current = BOND_RANKS[0];
  for (const rank of BOND_RANKS) {
    if (safeAffection >= rank.minAffection) {
      current = rank;
    } else {
      break;
    }
  }
  const nextRank = BOND_RANKS.find((r) => r.level === current.level + 1) ?? null;

  if (!nextRank) {
    return {
      level: current.level,
      title: current.title,
      tier: current.tier,
      affection: safeAffection,
      currentMin: current.minAffection,
      nextMin: null,
      progressPercent: 100,
      pointsToNext: 0,
      isMax: true,
    };
  }

  const span = nextRank.minAffection - current.minAffection;
  const gained = safeAffection - current.minAffection;
  const progressPercent = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));

  return {
    level: current.level,
    title: current.title,
    tier: current.tier,
    affection: safeAffection,
    currentMin: current.minAffection,
    nextMin: nextRank.minAffection,
    progressPercent,
    pointsToNext: nextRank.minAffection - safeAffection,
    isMax: false,
  };
}

export function getTotalBondLevel(affectionMap: Record<string, number>): number {
  return Object.values(affectionMap).reduce((sum, val) => sum + getBondStatus(val).level, 0);
}

export function getUnlockedFrameIds(bondLevel: number): FrameId[] {
  return CHARACTER_FRAMES.filter((f) => bondLevel >= f.requiredBondLevel).map((f) => f.id);
}

/** +20 % Bond-XP specialty bonus in a tutor's favorite math track (Modell A+) */
export const SPECIALTY_BOND_BONUS_MULTIPLIER = 1.2;

export function applyTutorTrackBonus(
  baseAmount: number,
  hasSpecialtyBonus: boolean
): { total: number; bonus: number } {
  if (!hasSpecialtyBonus || baseAmount <= 0) {
    return { total: baseAmount, bonus: 0 };
  }
  const total = Math.round(baseAmount * SPECIALTY_BOND_BONUS_MULTIPLIER);
  return { total, bonus: total - baseAmount };
}

export const AFFECTION_VN_CHOICE = 2;
export const AFFECTION_VN_INLINE_CHECK = 3;
export const AFFECTION_BOND_SCENE_BONUS = 5;
export const AFFECTION_PER_CORRECT = 5;
export const AFFECTION_MODULE_BONUS = 25;
export const AFFECTION_EXAM_BONUS = 40;
export const AFFECTION_LESSON_BONUS = 25;
export const AFFECTION_PERFECT_BONUS = 10;
