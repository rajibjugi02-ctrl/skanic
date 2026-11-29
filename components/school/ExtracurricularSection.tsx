"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  CircleDot,
  Compass,
  Flag,
  HeartPulse,
  Languages,
  Medal,
  Trophy,
  Users,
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

export function ExtracurricularSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ExtracurricularCategory>("Semua");

  const filtered =
    selectedCategory === "Semua"
      ? EXTRACURRICULARS
      : EXTRACURRICULARS.filter((item) => item.category === selectedCategory);

  return (
    <section className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs sm:p-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#0F172A]">
              Ekstrakurikuler Aktif ({filtered.length})
            </h2>
            <p className="text-xs text-[#475569] sm:text-sm">
              Wadah pengembangan bakat, kepemimpinan, dan prestasi siswa di bawah koordinasi OSIS & MPK.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-1.5">
          {EXTRACURRICULAR_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${active ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
                  }`}
              >
                {active && (
                  <motion.span
                    layoutId="eskul-category-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#2563EB]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              whileHover={{ y: -3 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4 transition-colors hover:border-[#2563EB]/35 hover:bg-white hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${CATEGORY_ICON_STYLE[item.category]
                      }`}
                  >
                    <ExtracurricularIcon iconKey={item.iconKey} />
                  </div>
                  <span className="rounded-lg border border-[#E2E8F0] bg-white px-2 py-0.5 text-[10px] font-bold text-[#475569]">
                    {item.category}
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-base font-bold text-[#0F172A]">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
