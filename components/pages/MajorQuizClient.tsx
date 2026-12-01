"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { INTEREST_QUIZ, MAJORS_DATA } from "@/data/skanicData";
import { MAJOR_THEMES } from "@/lib/major-themes";
import type { MajorCode } from "@/lib/types";

type QuizStage = "intro" | "active" | "result";

export function MajorQuizClient() {
  const [stage, setStage] = useState<QuizStage>("intro");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [fadingOptionId, setFadingOptionId] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const totalQuestions = INTEREST_QUIZ.length;
  const currentQuestion = INTEREST_QUIZ[currentIndex];
  const progressPercent = Math.round(
    ((stage === "result" ? totalQuestions : currentIndex) / totalQuestions) * 100
  );

  const handleSelectOption = (questionId: number, optionId: string) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setFadingOptionId(optionId);
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));

    window.setTimeout(() => {
      setFadingOptionId(null);
      if (currentIndex < totalQuestions - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setStage("result");
      }
      setIsTransitioning(false);
    }, 260);
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIndex(0);
    setFadingOptionId(null);
    setIsTransitioning(false);
    setStage("intro");
  };

  const quizResult = useMemo(() => {
    if (stage !== "result") return null;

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

    const totalScore = Object.values(scores).reduce((sum, v) => sum + v, 0) || 1;
    const sorted = (Object.entries(scores) as [MajorCode, number][])
      .sort((a, b) => b[1] - a[1])
      .map(([code, score]) => ({
        code,
        score,
        percent: Math.round((score / totalScore) * 100),
      }));

    const topCode = sorted[0]?.code ?? "PPLG";
    const major = MAJORS_DATA.find((m) => m.code === topCode) ?? MAJORS_DATA[0];

    return {
      major,
      breakdown: sorted,
      topPercent: sorted[0]?.percent ?? 0,
    };
  }, [answers, stage]);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 pb-24 sm:px-6 sm:py-8">
      <div className="-mt-10 relative z-20 mb-6 flex items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-lg shadow-slate-900/5">
        <Link
          href="/eksplor-jurusan"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] transition-colors hover:text-[#0F172A] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Daftar Jurusan</span>
        </Link>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-[#0F172A]">
          SKANIC2027
        </span>
      </div>

      <AnimatePresence mode="wait">
        {stage === "intro" && (
          <motion.section
            key="quiz-intro"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#2563EB]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Informasi Sebelum Memulai</span>
            </div>

            <h2 className="mt-4 font-heading text-2xl font-extrabold text-[#0F172A]">
              Kuis Pemetaan Minat Jurusan Vokasi
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
              Kuis ini dirancang melalui skenario studi kasus nyata di dunia kerja
              vokasi untuk membantumu mengenali kecenderungan minat dari 5 jurusan
              di SMKN 1 Ciomas: PPLG, Animasi, BCF, TO, dan TPFL.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4">
                <HelpCircle className="h-5 w-5 text-[#2563EB]" />
                <p className="mt-2 text-xs font-semibold text-[#64748B]">
                  Jumlah Pertanyaan
                </p>
                <p className="mt-0.5 font-heading text-base font-bold text-[#0F172A]">
                  {totalQuestions} Studi Kasus
                </p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4">
                <Clock className="h-5 w-5 text-[#059669]" />
                <p className="mt-2 text-xs font-semibold text-[#64748B]">
                  Estimasi Waktu
                </p>
                <p className="mt-0.5 font-heading text-base font-bold text-[#0F172A]">
                  2 – 3 Menit
                </p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4">
                <Lightbulb className="h-5 w-5 text-[#D97706]" />
                <p className="mt-2 text-xs font-semibold text-[#64748B]">
                  Panduan Menjawab
                </p>
                <p className="mt-0.5 font-heading text-base font-bold text-[#0F172A]">
                  Sesuai Minat Asli
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
              Tidak ada jawaban benar atau salah. Pilih respons yang paling
              mendekati kebiasaan dan ketertarikanmu sehari-hari agar rekomendasi
              jurusan akurat.
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setStage("active")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8] sm:w-auto"
              >
                <span>Mulai Kuis Sekarang</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.section>
        )}

        {stage === "active" && currentQuestion && (
          <motion.section
            key="quiz-active"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="space-y-4"
          >
            {/* Progress Header */}
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-semibold text-[#475569]">
                <span>
                  Pertanyaan {currentIndex + 1} dari {totalQuestions}
                </span>
                <span className="text-[#2563EB]">{progressPercent}% selesai</span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  initial={false}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="h-full rounded-full bg-[#2563EB]"
                />
              </div>
            </div>

            {/* Question Card with Fade-Out on Answer */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: fadingOptionId ? 0 : 1,
                  y: fadingOptionId ? -8 : 0,
                }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-8"
              >
                <span className="inline-block rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#2563EB]">
                  Studi Kasus #{currentIndex + 1}
                </span>

                <h2 className="mt-3 font-heading text-lg font-bold leading-snug text-[#0F172A] sm:text-xl">
                  {currentQuestion.question}
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected =
                      fadingOptionId === opt.id ||
                      answers[currentQuestion.id] === opt.id;
                    const optionLetter = String.fromCharCode(65 + idx);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isTransitioning}
                        onClick={() =>
                          handleSelectOption(currentQuestion.id, opt.id)
                        }
                        className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left text-sm transition-all sm:p-4 ${
                          isSelected
                            ? "border-[#2563EB] bg-blue-50/70 text-[#0F172A] ring-1 ring-[#2563EB]"
                            : "border-[#E2E8F0] bg-white text-[#475569] hover:border-slate-300 hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                            isSelected
                              ? "bg-[#2563EB] text-white"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {optionLetter}
                        </span>
                        <span className="leading-relaxed">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                {currentIndex > 0 && (
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      disabled={isTransitioning}
                      onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] transition-colors hover:text-[#0F172A]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Kembali ke Soal Sebelumnya</span>
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.section>
        )}

        {stage === "result" && quizResult && (
          <motion.section
            key="quiz-result"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="space-y-5"
          >
            {(() => {
              const theme = MAJOR_THEMES[quizResult.major.code];
              return (
                <div
                  className={`rounded-3xl border bg-white p-6 shadow-xs sm:p-8 ${theme.cardBorder}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${theme.badgeBg}`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Rekomendasi Jurusan Utama</span>
                    </span>
                    <span className="text-xs font-bold text-[#64748B]">
                      Kecocokan Tertinggi ({quizResult.topPercent}%)
                    </span>
                  </div>

                  <div className={`mt-5 rounded-2xl border p-5 ${theme.highlightBox}`}>
                    <p className="text-xs font-bold uppercase tracking-wider opacity-80">
                      {quizResult.major.code}
                    </p>
                    <h2 className="mt-1 font-heading text-2xl font-extrabold text-[#0F172A]">
                      {quizResult.major.name}
                    </h2>
                    <p className={`mt-1 text-sm font-semibold ${theme.accentText}`}>
                      {quizResult.major.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {quizResult.major.description}
                    </p>
                  </div>

                  {/* Score Breakdown */}
                  <div className="mt-6">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                      Ringkasan Kecocokan 5 Jurusan
                    </h3>
                    <div className="mt-3 space-y-2.5">
                      {quizResult.breakdown.map((item) => {
                        const itemTheme = MAJOR_THEMES[item.code];
                        return (
                          <div key={item.code} className="space-y-1">
                            <div className="flex items-center justify-between text-xs font-semibold">
                              <span className="text-[#0F172A]">{item.code}</span>
                              <span className="text-[#64748B]">{item.percent}%</span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                              <div
                                className="h-full rounded-full transition-all duration-300"
                                style={{
                                  width: `${item.percent}%`,
                                  backgroundColor: itemTheme.hexPrimary,
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Link
                      href={`/eksplor-jurusan?major=${quizResult.major.code}`}
                      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition-colors ${theme.buttonBg}`}
                    >
                      <Compass className="h-4 w-4" />
                      <span>Lihat Detail Jurusan {quizResult.major.code}</span>
                    </Link>

                    <button
                      type="button"
                      onClick={handleRestart}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-50"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Ulangi Kuis</span>
                    </button>
                  </div>
                </div>
              );
            })()}
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
