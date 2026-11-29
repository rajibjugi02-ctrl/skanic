"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Calendar,
  CircleDot,
  Compass,
  Flag,
  HeartPulse,
  Languages,
  Medal,
  Trophy,
} from "lucide-react";
import {
  EXTRACURRICULAR_CATEGORIES,
  EXTRACURRICULARS,
  type ExtracurricularCategory,
  type ExtracurricularItem,
} from "@/data/skanicData";

function ExtracurricularIcon({
  iconKey,
}: {
  iconKey: ExtracurricularItem["iconKey"];
}) {
  switch (iconKey) {
    case "paskibra":
      return <Flag className="h-5 w-5" />;
    case "pramuka":
      return <Compass className="h-5 w-5" />;
    case "rohis":
      return <BookOpen className="h-5 w-5" />;
    case "english":
      return <Languages className="h-5 w-5" />;
    case "pmr":
      return <HeartPulse className="h-5 w-5" />;
    case "voli":
      return <CircleDot className="h-5 w-5" />;
    case "basket":
      return <Medal className="h-5 w-5" />;
    case "futsal":
      return <Trophy className="h-5 w-5" />;
  }
}

const CATEGORY_ICON_STYLE: Record<ExtracurricularItem["category"], string> = {
  Kepemimpinan: "bg-blue-50 text-[#2563EB]",
  "Akademik & Sosial": "bg-violet-50 text-violet-600",
  Olahraga: "bg-amber-50 text-amber-600",
};

export function ExploreEskulClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<ExtracurricularCategory>("Semua");

  const filtered =
    selectedCategory === "Semua"
      ? EXTRACURRICULARS
      : EXTRACURRICULARS.filter((item) => item.category === selectedCategory);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 pb-24 sm:px-6 sm:py-8">
      {/* Animated Category Filter Bar */}
      <div className="-mt-10 relative z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-lg shadow-slate-900/5">
        <div className="flex flex-wrap gap-1.5">
          {EXTRACURRICULAR_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active ? "text-white" : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="eskul-page-category-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#2563EB]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        <span className="px-3 text-xs font-semibold text-[#64748B]">
          Menampilkan {filtered.length} Ekstrakurikuler
        </span>
      </div>

      {/* Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, delay: idx * 0.03 }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-2xs transition-shadow duration-200 hover:border-blue-200 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                      CATEGORY_ICON_STYLE[item.category]
                    }`}
                  >
                    <ExtracurricularIcon iconKey={item.iconKey} />
                  </div>
                  <span className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-bold text-[#64748B]">
                    {item.category}
                  </span>
                </div>

                <h2 className="mt-4 font-heading text-lg font-extrabold text-[#0F172A]">
                  {item.name}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs">
                <div className="flex items-center gap-2 text-[#0F172A]">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                  <span className="font-semibold">Jadwal:</span>
                  <span className="text-[#64748B]">{item.schedule}</span>
                </div>
                <div className="flex items-center gap-2 text-[#0F172A]">
                  <Award className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                  <span className="font-semibold">Fokus:</span>
                  <span className="text-[#64748B]">{item.focus}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}
