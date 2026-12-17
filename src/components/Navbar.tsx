"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Heart, User, Zap } from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { TUTORS } from "@/data/tutors";

export function Navbar() {
  const pathname = usePathname();
  const { state, hydrated, openBondDrawer, openAuthModal } = useProgress();

  const totalAffection = hydrated
    ? Object.values(state.tutorAffection).reduce((a, b) => a + b, 0)
    : 0;
  const activeTutor = TUTORS[hydrated ? state.activeTutorId : "sora"];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E2DA] bg-[#FDFCFB]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Minimalist Editorial Wordmark + Primary Nav */}
        <div className="flex items-center gap-6">
          <Link href="/" className="group inline-flex items-baseline gap-1.5">
            <span className="font-serif text-2xl leading-none font-semibold text-[#C96442] transition-transform duration-200 group-hover:-translate-y-0.5">
              ∫
            </span>
            <span className="font-serif text-xl font-semibold tracking-tight text-[#1F1E1D]">
              Kuroku
              <span className="font-sans text-[17px] font-semibold tracking-tight">MATH</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            <Link
              href="/"
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                pathname === "/"
                  ? "bg-[#F5F3EE] text-[#1F1E1D]"
                  : "text-[#6B6860] hover:bg-[#F5F3EE]/70 hover:text-[#1F1E1D]"
              }`}
            >
              Gebiete
            </Link>
            <button
              type="button"
              onClick={() => openBondDrawer(activeTutor.id)}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-[#6B6860] transition-colors hover:bg-[#F6EAE9]/70 hover:text-[#1F1E1D]"
            >
              <Heart className="h-3.5 w-3.5 text-[#C26D6A]" />
              <span>Tutorinnen &amp; Bonds</span>
            </button>
          </nav>
        </div>

        {/* Quiet Counter Badges & Account */}
        <div className="flex items-center gap-2">
          {/* Streak */}
          <div
            title="Lern-Streak in Tagen"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2DA] bg-white px-2.5 py-1 text-xs font-medium text-[#6B6860]"
          >
            <Flame className="h-3.5 w-3.5 text-[#C96442]" />
            <span className="font-mono font-semibold text-[#1F1E1D]">
              {hydrated ? state.streak : 1}
            </span>
            <span className="hidden text-[#8C877E] sm:inline">Tage</span>
          </div>

          {/* Total XP */}
          <div
            title="Gesammelte Erfahrungs-Punkte"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2DA] bg-white px-2.5 py-1 text-xs font-medium text-[#6B6860]"
          >
            <Zap className="h-3.5 w-3.5 text-[#8C877E]" />
            <span className="font-mono font-semibold text-[#1F1E1D]">
              {hydrated ? state.xp : 0}
            </span>
            <span className="hidden text-[#8C877E] sm:inline">XP</span>
          </div>

          {/* Total Affection in Hearts (opens Tutorinnen & Bonds) */}
          <button
            type="button"
            onClick={() => openBondDrawer(activeTutor.id)}
            title={`Gesammelte Bond-Punkte: ${totalAffection} ♥ · Aktive Tutorin: ${activeTutor.name}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2DA] bg-white px-2.5 py-1 text-xs font-semibold text-[#C26D6A] transition-colors hover:border-[#C26D6A]/50 hover:bg-[#F6EAE9]/60"
          >
            <Heart className="h-3.5 w-3.5 fill-[#C26D6A] text-[#C26D6A]" />
            <span className="font-mono">{totalAffection} ♥</span>
          </button>

          {/* Account & Tutor Switcher Button */}
          <button
            type="button"
            onClick={openAuthModal}
            title={`Profil & Tutorin (${activeTutor.name})`}
            className="inline-flex items-center gap-2 rounded-full border border-[#E6E2DA] bg-white py-1 pr-3 pl-1.5 text-xs font-medium text-[#1F1E1D] transition-colors hover:border-[#D5CFC4] hover:bg-[#F5F3EE]/60"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1F1E1D] text-[#FAF9F6]">
              <User className="h-3.5 w-3.5" />
            </span>
            <span className="hidden max-w-[110px] truncate sm:inline">
              {hydrated ? state.profile.displayName : "Lernprofil"}
            </span>
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                state.profile.authMode === "supabase" ? "bg-[#4F7A65]" : "bg-[#C96442]"
              }`}
              title={
                state.profile.authMode === "supabase"
                  ? "Supabase Cloud Sync aktiv"
                  : "Lokales Profil (LocalStorage)"
              }
            />
          </button>
        </div>
      </div>
    </header>
  );
}
