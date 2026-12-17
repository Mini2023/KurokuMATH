import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

const TUTOR_ASSET_FOLDERS: Record<string, string> = {
  sora: "Mathe",
  kuroha: "Physik",
  akane: "Chemie",
  midori: "Bio",
  haruka: "NWT",
};

const KNOWN_EMOTIONS = new Set([
  "neutral",
  "thinking",
  "strict",
  "happy",
  "smug",
  "blush",
  "explaining",
  "surprised",
  "sigh",
]);

const KNOWN_POSE_SLOTS = ["lean_desk", "sit_desk"] as const;

function isKnownSpriteAssetKey(name: string): boolean {
  if (KNOWN_EMOTIONS.has(name)) return true;
  for (const pose of KNOWN_POSE_SLOTS) {
    if (name === pose) return true;
    if (name.startsWith(`${pose}_`)) {
      const emotionPart = name.slice(pose.length + 1);
      if (KNOWN_EMOTIONS.has(emotionPart)) return true;
    }
  }
  return false;
}

/**
 * Scans `public/characters/<folder>/*.webp` at dev/build startup so the client-side
 * sprite resolver knows exactly which ComfyUI emotion & pose assets (`lean_desk`,
 * `sit_desk`, `<pose>_<emotion>`) exist on disk and never triggers 404 console errors.
 */
function buildTutorSpritesManifest(): Record<string, string[]> {
  const manifest: Record<string, string[]> = {};
  const charactersRoot = path.join(__dirname, "public", "characters");

  for (const [tutorId, folder] of Object.entries(TUTOR_ASSET_FOLDERS)) {
    const dir = path.join(charactersRoot, folder);
    try {
      const entries = fs.readdirSync(dir);
      const assetKeys = entries
        .filter((file) => file.endsWith(".webp"))
        .map((file) => file.slice(0, -5))
        .filter((name) => isKnownSpriteAssetKey(name));
      manifest[tutorId] = assetKeys.length > 0 ? assetKeys : ["neutral"];
    } catch {
      manifest[tutorId] = ["neutral"];
    }
  }

  return manifest;
}

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_TUTOR_SPRITES_MANIFEST: JSON.stringify(buildTutorSpritesManifest()),
  },
};

export default nextConfig;
