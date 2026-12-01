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

export function ExploreEskulClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<ExtracurricularCategory>("Semua");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filtered =
    selectedCategory === "Semua"
      ? EXTRACURRICULARS
      : EXTRACURRICULARS.filter((item) => item.category === selectedCategory);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 pb-24 sm:px-6 sm:py-8">
      {/* Animated Category Filter Bar */}
      <div className="-mt-10 relative z-20 flex flex-col gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-2.5 shadow-lg shadow-slate-900/5 md:flex-row md:items-center md:justify-between">
        <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 md:pb-0">
          {EXTRACURRICULAR_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${active ? "text-white" : "text-[#64748B] hover:text-[#0F172A]"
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

        <span className="shrink-0 px-2 text-xs font-semibold text-[#64748B] md:px-3">
          Menampilkan {filtered.length} Ekstrakurikuler
        </span>
      </div>

      {/* Responsive Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item, idx) => {
            const style = CATEGORY_STYLE[item.category];
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                whileHover={{ y: -5 }}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-4 shadow-2xs transition-all duration-200 hover:border-blue-200 hover:shadow-lg"
              >
                <div>
                  {/* Photo or Vector SVG Mockup */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                    {item.image && !failedImages[item.id] ? (
                      <img
                        src={item.image}
                        alt={`Kegiatan ekstrakurikuler ${item.name} SMKN 1 Ciomas`}
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-105 [&>svg]:h-full [&>svg]:w-full">
                        <ExtracurricularSvgMockup id={item.id} />
                      </div>
                    )}
                  </div>

                  {/* Header Badge Row */}
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-xl ${style.icon}`}
                      >
                        <ExtracurricularBadgeIcon iconKey={item.iconKey} />
                      </div>
                      <h2 className="font-heading text-base font-extrabold text-[#0F172A]">
                        {item.name}
                      </h2>
                    </div>

                    <span
                      className={`rounded-lg border px-2 py-0.5 text-[11px] font-bold ${style.badge}`}
                    >
                      {item.category}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-2.5 text-xs leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>
                </div>

                {/* Footer Metadata */}
                <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs">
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
            );
          })}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}
