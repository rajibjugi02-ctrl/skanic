"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Camera,
  Compass,
  GraduationCap,
  Lock,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { TeacherMascot } from "@/components/mascot/TeacherMascot";

const cardMotion = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
};

const MAJOR_CHIPS = [
  { code: "PPLG", color: "bg-slate-100 text-[#1E293B] border-slate-300", x: -4, y: -3, rotate: -3 },
  { code: "Animasi", color: "bg-[#EFF6FF] text-[#1E3A8A] border-blue-200", x: 3, y: -4, rotate: 2 },
  { code: "BCF", color: "bg-[#ECFDF5] text-[#059669] border-emerald-200", x: -3, y: 2, rotate: -2 },
  { code: "TO", color: "bg-[#FFF1F2] text-[#BE123C] border-rose-200", x: 4, y: 3, rotate: 3 },
  { code: "TPFL", color: "bg-[#FFFBEB] text-[#D97706] border-amber-200", x: 0, y: 4, rotate: -2 },
];

const ESKUL_CHIPS = [
  { name: "Paskibra", color: "bg-blue-50 text-[#2563EB] border-blue-200", x: -5, y: -4, rotate: -3 },
  { name: "Pramuka", color: "bg-amber-50 text-amber-700 border-amber-200", x: 4, y: -5, rotate: 3 },
  { name: "Futsal", color: "bg-emerald-50 text-emerald-700 border-emerald-200", x: -3, y: 4, rotate: -2 },
  { name: "+5 Eskul", color: "bg-slate-100 text-[#0F172A] border-slate-200", x: 5, y: 3, rotate: 4 },
];

