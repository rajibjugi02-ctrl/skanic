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
  Users,
} from "lucide-react";
import {
  EXTRACURRICULAR_CATEGORIES,
  EXTRACURRICULARS,
  type ExtracurricularCategory,
  type ExtracurricularItem,
} from "@/data/skanicData";
import { ExtracurricularSvgMockup } from "./ExtracurricularSvgMockups";

function ExtracurricularBadgeIcon({
  iconKey,
}: {
  iconKey: ExtracurricularItem["iconKey"];
}) {
  switch (iconKey) {
    case "paskibra":
      return <Flag className="h-4 w-4" />;
    case "pramuka":
      return <Compass className="h-4 w-4" />;
    case "rohis":
      return <BookOpen className="h-4 w-4" />;
    case "english":
      return <Languages className="h-4 w-4" />;
    case "pmr":
      return <HeartPulse className="h-4 w-4" />;
    case "voli":
      return <CircleDot className="h-4 w-4" />;
    case "basket":
      return <Medal className="h-4 w-4" />;
    case "futsal":
      return <Trophy className="h-4 w-4" />;
  }
}

const CATEGORY_STYLE: Record<
  ExtracurricularItem["category"],
  { badge: string; icon: string }
> = {
  Kepemimpinan: {
    badge: "border-blue-200 bg-blue-50 text-blue-700",
    icon: "bg-blue-100 text-[#2563EB]",
  },
  "Akademik & Sosial": {
    badge: "border-violet-200 bg-violet-50 text-violet-700",
    icon: "bg-violet-100 text-violet-600",
  },
  Olahraga: {
    badge: "border-amber-200 bg-amber-50 text-amber-700",
    icon: "bg-amber-100 text-amber-600",
  },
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

        <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-1.5">
          {EXTRACURRICULAR_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative min-h-[38px] shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${active ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
                  }`}
              >
                {active && (
                  <motion.span
                    layoutId="eskul-section-pill"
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
          {filtered.map((item, idx) => {
            const style = CATEGORY_STYLE[item.category];
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.02 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-2xs transition-all hover:border-blue-200 hover:shadow-md"
              >
                <div>
                  <div className="relative overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      <ExtracurricularSvgMockup id={item.id} />
                    </motion.div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <div
                        className={`flex h-7 w-7 items-center justify-center rounded-lg ${style.icon}`}
                      >
                        <ExtracurricularBadgeIcon iconKey={item.iconKey} />
                      </div>
                      <h3 className="font-heading text-sm font-bold text-[#0F172A]">
                        {item.name}
                      </h3>
                    </div>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${style.badge}`}
                    >
                      {item.category}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] text-[#64748B]">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3 w-3 text-[#2563EB]" />
                    <span>{item.schedule}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1.5">
                    <Award className="h-3 w-3 text-[#F59E0B]" />
                    <span className="truncate">{item.focus}</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
