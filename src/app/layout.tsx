import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { ProgressProvider } from "@/context/ProgressContext";
import { Navbar } from "@/components/Navbar";
import { BondDrawer } from "@/components/BondDrawer";
import { AuthModal } from "@/components/AuthModal";
import { OnboardingOverlay } from "@/components/OnboardingOverlay";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "∫ KurokuMATH · Interaktive Mathematik-Lernplattform",
  description:
    "Ruhige, interaktive Mathematik-Lernplattform mit persönlicher Tutorin – Grundlagen, Analysis, Lineare Algebra & Geometrie, Stochastik und Angewandte & Quanten-Mathe.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${inter.variable} ${sourceSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#FAF9F6] text-[#1F1E1D] antialiased selection:bg-[#F7ECE7] selection:text-[#1F1E1D]">
        <ProgressProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-20 sm:px-6 lg:px-8">
              {children}
            </main>
            <footer className="border-t border-[#E6E2DA] bg-[#FDFCFB] py-6">
              <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#8C877E] sm:flex-row sm:px-6 lg:px-8">
                <span className="inline-flex items-center gap-1.5">
                  <span className="font-serif text-base leading-none font-semibold text-[#C96442]">
                    ∫
                  </span>
                  <strong className="font-serif text-sm font-semibold text-[#1F1E1D]">
                    KurokuMATH
                  </strong>
                  <span>· Pure Math</span>
                </span>
                <span>
                  Grundlagen · Analysis · Lineare Algebra · Stochastik · Quanten-Mathe
                </span>
              </div>
            </footer>
          </div>
          <OnboardingOverlay />
          <BondDrawer />
          <AuthModal />
        </ProgressProvider>
      </body>
    </html>
  );
}
