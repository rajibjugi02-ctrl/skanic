"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  Film,
  Flame,
  Palette,
  Sparkles,
  Wrench,
} from "lucide-react";
import { MAJORS_DATA } from "@/data/skanicData";
import { MAJOR_THEMES } from "@/lib/major-themes";
import type { MajorCode } from "@/lib/types";

function MajorIcon({ code }: { code: MajorCode }) {
  switch (code) {
    case "PPLG":
      return <Code2 className="h-5 w-5" />;
    case "Animasi":
      return <Palette className="h-5 w-5" />;
    case "BCF":
      return <Film className="h-5 w-5" />;
    case "TO":
      return <Wrench className="h-5 w-5" />;
    case "TPFL":
      return <Flame className="h-5 w-5" />;
  }
}

const VALID_CODES = new Set<MajorCode>(["PPLG", "Animasi", "BCF", "TO", "TPFL"]);

export function ExploreMajorsClient() {
  const searchParams = useSearchParams();
  const majorParam = searchParams.get("major") as MajorCode | null;

  const [selectedMajor, setSelectedMajor] = useState<MajorCode>(
    majorParam && VALID_CODES.has(majorParam) ? majorParam : "PPLG"
  );

  useEffect(() => {
    if (majorParam && VALID_CODES.has(majorParam)) {
      setSelectedMajor(majorParam);
    }
  }, [majorParam]);

  const currentMajor =
    MAJORS_DATA.find((m) => m.code === selectedMajor) ?? MAJORS_DATA[0];
  const theme = MAJOR_THEMES[currentMajor.code];

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 pb-24 sm:px-6 sm:py-8">
      {/* Top Action Bar */}
      <div className="-mt-10 relative z-20 flex flex-col gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white p-2.5 shadow-lg shadow-slate-900/5 sm:flex-row sm:items-center sm:justify-between sm:px-3">
        <div className="flex items-center justify-between gap-2 px-1 sm:px-0">
          <span className="rounded-xl bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0F172A] sm:text-sm">
            Daftar 5 Jurusan
          </span>
        </div>

        <Link
          href="/eksplor-jurusan/kuis"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] sm:w-auto sm:py-2 sm:text-sm"
        >
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>Ikuti Kuis Minat Jurusan</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </Link>
      </div>

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Major Selector Sidebar (Clean wrap on mobile so none are cut off, vertical stack on desktop) */}
        <div className="flex flex-wrap gap-2 lg:col-span-4 lg:grid lg:grid-cols-1 lg:gap-2.5">
          {MAJORS_DATA.map((major) => {
            const active = major.code === selectedMajor;
            const itemTheme = MAJOR_THEMES[major.code];
            return (
              <button
                key={major.code}
                type="button"
                onClick={() => setSelectedMajor(major.code)}
                className={`flex min-h-[44px] flex-1 basis-[calc(33.333%-0.5rem)] items-center justify-center gap-2 rounded-2xl border px-3 py-2 text-left transition-all sm:flex-none sm:basis-auto sm:justify-start sm:px-3.5 sm:py-2.5 lg:w-full lg:gap-3 lg:p-4 ${
                  active
                    ? `bg-white shadow-sm ${itemTheme.activeBorder}`
                    : "border-[#E2E8F0] bg-white hover:border-slate-300"
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors lg:h-10 lg:w-10 ${
                    active ? itemTheme.iconBg : `${itemTheme.surfaceBg} ${itemTheme.accentText}`
                  }`}
                >
                  <MajorIcon code={major.code} />
                </div>
                <div className="min-w-0">
                  <p className="font-heading text-xs font-bold text-[#0F172A] sm:text-sm">
                    {major.code}
                  </p>
                  <p className="hidden truncate text-xs text-[#475569] lg:block">
                    {major.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Major Detail Panel */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMajor.code}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className={`space-y-6 rounded-3xl border bg-white p-5 shadow-2xs sm:p-8 ${theme.cardBorder}`}
            >
              <div>
                <div
                  className={`inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold ${theme.badgeBg}`}
                >
                  <MajorIcon code={currentMajor.code} />
                  <span>{currentMajor.code}</span>
                </div>
                <h2 className="mt-3 font-heading text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                  {currentMajor.name}
                </h2>
                <p className={`mt-1 text-sm font-semibold ${theme.accentText}`}>
                  {currentMajor.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {currentMajor.description}
                </p>
              </div>

              {/* Achievements Pills */}
              <div className="flex flex-wrap gap-2">
                {currentMajor.achievements.map((ach) => (
                  <span
                    key={ach}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${theme.badgeBg}`}
                  >
                    <Award className={`h-3.5 w-3.5 shrink-0 ${theme.checkColor}`} />
                    <span>{ach}</span>
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <div className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                    Materi & Fokus Pembelajaran
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {currentMajor.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2 text-sm text-[#0F172A]"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${theme.checkColor}`}
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4">
                  <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#475569]">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>Prospek Karir Lulusan</span>
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {currentMajor.careerProspects.map((career) => (
                      <li
                        key={career}
                        className="flex items-start gap-2 text-sm text-[#0F172A]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: theme.hexPrimary }}
                        />
                        <span>{career}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                  Perangkat & Teknologi yang Dipelajari
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {currentMajor.toolsAndTech.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`rounded-2xl border p-4 ${theme.highlightBox}`}>
                <p className="text-xs font-bold">
                  Contoh Proyek Unggulan Siswa
                </p>
                <p className="mt-1 text-sm font-medium text-[#0F172A]">
                  {currentMajor.highlightProject}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}
