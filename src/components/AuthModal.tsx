"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  Cloud,
  CloudOff,
  Compass,
  HardDrive,
  Heart,
  LogOut,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { ALL_TOPICS, MODULE_ORDER } from "@/data/topics";
import { TRACKS } from "@/data/tracks";
import { TUTORS, TUTOR_ORDER } from "@/data/tutors";
import { TutorAvatar } from "./TutorAvatar";

export function AuthModal() {
  const {
    state,
    supabaseReady,
    authModalOpen,
    closeAuthModal,
    reopenOnboarding,
    setActiveTutor,
    updateLocalProfile,
    signInWithSupabase,
    signUpWithSupabase,
    signOut,
    resetProgress,
  } = useProgress();

  const [tab, setTab] = useState<"profile" | "auth">("profile");
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [nameInput, setNameInput] = useState(state.profile.displayName);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setNameInput(state.profile.displayName);
    setStatusMsg(null);
    setErrorMsg(null);
    setConfirmReset(false);
  }, [authModalOpen, state.profile.displayName]);

  if (!authModalOpen) return null;

  const completedCount = Object.keys(state.completedModules).length;
  const totalModules = ALL_TOPICS.length * MODULE_ORDER.length;
  const totalAffection = Object.values(state.tutorAffection).reduce((a, b) => a + b, 0);

  const handleSaveLocalName = (e: React.FormEvent) => {
    e.preventDefault();
    updateLocalProfile(nameInput);
    setStatusMsg("Profilname erfolgreich gespeichert.");
  };

  const handleSupabaseAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);
    setSubmitting(true);
    try {
      if (authMode === "login") {
        const res = await signInWithSupabase(email, password);
        if (res.error) setErrorMsg(res.error);
        else {
          setStatusMsg("Erfolgreich angemeldet – Cloud-Sync aktiv!");
          setTab("profile");
        }
      } else {
        const res = await signUpWithSupabase(email, password, nameInput);
        if (res.error) setErrorMsg(res.error);
        else setStatusMsg(res.message ?? "Account erstellt!");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={closeAuthModal}
        className="fixed inset-0 bg-[#1F1E1D]/25 backdrop-blur-[2px]"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E6E2DA] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1F1E1D] text-[#FAF9F6]">
              <User className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-serif text-lg font-semibold text-[#1F1E1D]">
                ∫ KurokuMATH Profil
              </h2>
              <p className="text-xs text-[#8C877E]">
                {state.profile.authMode === "supabase"
                  ? "Verbunden mit Supabase Cloud"
                  : "Lokale Speicherung aktiv"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Schließen"
            className="rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] p-1.5 text-[#6B6860] hover:text-[#1F1E1D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 gap-1 border-b border-[#E6E2DA] bg-[#F5F3EE] p-1.5 px-6">
          <button
            type="button"
            onClick={() => {
              setTab("profile");
              setErrorMsg(null);
              setStatusMsg(null);
            }}
            className={`rounded-lg py-2 text-xs font-medium transition-colors ${
              tab === "profile"
                ? "bg-white text-[#1F1E1D] shadow-[0_1px_2px_rgba(31,30,29,0.06)]"
                : "text-[#6B6860] hover:text-[#1F1E1D]"
            }`}
          >
            Profil &amp; Tutorin
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("auth");
              setErrorMsg(null);
              setStatusMsg(null);
            }}
            className={`rounded-lg py-2 text-xs font-medium transition-colors ${
              tab === "auth"
                ? "bg-white text-[#1F1E1D] shadow-[0_1px_2px_rgba(31,30,29,0.06)]"
                : "text-[#6B6860] hover:text-[#1F1E1D]"
            }`}
          >
            Login / Cloud-Sync
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {tab === "profile" ? (
            <div className="space-y-5">
              {/* Storage Status */}
              <div
                className={`flex items-center gap-3 rounded-xl border p-3.5 text-xs ${
                  state.profile.authMode === "supabase"
                    ? "border-[#C8DACF] bg-[#EDF3F0] text-[#3F6351]"
                    : "border-[#E6E2DA] bg-[#FAF9F6] text-[#1F1E1D]"
                }`}
              >
                {state.profile.authMode === "supabase" ? (
                  <Cloud className="h-4 w-4 shrink-0 text-[#4F7A65]" />
                ) : (
                  <HardDrive className="h-4 w-4 shrink-0 text-[#C96442]" />
                )}
                <div>
                  <div className="font-semibold">
                    {state.profile.authMode === "supabase"
                      ? `Angemeldet als ${state.profile.email}`
                      : "Lokale Speicherung aktiv (LocalStorage)"}
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#6B6860]">
                    XP, Streak, Bond-XP, aktive Tutorin und Study Notes werden automatisch
                    gesichert.
                  </p>
                </div>
              </div>

              {/* Mini Stats */}
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-3 text-center">
                  <div className="font-mono text-lg font-semibold text-[#1F1E1D]">{state.xp}</div>
                  <div className="text-[10px] font-medium text-[#8C877E] uppercase">XP</div>
                </div>
                <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-3 text-center">
                  <div className="font-mono text-lg font-semibold text-[#C26D6A]">
                    {totalAffection} ♥
                  </div>
                  <div className="text-[10px] font-medium text-[#8C877E] uppercase">Bond-XP</div>
                </div>
                <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-3 text-center">
                  <div className="font-mono text-lg font-semibold text-[#4F7A65]">
                    {completedCount}/{totalModules}
                  </div>
                  <div className="text-[10px] font-medium text-[#8C877E] uppercase">Module</div>
                </div>
              </div>

              {/* Modell A+: Freie Tutorinnen-Wahl jederzeit wechselbar */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-[#1F1E1D]">
                    Aktive Mathe-Tutorin (jederzeit wechselbar)
                  </label>
                  <span className="text-[10px] font-medium text-[#8C877E]">
                    +20 % Bond-XP im Lieblingsgebiet
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {TUTOR_ORDER.map((tutorId) => {
                    const tutor = TUTORS[tutorId];
                    const bonusTrack = TRACKS[tutor.bonusTrackId];
                    const isActive = state.activeTutorId === tutorId;

                    return (
                      <button
                        key={tutorId}
                        type="button"
                        onClick={() => {
                          setActiveTutor(tutorId);
                          setStatusMsg(
                            `${tutor.name} ist jetzt deine aktive Tutorin (+20 % Bond-XP in ${bonusTrack.shortName}).`
                          );
                        }}
                        className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                          isActive
                            ? "border-[#C96442] bg-[#F7ECE7]/55 ring-1 ring-[#C96442]/30"
                            : "border-[#E6E2DA] bg-[#FDFCFB] hover:border-[#D5CFC4] hover:bg-white"
                        }`}
                      >
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[#E6E2DA] bg-[#FAF9F6]">
                          <TutorAvatar
                            tutorId={tutorId}
                            emotion={isActive ? "happy" : "neutral"}
                            className="h-full w-full"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-xs font-semibold text-[#1F1E1D]">
                              {tutor.name}
                            </span>
                            {tutor.recommended && (
                              <Sparkles
                                className="h-3 w-3 shrink-0 text-[#C96442]"
                                aria-label="Empfohlen"
                              />
                            )}
                          </div>
                          <div className="mt-0.5 flex items-center gap-1 text-[10px] text-[#6B6860]">
                            <Heart className="h-2.5 w-2.5 shrink-0 fill-[#C26D6A] text-[#C26D6A]" />
                            <span className="truncate">+20 % · {bonusTrack.shortName}</span>
                          </div>
                        </div>

                        {isActive && (
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C96442] text-white">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Rename Form */}
              <form onSubmit={handleSaveLocalName} className="space-y-2">
                <label className="block text-xs font-medium text-[#6B6860]">Anzeigename</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Dein Name..."
                    className="flex-1 rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2 text-sm text-[#1F1E1D] outline-none focus:border-[#C96442] focus:ring-2 focus:ring-[#F7ECE7]"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#1F1E1D] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#353330]"
                  >
                    Speichern
                  </button>
                </div>
              </form>

              {statusMsg && (
                <div className="flex items-center gap-2 rounded-xl border border-[#C8DACF] bg-[#EDF3F0] px-3 py-2 text-xs font-medium text-[#3F6351]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{statusMsg}</span>
                </div>
              )}

              {/* Actions + Onboarding Test Button */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F0ECE4] pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={reopenOnboarding}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#C96442]/50 hover:text-[#1F1E1D]"
                  >
                    <Compass className="h-3.5 w-3.5 text-[#C96442]" />
                    <span>Onboarding testen</span>
                  </button>

                  {state.profile.authMode === "supabase" ? (
                    <button
                      type="button"
                      onClick={() => void signOut()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-white px-3 py-1.5 text-xs font-medium text-[#6B6860] hover:bg-[#FAF9F6] hover:text-[#1F1E1D]"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Abmelden
                    </button>
                  ) : (
                    <span className="hidden items-center gap-1 text-[11px] text-[#8C877E] sm:inline-flex">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#4F7A65]" />
                      Cloud-Schema bereit
                    </span>
                  )}
                </div>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#8C877E] hover:bg-[#F6EAE9] hover:text-[#9E4F4C]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Zurücksetzen
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        resetProgress();
                        setConfirmReset(false);
                        setStatusMsg("Lernfortschritt zurückgesetzt.");
                      }}
                      className="rounded-lg bg-[#B84A47] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#9E3C39]"
                    >
                      Wirklich löschen?
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-lg border border-[#E6E2DA] px-2.5 py-1.5 text-xs font-medium text-[#6B6860]"
                    >
                      Abbrechen
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {!supabaseReady && (
                <div className="flex items-start gap-2.5 rounded-xl border border-[#E7D5B3] bg-[#FAF3E6] p-3.5 text-xs text-[#7A5317]">
                  <CloudOff className="mt-0.5 h-4 w-4 shrink-0 text-[#B87B28]" />
                  <div>
                    <div className="font-semibold">Supabase noch nicht verbunden</div>
                    <p className="mt-1 leading-relaxed opacity-90">
                      Trage{" "}
                      <code className="rounded bg-white/70 px-1 font-mono">
                        NEXT_PUBLIC_SUPABASE_URL
                      </code>{" "}
                      und{" "}
                      <code className="rounded bg-white/70 px-1 font-mono">
                        NEXT_PUBLIC_SUPABASE_ANON_KEY
                      </code>{" "}
                      in <code className="rounded bg-white/70 px-1 font-mono">.env.local</code> ein.
                      Bis dahin speichert KurokuMATH alles lokal.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAuthMode("login")}
                  className={`flex-1 rounded-lg border py-2 text-xs font-medium ${
                    authMode === "login"
                      ? "border-[#C96442]/50 bg-[#F7ECE7] text-[#1F1E1D]"
                      : "border-[#E6E2DA] bg-white text-[#6B6860]"
                  }`}
                >
                  Anmelden
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("register")}
                  className={`flex-1 rounded-lg border py-2 text-xs font-medium ${
                    authMode === "register"
                      ? "border-[#C96442]/50 bg-[#F7ECE7] text-[#1F1E1D]"
                      : "border-[#E6E2DA] bg-white text-[#6B6860]"
                  }`}
                >
                  Registrieren
                </button>
              </div>

              <form onSubmit={handleSupabaseAuth} className="space-y-3">
                {authMode === "register" && (
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[#6B6860]">
                      Anzeigename
                    </label>
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      required
                      className="w-full rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2 text-sm text-[#1F1E1D] outline-none focus:border-[#C96442] focus:ring-2 focus:ring-[#F7ECE7]"
                    />
                  </div>
                )}
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#6B6860]">E-Mail</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@beispiel.de"
                    required
                    className="w-full rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2 text-sm text-[#1F1E1D] outline-none focus:border-[#C96442] focus:ring-2 focus:ring-[#F7ECE7]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#6B6860]">Passwort</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    minLength={6}
                    required
                    className="w-full rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2 text-sm text-[#1F1E1D] outline-none focus:border-[#C96442] focus:ring-2 focus:ring-[#F7ECE7]"
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-xl border border-[#E2C9C8] bg-[#F6EAE9] px-3 py-2 text-xs font-medium text-[#9E4F4C]">
                    {errorMsg}
                  </p>
                )}
                {statusMsg && (
                  <p className="rounded-xl border border-[#C8DACF] bg-[#EDF3F0] px-3 py-2 text-xs font-medium text-[#3F6351]">
                    {statusMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting || !supabaseReady}
                  className="w-full rounded-xl bg-[#C96442] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B55535] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {submitting
                    ? "Verbinde..."
                    : authMode === "login"
                      ? "Mit Supabase anmelden"
                      : "Cloud-Account erstellen"}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
