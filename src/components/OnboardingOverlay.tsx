"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Compass, Heart, Sparkles } from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { TRACKS } from "@/data/tracks";
import { TUTORS, TUTOR_ORDER } from "@/data/tutors";
import type { OnboardingLevelChoice, TutorId } from "@/types/learning";
import { TutorAvatar } from "./TutorAvatar";

interface LevelSurveyOption {
  id: OnboardingLevelChoice;
  title: string;
  subtitle: string;
  recommendationTag: string;
}

const SURVEY_OPTIONS: LevelSurveyOption[] = [
  {
    id: "grundlagen",
    title: "Grundlagen auffrischen",
    subtitle: "Brüche, Potenzen, Gleichungen umstellen & Funktionen-Basics sicher festigen.",
    recommendationTag: "Start-Vorschlag: Grundlagen",
  },
  {
    id: "fortgeschritten",
    title: "Fortgeschritten / Oberstufe",
    subtitle:
      "Differenzialrechnung, e- & ln-Funktionen, Integralrechnung und Funktionen direkt üben.",
    recommendationTag: "Start-Vorschlag: Analysis · Fortgeschritten",
  },
  {
    id: "vertiefung",
    title: "Vertiefung & Advanced",
    subtitle:
      "Höhere Analysis, Lineare Algebra, Stochastik sowie Komplexe & Quanten-Mathematik.",
    recommendationTag: "Start-Vorschlag: Vertiefung & Quanten-Mathe",
  },
];

