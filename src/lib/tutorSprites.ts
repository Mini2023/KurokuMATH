import type {
  BaseTutorEmotion,
  StagePosition,
  TutorEmotion,
  TutorId,
  TutorPoseSlot,
} from "@/types/learning";

export const ALL_TUTOR_EMOTIONS: readonly TutorEmotion[] = [
  "neutral",
  "thinking",
  "strict",
  "happy",
  "smug",
  "blush",
  "explaining",
  "surprised",
  "sigh",
] as const;

export const BASE_TUTOR_EMOTIONS: readonly BaseTutorEmotion[] = [
  "neutral",
  "thinking",
  "strict",
  "happy",
] as const;

/** Prepared ComfyUI full-pose asset slots resolved with zero-404 fallback */
export const TUTOR_POSE_SLOTS: readonly TutorPoseSlot[] = [
  "lean_desk",
  "sit_desk",
] as const;

/** Maps each pure-math tutorId to its asset directory inside `/public/characters/` */
export const TUTOR_ASSET_FOLDERS: Record<
  TutorId,
  "Mathe" | "Physik" | "Chemie" | "Bio" | "NWT"
> = {
  sora: "Mathe",
  kuroha: "Physik",
  akane: "Chemie",
  midori: "Bio",
  haruka: "NWT",
};

/**
 * Semantic fallback order for all 9 emotion states down to the 4 guaranteed
 * base sprites (`happy`, `thinking`, `strict`, `neutral`).
 */
export const EMOTION_FALLBACK_CHAIN: Record<TutorEmotion, readonly TutorEmotion[]> = {
  neutral: ["neutral"],
  thinking: ["thinking", "neutral"],
  strict: ["strict", "neutral"],
  happy: ["happy", "neutral"],
  smug: ["smug", "happy", "strict", "neutral"],
  blush: ["blush", "happy", "thinking", "neutral"],
  explaining: ["explaining", "neutral", "thinking"],
  surprised: ["surprised", "thinking", "happy", "neutral"],
  sigh: ["sigh", "strict", "thinking", "neutral"],
};

const KNOWN_EMOTION_SET = new Set<string>(ALL_TUTOR_EMOTIONS);

function isKnownSpriteKey(key: string): boolean {
  if (KNOWN_EMOTION_SET.has(key)) return true;
  for (const pose of TUTOR_POSE_SLOTS) {
    if (key === pose) return true;
    if (key.startsWith(`${pose}_`) && KNOWN_EMOTION_SET.has(key.slice(pose.length + 1))) {
      return true;
    }
  }
  return false;
}

function isDedicatedPoseSlot(pose?: StagePosition): pose is TutorPoseSlot {
  return pose === "lean_desk" || pose === "sit_desk";
}

const DEFAULT_AVAILABLE_ASSETS: Record<TutorId, readonly string[]> = {
  sora: BASE_TUTOR_EMOTIONS,
  kuroha: BASE_TUTOR_EMOTIONS,
  midori: BASE_TUTOR_EMOTIONS,
  akane: BASE_TUTOR_EMOTIONS,
  haruka: BASE_TUTOR_EMOTIONS,
};

function parseSpriteManifest(): Record<TutorId, Set<string>> {
  const raw = process.env.NEXT_PUBLIC_TUTOR_SPRITES_MANIFEST;
  let parsed: Record<string, string[]> | null = null;

  if (raw) {
    try {
      parsed = JSON.parse(raw) as Record<string, string[]>;
    } catch {
      parsed = null;
    }
  }

  const result = {} as Record<TutorId, Set<string>>;

  for (const tutorId of Object.keys(TUTOR_ASSET_FOLDERS) as TutorId[]) {
    const fromEnv = parsed?.[tutorId];
    const list =
      Array.isArray(fromEnv) && fromEnv.length > 0
        ? fromEnv.filter((key) => isKnownSpriteKey(key))
        : [...DEFAULT_AVAILABLE_ASSETS[tutorId]];

    result[tutorId] = new Set<string>(list.length > 0 ? list : ["neutral"]);
  }

  return result;
}

