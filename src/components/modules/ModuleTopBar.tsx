"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Heart } from "lucide-react";
import { MODULE_DESCRIPTORS } from "@/data/topics";
import { getTrackLevelLabel, TRACKS } from "@/data/tracks";
import type { ModuleType, TrackId, TrackLevelId } from "@/types/learning";
import { getModuleAccentStyles, ModuleIcon } from "./ModuleIcon";

interface ModuleTopBarProps {
  trackId: TrackId;
  levelId?: TrackLevelId | null;
  topicId?: string;
  moduleType: ModuleType;
  topicTitle: string;
  progressLabel: string;
  progressPercent: number;
  sessionAffection?: number;
  hideSessionAffection?: boolean;
  rightSlot?: React.ReactNode;
}

export function ModuleTopBar({
  trackId,
  levelId = null,
  topicId,
  moduleType,
  topicTitle,
  progressLabel,
  progressPercent,
  sessionAffection = 0,
  hideSessionAffection = false,
  rightSlot,
}: ModuleTopBarProps) {
  const track = TRACKS[trackId];
  const levelLabel = getTrackLevelLabel(levelId);
  const modDesc = MODULE_DESCRIPTORS[moduleType];
  const modStyle = getModuleAccentStyles(moduleType);
  const backHref = topicId ? `/gebiet/${trackId}/${topicId}` : `/gebiet/${trackId}`;
  const backLabel = topicId ? "Lektion" : track.shortName;

  return (
    <div className="rounded-xl border border-[#E6E2DA] bg-white px-4 py-3 shadow-[0_1px_2px_rgba(31,30,29,0.03)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href={backHref}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{backLabel}</span>
          </Link>

          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${modStyle.pillBg}`}
          >
            <ModuleIcon type={moduleType} className="h-3.5 w-3.5" />
            <span>{modDesc.title}</span>
            <span className="hidden text-[#8C877E] sm:inline">· {modDesc.shortTag}</span>
          </span>

          <span className="hidden truncate text-xs font-medium text-[#8C877E] md:inline">
            {track.shortName}
            {levelLabel ? ` / ${levelLabel}` : ""} /{" "}
            <span className="text-[#6B6860]">{topicTitle}</span>
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {rightSlot}

          {!hideSessionAffection && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#C26D6A]">
              <Heart className="h-3 w-3 fill-[#C26D6A] text-[#C26D6A]" />+{sessionAffection} ♥
            </span>
          )}

          <span className="font-mono text-xs font-medium text-[#8C877E]">{progressLabel}</span>
        </div>
      </div>

      <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#ECE8E0]">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${Math.max(4, Math.min(100, progressPercent))}%`,
            backgroundColor: track.accentHex,
          }}
        />
      </div>
    </div>
  );
}
