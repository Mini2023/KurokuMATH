"use client";

import React from "react";
import { Heart } from "lucide-react";
import { getBondStatus } from "@/lib/bond";

interface AffectionBarProps {
  affection: number;
  compact?: boolean;
  minimal?: boolean;
  glowing?: boolean;
  className?: string;
}

export function AffectionBar({
  affection,
  compact = false,
  minimal = false,
  glowing = false,
  className = "",
}: AffectionBarProps) {
  const bond = getBondStatus(affection);

  if (minimal) {
    return (
      <div
        className={`rounded-lg border px-3 py-2 transition-colors duration-300 ${
          glowing
            ? "border-[#C26D6A]/60 bg-[#F6EAE9]"
            : "border-[#E6E2DA] bg-[#FDFCFB]"
        } ${className}`}
      >
        <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] font-medium">
          <span className="inline-flex items-center gap-1.5 text-[#6B6860]">
            <Heart
              className={`h-3 w-3 fill-[#C26D6A] text-[#C26D6A] transition-transform duration-300 ${
                glowing ? "scale-120" : ""
              }`}
            />
            <span className="font-semibold text-[#1F1E1D]">Rang {bond.level}</span>
          </span>
          <span className="font-mono text-[#C26D6A]">
            {bond.isMax ? `MAX · ${bond.affection} ♥` : `${bond.affection}/${bond.nextMin} ♥`}
          </span>
        </div>

        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#EFE7E6]">
          <div
            className="h-full rounded-full bg-[#C26D6A] transition-all duration-700 ease-out"
            style={{ width: `${Math.max(bond.progressPercent, bond.affection > 0 ? 5 : 0)}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl border transition-colors duration-300 ${
        glowing
          ? "border-[#C26D6A]/60 bg-[#F6EAE9]"
          : "border-[#E6E2DA] bg-[#FDFCFB]"
      } ${compact ? "px-3 py-2" : "px-3.5 py-2.5"} ${className}`}
    >
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Heart
            className={`h-3.5 w-3.5 fill-[#C26D6A] text-[#C26D6A] transition-transform duration-300 ${
              glowing ? "scale-120" : ""
            }`}
          />
          <span className="text-xs font-semibold text-[#1F1E1D]">Bond-Rang {bond.level}</span>
          <span className="rounded-full bg-[#F6EAE9] px-2 py-0.5 text-[10px] font-medium text-[#9E4F4C]">
            {bond.title}
          </span>
        </div>

        <div className="font-mono text-[11px] font-semibold text-[#C26D6A]">
          {bond.isMax ? `MAX (${bond.affection} ♥)` : `${bond.affection} / ${bond.nextMin} ♥`}
        </div>
      </div>

      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#EFE7E6]">
        <div
          className="h-full rounded-full bg-[#C26D6A] transition-all duration-700 ease-out"
          style={{ width: `${Math.max(bond.progressPercent, bond.affection > 0 ? 4 : 0)}%` }}
        />
      </div>

      {!compact && (
        <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#8C877E]">
          <span>
            {bond.isMax
              ? "Maximale Vertrautheit erreicht"
              : `Noch ${bond.pointsToNext} ♥ bis Rang ${bond.level + 1}`}
          </span>
          <span className="font-mono font-medium text-[#C26D6A]">{bond.progressPercent}%</span>
        </div>
      )}
    </div>
  );
}
