"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Building,
  Calendar,
  Compass,
  MapPin,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import {
  SCHOOL_ACHIEVEMENTS,
  SCHOOL_FACILITIES,
  SCHOOL_PROFILE,
  SCHOOL_STATS,
} from "@/data/skanicData";

const STAT_STYLES = [
  {
    icon: Compass,
    bg: "bg-sky-50 text-[#2563EB] group-hover:bg-sky-100",
  },
  {
    icon: ShieldCheck,
    bg: "bg-teal-50 text-[#2563EB] group-hover:bg-teal-100",
  },
  {
    icon: Calendar,
    bg: "bg-amber-50 text-[#F59E0B] group-hover:bg-amber-100",
  },
  {
    icon: Users,
    bg: "bg-sky-50 text-[#1D4ED8] group-hover:bg-sky-100",
  },
];

function AnimatedStatValue({ rawValue }: { rawValue: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const match = rawValue.match(/^(\d+)(.*)$/);
  const targetNum = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";
  const isPureYear = targetNum !== null && targetNum >= 1900 && suffix === "";
  const [displayNum, setDisplayNum] = useState(isPureYear ? 2000 : 0);

  useEffect(() => {
    if (!inView || targetNum === null) return;
    let frameId = 0;
    const duration = 650;
    const startVal = isPureYear ? 1990 : 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(startVal + eased * (targetNum - startVal)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, targetNum, isPureYear]);

  return (
    <p
      ref={ref}
      className="font-heading text-2xl font-extrabold text-[#0F172A] sm:text-3xl"
    >
      {targetNum !== null ? `${displayNum}${suffix}` : rawValue}
    </p>
  );
}

export function SchoolInfoClient() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-6 pb-24 sm:px-6 sm:py-8">
      {/* Compact Overview Card */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="-mt-10 relative z-20 rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-lg shadow-slate-900/5 sm:p-7"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                {SCHOOL_PROFILE.status}
              </span>
              <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#475569]">
                NPSN: {SCHOOL_PROFILE.npsn}
              </span>
              <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#475569]">
                Berdiri {SCHOOL_PROFILE.established}
              </span>
            </div>
            <p className="max-w-3xl pt-1 text-sm leading-relaxed text-[#475569] sm:text-base">
              {SCHOOL_PROFILE.description}
            </p>
          </div>
        </div>

        <div className="mt-4 inline-flex items-start gap-2 text-xs font-medium text-[#475569] sm:items-center sm:text-sm">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] sm:mt-0" />
          <span>{SCHOOL_PROFILE.address}</span>
        </div>
      </motion.section>

      {/* Animated Stat Counters */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {SCHOOL_STATS.map((stat, idx) => {
          const style = STAT_STYLES[idx % STAT_STYLES.length];
          const IconComponent = style.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="group rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-2xs transition-all duration-200 hover:border-[#2563EB]/35 hover:shadow-md"
            >
              <div
                className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl transition-colors duration-200 ${style.bg}`}
              >
                <IconComponent className="h-5 w-5" />
              </div>
              <AnimatedStatValue rawValue={stat.value} />
              <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-[#475569]">{stat.note}</p>
            </motion.div>
          );
        })}
      </section>

      {/* Asymmetric Vision & Mission */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col justify-between rounded-3xl border border-teal-200/80 bg-gradient-to-br from-sky-50 via-white to-teal-50/70 p-6 shadow-2xs lg:col-span-5 sm:p-7"
        >
          <div>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-sm">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-heading text-xl font-extrabold text-[#0F172A]">
              Visi Sekolah
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              {SCHOOL_PROFILE.vision}
            </p>
          </div>
          <div className="mt-6 rounded-2xl border border-teal-200/60 bg-white/85 px-4 py-3 text-xs font-semibold text-[#2563EB]">
            Organisasi Siswa Aktif: {SCHOOL_PROFILE.studentOrgs}
          </div>
        </motion.div>

        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs lg:col-span-7 sm:p-7">
          <h2 className="font-heading text-xl font-extrabold text-[#0F172A]">
            Misi Strategis
          </h2>
          <ol className="mt-5 space-y-3.5">
            {SCHOOL_PROFILE.missions.map((mission, idx) => (
              <motion.li
                key={mission}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.3, delay: idx * 0.07 }}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-3.5 transition-colors hover:border-[#2563EB]/30 hover:bg-sky-50/40"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-xs font-bold text-white">
                  0{idx + 1}
                </span>
                <span className="text-sm leading-relaxed text-[#475569]">
                  {mission}
                </span>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Compact CTA Card linking to /eksplor-eskul */}
      <section className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB]">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-extrabold text-[#0F172A] sm:text-xl">
                Ekstrakurikuler Aktif & Organisasi Siswa
              </h2>
              <p className="mt-0.5 text-sm text-[#64748B]">
                Kenali 8 ekstrakurikuler aktif (Paskibra, Pramuka, Rohis, English Club, PMR, Voli, Basket, Futsal) di bawah koordinasi OSIS & MPK.
              </p>
            </div>
          </div>

          <Link
            href="/eksplor-eskul"
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-2xl bg-[#2563EB] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1D4ED8] sm:self-center"
          >
            <span>Lihat Semua Eskul</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Facilities */}
      <section>
        <div className="mb-4 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-[#2563EB]">
            <Building className="h-5 w-5" />
          </div>
          <h2 className="font-heading text-xl font-bold text-[#0F172A]">
            Fasilitas Lab & Bengkel Praktik
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SCHOOL_FACILITIES.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-2xs transition-all duration-200 hover:border-[#2563EB]/40 hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-lg bg-teal-50 px-2.5 py-1 text-[11px] font-bold text-[#2563EB]">
                  {item.category}
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-[#0F172A]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
              <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-[#F59E0B]">
                Kapasitas: {item.capacity}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs sm:p-7">
        <div className="mb-4 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-[#F59E0B]">
            <Award className="h-5 w-5" />
          </div>
          <h2 className="font-heading text-xl font-bold text-[#0F172A]">
            Prestasi & Pencapaian Unggulan
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {SCHOOL_ACHIEVEMENTS.map((ach) => (
            <motion.div
              key={ach.title}
              whileHover={{ y: -2 }}
              className="flex items-start justify-between gap-3 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4 transition-all hover:border-[#2563EB]/30 hover:bg-white hover:shadow-xs"
            >
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">
                  {ach.title}
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  Tingkat {ach.level} &middot; Tahun {ach.year}
                </p>
              </div>
              <span className="inline-flex shrink-0 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
                {ach.major}
              </span>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