export function OnboardingOverlay() {
  const { state, onboardingOpen, completeOnboarding, skipOnboarding } = useProgress();

  const [step, setStep] = useState<1 | 2>(1);
  const [selectedTutorId, setSelectedTutorId] = useState<TutorId>("sora");
  const [selectedLevel, setSelectedLevel] = useState<OnboardingLevelChoice>("fortgeschritten");

  useEffect(() => {
    if (onboardingOpen) {
      setStep(1);
      setSelectedTutorId(state.activeTutorId || "sora");
      setSelectedLevel(state.recommendedStart ?? "fortgeschritten");
    }
  }, [onboardingOpen, state.activeTutorId, state.recommendedStart]);

  useEffect(() => {
    if (!onboardingOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        skipOnboarding();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onboardingOpen, skipOnboarding]);

  if (!onboardingOpen) return null;

  const selectedTutor = TUTORS[selectedTutorId];

  const handleFinish = () => {
    completeOnboarding({
      tutorId: selectedTutorId,
      levelChoice: selectedLevel,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Willkommen bei KurokuMATH"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Warm Dimmed Editorial Backdrop */}
      <div className="fixed inset-0 bg-[#1F1E1D]/35 backdrop-blur-[3px]" />

      {/* Calm Editorial 2-Step Card */}
      <div className="animate-micro-bubble relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E6E2DA] bg-[#FAF9F6] shadow-2xl">
        {/* Top Bar: Wordmark + Step Indicator + Überspringen */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E6E2DA] bg-white px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-baseline gap-1">
              <span className="font-serif text-xl leading-none font-semibold text-[#C96442]">
                ∫
              </span>
              <span className="font-serif text-base font-semibold tracking-tight text-[#1F1E1D]">
                Kuroku
                <span className="font-sans text-sm font-semibold tracking-tight">MATH</span>
              </span>
            </span>

            <span className="text-[#D5CFC4]">|</span>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <span
                  className={`h-1.5 rounded-full transition-all ${
                    step === 1 ? "w-5 bg-[#C96442]" : "w-2 bg-[#C96442]/45"
                  }`}
                />
                <span
                  className={`h-1.5 rounded-full transition-all ${
                    step === 2 ? "w-5 bg-[#C96442]" : "w-2 bg-[#E6E2DA]"
                  }`}
                />
              </div>
              <span className="font-mono text-[11px] font-medium text-[#8C877E]">
                Schritt {step} von 2
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={skipOnboarding}
            className="rounded-lg px-2.5 py-1 text-xs font-medium text-[#8C877E] transition-colors hover:bg-[#F5F3EE] hover:text-[#1F1E1D]"
          >
            Überspringen
          </button>
        </div>

        {/* Step Body */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
          {step === 1 ? (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold tracking-wider text-[#C96442] uppercase">
                  Schritt 1 · Persönliche Begleitung
                </p>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1F1E1D] sm:text-3xl">
                  Wähle deine Mathe-Tutorin
                </h2>
                <p className="text-xs leading-relaxed text-[#6B6860] sm:text-sm">
                  Jede Tutorin begleitet dich durch alle Mathe-Gebiete, ist jederzeit im Profil
                  wechselbar und bringt dir in ihrem Lieblingsgebiet{" "}
                  <strong className="font-semibold text-[#1F1E1D]">+20 % Bond-XP</strong>.
                </p>
              </div>

              {/* 5 Tutors Selection Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {TUTOR_ORDER.map((tutorId) => {
                  const tutor = TUTORS[tutorId];
                  const bonusTrack = TRACKS[tutor.bonusTrackId];
                  const isSelected = selectedTutorId === tutorId;

                  return (
                    <button
                      key={tutorId}
                      type="button"
                      onClick={() => setSelectedTutorId(tutorId)}
                      aria-pressed={isSelected}
                      className={`group relative flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                        isSelected
                          ? "border-[#C96442] bg-white shadow-[0_4px_14px_rgba(201,100,66,0.12)] ring-2 ring-[#C96442]/18"
                          : "border-[#E6E2DA] bg-white hover:border-[#D5CFC4] hover:bg-[#FDFCFB]"
                      }`}
                    >
                      {/* Top row: Recommended badge + selected check */}
                      <div className="mb-2 flex items-center justify-between gap-1.5">
                        {tutor.recommendedBadge ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#E6C7BA] bg-[#F7ECE7] px-2 py-0.5 text-[10px] font-semibold text-[#B55535]">
                            <Sparkles className="h-2.5 w-2.5" />
                            <span>{tutor.recommendedBadge}</span>
                          </span>
                        ) : (
                          <span className="rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2 py-0.5 text-[10px] font-medium text-[#8C877E]">
                            {tutor.shortTrait}
                          </span>
                        )}

                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isSelected
                              ? "border-[#C96442] bg-[#C96442] text-white"
                              : "border-[#D5CFC4] bg-[#FAF9F6] text-transparent"
                          }`}
                        >
                          <Check className="h-3 w-3" />
                        </span>
                      </div>

                      {/* Avatar + Identity */}
                      <div className="flex items-end gap-3">
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#EFEAE0] bg-[#FAF9F6]">
                          <TutorAvatar
                            tutorId={tutorId}
                            emotion={isSelected ? "happy" : "neutral"}
                            className="h-full w-full"
                          />
                        </div>
                        <div className="min-w-0 flex-1 pb-0.5">
                          <h3 className="truncate font-serif text-base font-semibold text-[#1F1E1D]">
                            {tutor.name}
                          </h3>
                          <p className="mt-0.5 text-[11px] text-[#8C877E]">{tutor.shortTrait}</p>
                          <div className="mt-2 inline-flex max-w-full items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#F6EAE9] px-2 py-0.5 text-[10px] font-semibold text-[#9E4F4C]">
                            <Heart className="h-2.5 w-2.5 shrink-0 fill-[#C26D6A] text-[#C26D6A]" />
                            <span className="truncate">+20 % · {bonusTrack.shortName}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold tracking-wider text-[#C96442] uppercase">
                  Schritt 2 · Kurzer 1-Klick-Check
                </p>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1F1E1D] sm:text-3xl">
                  Wo stehst du gerade ungefähr?
                </h2>
                <p className="text-xs leading-relaxed text-[#6B6860] sm:text-sm">
                  Setzt nur deinen persönlichen Start-Vorschlag – alle 5 Gebiete und Level bleiben
                  jederzeit frei zugänglich.
                </p>
              </div>

              {/* 3 Large 1-Click Survey Cards */}
              <div className="space-y-3">
                {SURVEY_OPTIONS.map((option) => {
                  const isSelected = selectedLevel === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedLevel(option.id)}
                      aria-pressed={isSelected}
                      className={`flex w-full items-start justify-between gap-4 rounded-2xl border p-4 text-left transition-all sm:p-5 ${
                        isSelected
                          ? "border-[#C96442] bg-white shadow-[0_4px_14px_rgba(201,100,66,0.1)] ring-2 ring-[#C96442]/15"
                          : "border-[#E6E2DA] bg-white hover:border-[#D5CFC4] hover:bg-[#FDFCFB]"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-serif text-lg font-semibold text-[#1F1E1D]">
                            {option.title}
                          </h3>
                          {option.id === "fortgeschritten" && (
                            <span className="rounded-full border border-[#C8DACF] bg-[#EDF3F0] px-2 py-0.5 text-[10px] font-semibold text-[#3F6351]">
                              Direkt spielbar
                            </span>
                          )}
                        </div>
                        <p className="text-xs leading-relaxed text-[#6B6860] sm:text-sm">
                          {option.subtitle}
                        </p>
                        <div className="pt-1">
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#8C877E]">
                            <Compass className="h-3 w-3 text-[#C96442]" />
                            <span>{option.recommendationTag}</span>
                          </span>
                        </div>
                      </div>

                      <span
                        className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isSelected
                            ? "border-[#C96442] bg-[#C96442] text-white"
                            : "border-[#D5CFC4] bg-[#FAF9F6] text-transparent"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E2DA] bg-white px-5 py-4 sm:px-7">
          {step === 1 ? (
            <>
              <div className="flex items-center gap-2 text-xs text-[#6B6860]">
                <span className="font-medium text-[#1F1E1D]">{selectedTutor.name}</span>
                <span className="text-[#D5CFC4]">·</span>
                <span>Bonus in {TRACKS[selectedTutor.bonusTrackId].name}</span>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-2.5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(31,30,29,0.08)] transition-colors hover:bg-[#B55535]"
              >
                <span>Weiter</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] px-4 py-2.5 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Zurück</span>
              </button>

              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-6 py-2.5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(31,30,29,0.08)] transition-colors hover:bg-[#B55535]"
              >
                <span>Loslegen</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
