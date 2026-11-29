"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  Film,
  Flame,
  Palette,
  RotateCcw,
  Sparkles,
  Wrench,
} from "lucide-react";
import { INTEREST_QUIZ, MAJORS_DATA } from "@/data/skanicData";
import type { MajorCode } from "@/lib/types";

const MAJOR_THEMES: Record<
  MajorCode,
  {
    activeBorder: string;
    iconBg: string;
    badgeBg: string;
    checkColor: string;
    highlightBox: string;
  }
> = {
  PPLG: {
    activeBorder: "border-[#2563EB] ring-1 ring-[#2563EB]",
    iconBg: "bg-[#2563EB] text-white",
    badgeBg: "bg-sky-50 text-[#2563EB]",
    checkColor: "text-[#2563EB]",
    highlightBox: "border-sky-100 bg-sky-50/60 text-[#2563EB]",
  },
  Animasi: {
    activeBorder: "border-violet-500 ring-1 ring-violet-500",
    iconBg: "bg-violet-600 text-white",
    badgeBg: "bg-violet-50 text-violet-700",
    checkColor: "text-violet-600",
    highlightBox: "border-violet-100 bg-violet-50/60 text-violet-700",
  },
  BCF: {
    activeBorder: "border-rose-500 ring-1 ring-rose-500",
    iconBg: "bg-rose-600 text-white",
    badgeBg: "bg-rose-50 text-rose-700",
    checkColor: "text-rose-600",
    highlightBox: "border-rose-100 bg-rose-50/60 text-rose-700",
  },
  TO: {
    activeBorder: "border-[#2563EB] ring-1 ring-[#2563EB]",
    iconBg: "bg-[#2563EB] text-white",
    badgeBg: "bg-teal-50 text-[#2563EB]",
    checkColor: "text-[#2563EB]",
    highlightBox: "border-teal-100 bg-teal-50/60 text-[#2563EB]",
  },
  TPFL: {
    activeBorder: "border-[#F59E0B] ring-1 ring-[#F59E0B]",
    iconBg: "bg-[#F59E0B] text-white",
    badgeBg: "bg-amber-50 text-amber-700",
    checkColor: "text-[#F59E0B]",
    highlightBox: "border-amber-100 bg-amber-50/60 text-amber-700",
  },
};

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

