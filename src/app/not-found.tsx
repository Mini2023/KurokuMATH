import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center justify-center py-20 text-center">
      <div className="w-full rounded-2xl border border-[#E6E2DA] bg-white p-8 shadow-[0_1px_2px_rgba(31,30,29,0.04)]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#E6C7BA] bg-[#F7ECE7] text-[#C96442]">
          <Compass className="h-5 w-5" />
        </div>
        <h1 className="mt-4 font-serif text-2xl font-semibold text-[#1F1E1D]">
          Seite nicht gefunden
        </h1>
        <p className="mt-2 text-sm text-[#6B6860]">
          Dieses Gebiet oder diese Lektion existiert leider nicht im KurokuMATH-Lernpfad.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B55535]"
        >
          <ArrowLeft className="h-4 w-4" />
          Zurück zum Dashboard
        </Link>
      </div>
    </div>
  );
}
