"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Layers, MapPin, Sparkles } from "lucide-react";
import {
  SCHOOL_AREAS,
  STUDENT_WORKS,
  TOUR_CATEGORIES,
  type SchoolAreaItem,
  type TourCategory,
} from "@/data/skanicData";

function AreaSchematicCover({ area }: { area: SchoolAreaItem }) {
  const isOcean = area.accentColor === "ocean";
  const stroke = isOcean ? "#2563EB" : "#D97706";
  const softFill = isOcean ? "#CCFBF1" : "#FEF3C7";

  return (
    <div
      className={`relative h-40 overflow-hidden p-5 ${
        isOcean
          ? "bg-gradient-to-br from-sky-50 via-teal-50/60 to-white"
          : "bg-gradient-to-br from-amber-50/80 via-orange-50/40 to-white"
      }`}
    >
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="rounded-xl border border-white/80 bg-white/90 px-2.5 py-1 text-[11px] font-bold text-[#0F172A] shadow-2xs backdrop-blur-sm">
          {area.category}
        </span>
        <span className="inline-flex items-center gap-1 rounded-xl border border-white/80 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#475569] shadow-2xs backdrop-blur-sm">
          <MapPin className="h-3 w-3 text-[#2563EB]" />
          {area.location}
        </span>
      </div>

      <svg
        viewBox="0 0 280 90"
        fill="none"
        aria-hidden="true"
        className="mt-2 h-24 w-full transition-transform duration-300 ease-out group-hover:scale-105"
      >
        <rect
          x="12"
          y="16"
          width="74"
          height="54"
          rx="10"
          fill={softFill}
          stroke={stroke}
          strokeWidth="1.5"
        />
        <rect
          x="22"
          y="26"
          width="54"
          height="24"
          rx="4"
          fill="#FFFFFF"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <line
          x1="34"
          y1="60"
          x2="64"
          y2="60"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
        />

        <rect
          x="98"
          y="10"
          width="104"
          height="60"
          rx="12"
          fill="#FFFFFF"
          stroke={stroke}
          strokeWidth="1.5"
        />
        <circle cx="120" cy="34" r="10" fill={softFill} stroke={stroke} strokeWidth="1.4" />
        <line x1="138" y1="28" x2="186" y2="28" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        <line x1="138" y1="38" x2="174" y2="38" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        <rect x="110" y="52" width="80" height="8" rx="4" fill={softFill} />

        <circle
          cx="240"
          cy="40"
          r="24"
          fill={softFill}
          stroke={stroke}
          strokeWidth="1.5"
        />
        <circle cx="240" cy="40" r="10" fill="#FFFFFF" stroke={stroke} strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function SchoolTourClient() {
  const [selectedCategory, setSelectedCategory] = useState<TourCategory>("Semua");

  const filteredAreas =
    selectedCategory === "Semua"
      ? SCHOOL_AREAS
      : SCHOOL_AREAS.filter((area) => area.category === selectedCategory);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-6 pb-24 sm:px-6 sm:py-8">
      {/* Animated Category Filter Pill Bar */}
      <div className="-mt-10 relative z-20 flex flex-wrap gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-lg shadow-slate-900/5">
        {TOUR_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="tour-category-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-[#2563EB]"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Virtual School Areas */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-xl font-bold text-[#0F172A]">
            Area & Fasilitas Kampus ({filteredAreas.length})
          </h2>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredAreas.map((area) => (
              <motion.article
                key={area.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xs transition-shadow duration-200 hover:border-[#2563EB]/35 hover:shadow-md"
              >
                <AreaSchematicCover area={area} />

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {area.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {area.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="rounded-lg bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#475569]"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Student Works & TEFA Showcase */}
      <section className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs sm:p-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-[#2563EB]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#0F172A]">
              Showcase Karya Siswa & Teaching Factory (TEFA)
            </h2>
            <p className="text-xs text-[#475569] sm:text-sm">
              Karya nyata dan unit layanan produksi yang dikerjakan langsung oleh siswa SMKN 1 Ciomas.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STUDENT_WORKS.map((work) => (
            <motion.div
              key={work.id}
              whileHover={{ y: -3 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-colors hover:border-[#2563EB]/35 hover:bg-white hover:shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-bold text-[#2563EB]">
                    {work.major}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#475569]">
                    <Layers className="h-3 w-3" />
                    {work.type}
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-base font-bold text-[#0F172A]">
                  {work.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {work.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-xs text-[#475569]">
                <span>{work.creator}</span>
                <span>{work.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