const AVAILABLE_SPRITE_SETS: Record<TutorId, Set<string>> = parseSpriteManifest();

export interface ResolvedTutorSprite {
  tutorId: TutorId;
  requested: TutorEmotion;
  requestedPose?: StagePosition;
  resolved: TutorEmotion;
  resolvedAssetKey: string;
  isFallback: boolean;
  usedDedicatedPoseAsset: boolean;
  src: string;
}

/**
 * Resolves a tutor's sprite URL with automatic zero-404 fallback for:
 * 1) Dedicated ComfyUI pose slots (`lean_desk`, `sit_desk`): checks
 *    `<pose>_<emotion>.webp` (walking emotion fallback chain) -> `<pose>.webp` ->
 *    standard standing emotion fallback chain.
 * 2) Extended ComfyUI emotions (`smug`, `blush`, `explaining`, `surprised`, `sigh`).
 */
export function resolveTutorSprite(
  tutorId: TutorId,
  emotion: TutorEmotion = "neutral",
  pose?: StagePosition
): ResolvedTutorSprite {
  const folder = TUTOR_ASSET_FOLDERS[tutorId] ?? "Mathe";
  const available = AVAILABLE_SPRITE_SETS[tutorId] ?? new Set<string>(["neutral"]);
  const chain = EMOTION_FALLBACK_CHAIN[emotion] ?? ["neutral"];

  // 1) Check dedicated ComfyUI pose asset slots (`lean_desk` / `sit_desk`) first
  if (isDedicatedPoseSlot(pose)) {
    for (const candidate of chain) {
      const posedKey = `${pose}_${candidate}`;
      if (available.has(posedKey)) {
        return {
          tutorId,
          requested: emotion,
          requestedPose: pose,
          resolved: candidate,
          resolvedAssetKey: posedKey,
          isFallback: candidate !== emotion,
          usedDedicatedPoseAsset: true,
          src: `/characters/${folder}/${posedKey}.webp`,
        };
      }
    }

    if (available.has(pose)) {
      return {
        tutorId,
        requested: emotion,
        requestedPose: pose,
        resolved: emotion,
        resolvedAssetKey: pose,
        isFallback: false,
        usedDedicatedPoseAsset: true,
        src: `/characters/${folder}/${pose}.webp`,
      };
    }
  }

  // 2) Standard standing sprite resolution across the emotion fallback chain
  const resolved: TutorEmotion =
    chain.find((candidate) => available.has(candidate)) ??
    (available.has("neutral") ? "neutral" : "neutral");

  return {
    tutorId,
    requested: emotion,
    requestedPose: pose,
    resolved,
    resolvedAssetKey: resolved,
    isFallback: resolved !== emotion || isDedicatedPoseSlot(pose),
    usedDedicatedPoseAsset: false,
    src: `/characters/${folder}/${resolved}.webp`,
  };
}

/**
 * Public sprite resolver returning the zero-404 WebP path for any of the 9
 * `TutorEmotion` states and optional `StagePosition` pose slots.
 */
export function getTutorSprite(
  tutorId: TutorId,
  emotion: TutorEmotion = "neutral",
  pose?: StagePosition
): string {
  return resolveTutorSprite(tutorId, emotion, pose).src;
}

/** Last-resort fallback portrait if an image fails to load unexpectedly */
export function getTutorReferenceSprite(tutorId: TutorId): string {
  const folder = TUTOR_ASSET_FOLDERS[tutorId] ?? "Mathe";
  return `/characters/${folder}/reference.jpg`;
}

/** Returns only the deduplicated URLs of sprites & pose assets that actually exist on disk */
export function getAvailableTutorSpriteUrls(tutorId: TutorId): string[] {
  const folder = TUTOR_ASSET_FOLDERS[tutorId] ?? "Mathe";
  const available = AVAILABLE_SPRITE_SETS[tutorId] ?? new Set<string>(["neutral"]);
  return Array.from(available).map((assetKey) => `/characters/${folder}/${assetKey}.webp`);
}