export function ExploreMajorsClient() {
  const [activeTab, setActiveTab] = useState<"majors" | "quiz">("majors");
  const [selectedMajor, setSelectedMajor] = useState<MajorCode>("PPLG");
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const currentMajor =
    MAJORS_DATA.find((m) => m.code === selectedMajor) ?? MAJORS_DATA[0];
  const theme = MAJOR_THEMES[currentMajor.code];

  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round(
    (answeredCount / INTEREST_QUIZ.length) * 100
  );
  const allAnswered = answeredCount === INTEREST_QUIZ.length;

  const quizRecommendation = useMemo(() => {
    if (!allAnswered) return null;

    const scores: Record<MajorCode, number> = {
      PPLG: 0,
      Animasi: 0,
      BCF: 0,
      TO: 0,
      TPFL: 0,
    };

    for (const q of INTEREST_QUIZ) {
      const chosenId = answers[q.id];
      const option = q.options.find((opt) => opt.id === chosenId);
      if (!option) continue;
      for (const [code, weight] of Object.entries(option.weights)) {
        scores[code as MajorCode] += weight ?? 0;
      }
    }

    const sorted = (Object.entries(scores) as [MajorCode, number][]).sort(
      (a, b) => b[1] - a[1]
    );
    const topCode = sorted[0]?.[0] ?? "PPLG";
    const major = MAJORS_DATA.find((m) => m.code === topCode) ?? MAJORS_DATA[0];

    return {
      major,
      scores: sorted,
    };
  }, [answers, allAnswered]);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 pb-24 sm:px-6 sm:py-8">
      {/* Tab Switcher Bar */}
      <div className="-mt-10 relative z-20 flex w-fit rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-lg shadow-slate-900/5">
        <button
          type="button"
          onClick={() => setActiveTab("majors")}
          className={`relative rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === "majors"
              ? "text-[#0F172A]"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          {activeTab === "majors" && (
            <motion.span
              layoutId="majors-tab-pill"
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="absolute inset-0 rounded-xl bg-[#F8FAFC]"
            />
          )}
          <span className="relative z-10">Daftar Jurusan</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("quiz")}
          className={`relative inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === "quiz"
              ? "text-[#2563EB]"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          {activeTab === "quiz" && (
            <motion.span
              layoutId="majors-tab-pill"
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="absolute inset-0 rounded-xl bg-teal-50"
            />
          )}
          <Sparkles className="relative z-10 h-3.5 w-3.5" />
          <span className="relative z-10">Kuis Minat Jurusan</span>
        </button>
      </div>

      {activeTab === "majors" ? (
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Major Selector Sidebar (Horizontal scrollable pill bar on mobile, vertical stack on desktop) */}
          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 lg:col-span-4 lg:grid lg:grid-cols-1 lg:gap-2.5 lg:overflow-visible lg:pb-0">
            {MAJORS_DATA.map((major) => {
              const active = major.code === selectedMajor;
              const itemTheme = MAJOR_THEMES[major.code];
              return (
                <button
                  key={major.code}
                  type="button"
                  onClick={() => setSelectedMajor(major.code)}
                  className={`flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-2xl border px-3.5 py-2.5 text-left transition-all lg:w-full lg:gap-3 lg:p-4 lg:whitespace-normal ${
                    active
                      ? `bg-white shadow-sm ${itemTheme.activeBorder}`
                      : "border-[#E2E8F0] bg-white hover:border-slate-300"
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors lg:h-10 lg:w-10 ${
                      active ? itemTheme.iconBg : "bg-[#F8FAFC] text-[#475569]"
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

          {/* Major Detail Panel with smooth AnimatePresence switching */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMajor.code}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="space-y-6 rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs sm:p-8"
              >
                <div>
                  <div
                    className={`inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold ${theme.badgeBg}`}
                  >
                    <MajorIcon code={currentMajor.code} />
                    <span>{currentMajor.code}</span>
                  </div>
                  <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0F172A]">
                    {currentMajor.name}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-[#F59E0B]">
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
                      className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800"
                    >
                      <Award className="h-3.5 w-3.5 text-[#F59E0B]" />
                      <span>{ach}</span>
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" />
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
      ) : (
        <section className="space-y-5">
          {/* Animated Quiz Progress Bar */}
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#475569]">
              <span>Progres Kuis Minat Jurusan</span>
              <span className="text-[#2563EB]">
                {answeredCount} / {INTEREST_QUIZ.length} Pertanyaan ({progressPercent}%)
              </span>
            </div>
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#F8FAFC]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#2563EB]"
              />
            </div>
          </div>

          {/* Quiz Questions */}
          <div className="space-y-4">
            {INTEREST_QUIZ.map((q, qIdx) => (
              <div
                key={q.id}
                className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-2xs sm:p-6"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Pertanyaan {qIdx + 1} dari {INTEREST_QUIZ.length}
                </p>
                <h3 className="mt-1 font-heading text-base font-bold text-[#0F172A] sm:text-lg">
                  {q.question}
                </h3>

                <div className="mt-4 grid grid-cols-1 gap-2.5">
                  {q.options.map((opt) => {
                    const checked = answers[q.id] === opt.id;
                    return (
                      <motion.button
                        key={opt.id}
                        type="button"
                        whileTap={{ scale: 0.985 }}
                        whileHover={{ scale: 1.005 }}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))
                        }
                        className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left text-sm transition-colors ${
                          checked
                            ? "border-[#2563EB] bg-teal-50/40 font-semibold text-[#0F172A] ring-1 ring-[#2563EB]"
                            : "border-[#E2E8F0] bg-white text-[#475569] hover:border-slate-300"
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            checked
                              ? "border-[#2563EB] bg-[#2563EB]"
                              : "border-slate-300"
                          }`}
                        >
                          {checked && (
                            <span className="h-1.5 w-1.5 rounded-full bg-white" />
                          )}
                        </span>
                        <span>{opt.label}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Quiz Result with Spring Pop-in */}
          {quizRecommendation ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="rounded-3xl border border-teal-200 bg-white p-6 shadow-md sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                      MAJOR_THEMES[quizRecommendation.major.code].badgeBg
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Rekomendasi Jurusan Untukmu</span>
                  </span>
                  <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0F172A]">
                    {quizRecommendation.major.code} &mdash;{" "}
                    {quizRecommendation.major.name}
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm text-[#475569]">
                    {quizRecommendation.major.description}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMajor(quizRecommendation.major.code);
                      setActiveTab("majors");
                    }}
                    className="rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                  >
                    Lihat Detail {quizRecommendation.major.code}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnswers({})}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#475569] hover:bg-slate-50"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Ulangi Kuis</span>
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-5">
                {quizRecommendation.scores.map(([code, score]) => (
                  <div
                    key={code}
                    className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-3 text-center"
                  >
                    <p className="text-xs font-bold text-[#475569]">{code}</p>
                    <p className="mt-0.5 font-heading text-lg font-extrabold text-[#2563EB]">
                      {score} pts
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 text-xs text-[#475569]">
                Ingin memperbarui minat jurusan di biodata?{" "}
                <Link
                  href="/onboarding?mode=edit"
                  className="font-semibold text-[#2563EB] hover:underline"
                >
                  Edit Biodata Sekarang
                </Link>
              </div>
            </motion.div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-5 text-center text-sm text-[#475569]">
              Jawab seluruh {INTEREST_QUIZ.length} pertanyaan di atas untuk melihat rekomendasi jurusan otomatis. ({answeredCount}/{INTEREST_QUIZ.length} terjawab)
            </div>
          )}
        </section>
      )}
    </main>
  );
}