export function BentoDashboard() {
  const { data: session } = useSession();
  const userName =
    session?.user?.profile?.fullName || session?.user?.name || "Calon Siswa";
  const desiredMajor = session?.user?.profile?.desiredMajor;

  return (
    <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 pt-3 pb-24 sm:px-6 sm:pt-5">
      {/* Compact Greeting Strip */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-6 flex flex-wrap items-center justify-between gap-3 px-1"
      >
        <div>
          <h1 className="font-heading text-xl font-bold tracking-tight text-white sm:text-2xl">
            Halo, {userName}
          </h1>
          <p className="text-xs text-blue-50/95 sm:text-sm">
            Pilih menu di bawah untuk menjelajahi portal SKANIC2027 SMKN 1 Ciomas.
          </p>
        </div>

        {desiredMajor && (
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#FBBF24]" />
            <span>Minat Jurusan:</span>
            <span className="font-bold">{desiredMajor}</span>
          </div>
        )}
      </motion.div>

      {/* Bento Grid */}
      <section
        aria-label="Menu Utama SKANIC2027"
        className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6"
      >
        {/* Row 1 Left: Informasi Sekolah (Wide) */}
        <motion.div
          variants={cardMotion}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.35, delay: 0.05 }}
          whileHover="cardHover"
          className="md:col-span-2"
        >
          <Link
            href="/informasi-sekolah"
            className="group relative flex h-full flex-col justify-center overflow-visible rounded-3xl border border-white/80 bg-white p-6 shadow-[0_20px_45px_-15px_rgba(15,23,42,0.2)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_25px_55px_-15px_rgba(15,23,42,0.28)] sm:p-7"
          >
            <div className="relative flex flex-col-reverse items-center gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 flex-col justify-center sm:pr-48 md:pr-56">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h2 className="mt-3.5 font-heading text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                    Informasi Sekolah
                  </h2>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#64748B]">
                    Profil SMK Negeri 1 Ciomas (SMK PK), visi-misi, OSIS & MPK, fasilitas lab, serta prestasi siswa tingkat nasional.
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] transition-transform duration-200 group-hover:translate-x-1">
                  <span>Jelajahi Profil Sekolah</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              <motion.div
                variants={{
                  cardHover: {
                    y: -8,
                    scale: 1.04,
                    rotate: 1.2,
                    transition: { type: "spring", stiffness: 240, damping: 18 },
                  },
                }}
                style={{ transformOrigin: "bottom center" }}
                className="relative flex shrink-0 items-end justify-center sm:pointer-events-auto sm:absolute sm:-bottom-5 sm:right-2 md:right-4"
              >
                <TeacherMascot variant="female" size="xl" enableParallax />
              </motion.div>
            </div>
          </Link>
        </motion.div>

        {/* Row 1 Right: SPMB / PPDB 2027 (Locked / Coming Soon) */}
        <motion.div
          variants={cardMotion}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.35, delay: 0.1 }}
          className="md:col-span-1"
        >
          <div
            aria-disabled="true"
            className="flex h-full cursor-not-allowed select-none flex-col justify-between rounded-3xl border border-white/80 bg-white/95 p-6 shadow-[0_20px_45px_-15px_rgba(15,23,42,0.18)] sm:p-7"
          >
            <div className="pointer-events-none">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-bold text-[#64748B]">
                  <Lock className="h-3.5 w-3.5 text-[#64748B]" />
                  <span>Coming Soon</span>
                </span>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700">
                  2027
                </span>
              </div>

              <div className="mt-2 flex items-center justify-center">
                <TeacherMascot
                  variant="male"
                  size="sm"
                  imageClassName="opacity-95"
                />
              </div>
            </div>

            <div className="pointer-events-none mt-3">
              <h2 className="font-heading text-lg font-extrabold text-slate-700 sm:text-xl">
                SPMB / PPDB 2027
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B] sm:text-sm">
                Jalur seleksi resmi peserta didik baru SMKN 1 Ciomas segera hadir.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Row 2: 3 Symmetrical Cards (Eksplor Jurusan, School Tour & Karya, Eksplor Eskul) */}
        <div className="grid grid-cols-1 gap-5 md:col-span-3 md:grid-cols-3 md:gap-6">
          {/* Eksplor Jurusan */}
          <motion.div
            variants={cardMotion}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.35, delay: 0.15 }}
            whileHover="hover"
          >
            <Link
              href="/eksplor-jurusan"
              className="group flex h-full flex-col justify-between rounded-3xl border border-white/80 bg-white p-6 shadow-[0_20px_45px_-15px_rgba(15,23,42,0.18)] transition-shadow duration-200 hover:shadow-[0_25px_55px_-15px_rgba(15,23,42,0.26)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                  <Compass className="h-6 w-6" />
                </div>

                <div className="flex max-w-[175px] flex-wrap justify-end gap-1.5">
                  {MAJOR_CHIPS.map((chip, idx) => (
                    <motion.span
                      key={chip.code}
                      variants={{
                        hover: {
                          x: chip.x,
                          y: chip.y,
                          rotate: chip.rotate,
                          scale: 1.06,
                          transition: {
                            type: "spring",
                            stiffness: 300,
                            damping: 18,
                            delay: idx * 0.03,
                          },
                        },
                      }}
                      className={`rounded-lg border px-2 py-0.5 text-[11px] font-bold shadow-2xs ${chip.color}`}
                    >
                      {chip.code}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <h2 className="font-heading text-lg font-extrabold text-[#0F172A] sm:text-xl">
                  Eksplor Jurusan
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                  Kenali PPLG, Animasi, BCF, TO, dan TPFL serta ikuti kuis minat bakat.
                </p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] transition-transform duration-200 group-hover:translate-x-1">
                  <span>Lihat Jurusan & Kuis</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* School Tour & Karya */}
          <motion.div
            variants={cardMotion}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.35, delay: 0.2 }}
            whileHover="hover"
          >
            <Link
              href="/school-tour"
              className="group flex h-full flex-col justify-between rounded-3xl border border-white/80 bg-white p-6 shadow-[0_20px_45px_-15px_rgba(15,23,42,0.18)] transition-shadow duration-200 hover:shadow-[0_25px_55px_-15px_rgba(15,23,42,0.26)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-[#F59E0B]">
                  <Building2 className="h-6 w-6" />
                </div>

                <div className="relative flex h-16 w-32 items-center justify-end">
                  <motion.div
                    variants={{
                      hover: {
                        x: -10,
                        y: -4,
                        rotate: -6,
                        transition: { type: "spring", stiffness: 260, damping: 18 },
                      },
                    }}
                    className="absolute right-8 top-1 flex h-12 w-20 flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 shadow-xs"
                  >
                    <span className="h-1.5 w-8 rounded-full bg-[#F59E0B]/70" />
                    <span className="text-[9px] font-bold text-[#64748B]">TEFA</span>
                  </motion.div>

                  <motion.div
                    variants={{
                      hover: {
                        x: 4,
                        y: -6,
                        rotate: 4,
                        scale: 1.05,
                        transition: { type: "spring", stiffness: 280, damping: 18 },
                      },
                    }}
                    className="relative z-10 flex h-14 w-24 flex-col justify-between rounded-xl border border-blue-200 bg-blue-50/90 p-2 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                    </div>
                    <span className="text-[10px] font-bold text-[#0F172A]">
                      7 Area Lab
                    </span>
                  </motion.div>
                </div>
              </div>

              <div className="mt-5">
                <h2 className="font-heading text-lg font-extrabold text-[#0F172A] sm:text-xl">
                  School Tour & Karya
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                  Tur virtual TEFA PPLG, Studio Animasi, BCF, Bengkel TO, TPFL & Lapangan.
                </p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] transition-transform duration-200 group-hover:translate-x-1">
                  <span>Mulai Tur Kampus</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Eksplor Eskul */}
          <motion.div
            variants={cardMotion}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.35, delay: 0.25 }}
            whileHover="hover"
          >
            <Link
              href="/eksplor-eskul"
              className="group flex h-full flex-col justify-between rounded-3xl border border-white/80 bg-white p-6 shadow-[0_20px_45px_-15px_rgba(15,23,42,0.18)] transition-shadow duration-200 hover:shadow-[0_25px_55px_-15px_rgba(15,23,42,0.26)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <Users className="h-6 w-6" />
                </div>

                <div className="flex max-w-[175px] flex-wrap justify-end gap-1.5">
                  {ESKUL_CHIPS.map((chip, idx) => (
                    <motion.span
                      key={chip.name}
                      variants={{
                        hover: {
                          x: chip.x,
                          y: chip.y,
                          rotate: chip.rotate,
                          scale: 1.06,
                          transition: {
                            type: "spring",
                            stiffness: 300,
                            damping: 18,
                            delay: idx * 0.03,
                          },
                        },
                      }}
                      className={`rounded-lg border px-2 py-0.5 text-[11px] font-bold shadow-2xs ${chip.color}`}
                    >
                      {chip.name}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <h2 className="font-heading text-lg font-extrabold text-[#0F172A] sm:text-xl">
                  Eksplor Eskul
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                  Jelajahi 8 ekstrakurikuler aktif mulai dari Paskibra, Pramuka, hingga Futsal.
                </p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] transition-transform duration-200 group-hover:translate-x-1">
                  <span>Lihat 8 Eskul Aktif</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Row 3: 2 Side-by-Side Banners (Twibbon 4K + SKANIC Photobox) */}
        <div className="grid grid-cols-1 gap-5 md:col-span-3 md:grid-cols-2 md:gap-6">
          {/* Left Banner: Twibbon SKANIC 2027 */}
          <motion.div
            variants={cardMotion}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.35, delay: 0.3 }}
            whileHover={{ y: -3 }}
          >
            <Link
              href="/twibbon"
              className="group flex h-full flex-col justify-between gap-4 rounded-3xl border border-white/80 bg-white p-6 shadow-[0_20px_45px_-15px_rgba(15,23,42,0.18)] transition-shadow duration-200 hover:shadow-[0_25px_55px_-15px_rgba(15,23,42,0.26)] sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB]">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#2563EB]">
                    Frame Resmi 4K
                  </span>
                  <h2 className="mt-1 font-heading text-lg font-extrabold text-[#0F172A]">
                    Twibbon SKANIC 2027
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#64748B] sm:text-sm">
                    Pasang foto di bingkai resmi SKANIC dan unduh PNG 4K.
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-2xl bg-[#1D4ED8] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-900/15 transition-all duration-200 group-hover:bg-[#2563EB] sm:self-center sm:text-sm">
                <span>Buat Twibbon</span>
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>

          {/* Right Banner: SKANIC Photobox */}
          <motion.div
            variants={cardMotion}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.35, delay: 0.35 }}
            whileHover={{ y: -3 }}
          >
            <Link
              href="/photobox"
              className="group flex h-full flex-col justify-between gap-4 rounded-3xl border border-white/80 bg-white p-6 shadow-[0_20px_45px_-15px_rgba(15,23,42,0.18)] transition-shadow duration-200 hover:shadow-[0_25px_55px_-15px_rgba(15,23,42,0.26)] sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-[#F59E0B]">
                  <Camera className="h-6 w-6" />
                </div>
                <div>
                  <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700">
                    Multi-Shot 1-5 Foto
                  </span>
                  <h2 className="mt-1 font-heading text-lg font-extrabold text-[#0F172A]">
                    SKANIC Photobox
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#64748B] sm:text-sm">
                    Ambil 1-5 foto ala photobooth + stiker eksklusif SKANIC.
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-2xl bg-[#1D4ED8] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-900/15 transition-all duration-200 group-hover:bg-[#2563EB] sm:self-center sm:text-sm">
                <span>Buka Photobox</span>
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
