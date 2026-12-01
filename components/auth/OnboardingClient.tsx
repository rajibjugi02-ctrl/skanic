"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Loader2, MapPin, School, User } from "lucide-react";
import Link from "next/link";
import { SkanicLogo } from "@/components/layout/SkanicLogo";
import { MAJOR_OPTIONS, type UserProfile } from "@/lib/types";
import { MAJOR_THEMES } from "@/lib/major-themes";
import { onboardingSchema, type OnboardingInput } from "@/lib/validation";

const PROFILE_STORAGE_KEY = "skanic2027_profiles_v1";

function getCachedProfile(email: string): UserProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, UserProfile>;
    return map[email.trim().toLowerCase()] ?? null;
  } catch {
    return null;
  }
}

function saveCachedProfile(email: string, profile: UserProfile) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, UserProfile>) : {};
    map[email.trim().toLowerCase()] = profile;
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore localStorage quota/privacy errors
  }
}

export function OnboardingClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isEditMode = searchParams.get("mode") === "edit";
  const { data: session, status, update } = useSession();
  const [serverError, setServerError] = useState<string | null>(null);
  const [autoRestoring, setAutoRestoring] = useState(false);
  const restoredAttemptedRef = useRef(false);

  const form = useForm<OnboardingInput>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      fullName: session?.user?.profile?.fullName || session?.user?.name || "",
      schoolOrigin: session?.user?.profile?.schoolOrigin || "",
      desiredMajor: session?.user?.profile?.desiredMajor || "PPLG",
      domicile: session?.user?.profile?.domicile || "",
    },
  });

  const selectedMajor = useWatch({
    control: form.control,
    name: "desiredMajor",
  });

  useEffect(() => {
    if (status !== "authenticated" || !session?.user) return;

    const email = session.user.email?.trim().toLowerCase();

    // If not editing and already onboarded on server, go straight to home
    if (!isEditMode && session.user.onboardingCompleted && session.user.profile) {
      if (email) {
        saveCachedProfile(email, session.user.profile);
      }
      router.replace("/");
      return;
    }

    // If not editing and server session wasn't marked onboarded yet, check localStorage by email
    if (!isEditMode && email && !restoredAttemptedRef.current) {
      restoredAttemptedRef.current = true;
      const cached = getCachedProfile(email);
      if (cached) {
        setAutoRestoring(true);
        fetch("/api/onboarding", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(cached),
        })
          .then(async (res) => {
            if (res.ok) {
              await update({ onboardingCompleted: true, profile: cached });
              router.replace("/");
              router.refresh();
            } else {
              setAutoRestoring(false);
            }
          })
          .catch(() => {
            setAutoRestoring(false);
          });
        return;
      }
    }

    const profile =
      session.user.profile ?? (email ? getCachedProfile(email) : null);
    form.reset({
      fullName: profile?.fullName || session.user.name || "",
      schoolOrigin: profile?.schoolOrigin || "",
      desiredMajor: profile?.desiredMajor || "PPLG",
      domicile: profile?.domicile || "",
    });
  }, [session, status, isEditMode, form, router, update]);

  const onSubmit = async (data: OnboardingInput) => {
    setServerError(null);
    const response = await fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const payload = (await response.json()) as {
      error?: string;
      profile?: OnboardingInput;
    };

    if (!response.ok) {
      setServerError(payload.error || "Gagal menyimpan biodata.");
      return;
    }

    const savedProfile = payload.profile ?? data;
    if (session?.user?.email) {
      saveCachedProfile(session.user.email, savedProfile);
    }

    await update({
      onboardingCompleted: true,
      profile: savedProfile,
    });

    router.push("/");
    router.refresh();
  };

  if (autoRestoring) {
    return (
      <div className="bg-skanic-gradient flex min-h-screen flex-col items-center justify-center px-4 text-white">
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-white/25 bg-white/15 px-8 py-7 backdrop-blur-md">
          <Loader2 className="h-7 w-7 animate-spin text-white" />
          <p className="font-heading text-sm font-bold sm:text-base">
            Memuat profil SKANIC2027 Anda...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-skanic-gradient flex min-h-screen flex-col px-4 py-8 sm:px-6">
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-3">
        <SkanicLogo variant="light" />
        {isEditMode && (
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-auto mt-6 w-full max-w-2xl rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:mt-8 sm:p-8"
      >
        <div className="border-b border-slate-100 pb-5">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
            {isEditMode ? "Perbarui Profil Pengunjung" : "Langkah Wajib Sebelum Masuk"}
          </span>
          <h1 className="mt-3 font-heading text-xl font-bold text-[#0F172A] sm:text-2xl">
            {isEditMode ? "Edit Profil / Ubah Biodata" : "Lengkapi Biodata Pengunjung"}
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Informasi ini digunakan untuk personalisasi pengalaman SKANIC2027 dan caption otomatis pada Twibbon serta Photobox.
          </p>
        </div>

        {serverError && (
          <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
            {serverError}
          </div>
        )}

        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-5">
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
              <User className="h-3.5 w-3.5 text-slate-400" />
              <span>Nama Lengkap</span>
            </label>
            <input
              type="text"
              placeholder="Contoh: Muhammad Rizky Pratama"
              {...form.register("fullName")}
              className="w-full rounded-2xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15"
            />
            {form.formState.errors.fullName && (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.fullName.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
                <School className="h-3.5 w-3.5 text-slate-400" />
                <span>Asal Sekolah (SMP/MTs)</span>
              </label>
              <input
                type="text"
                placeholder="Contoh: SMPN 1 Ciomas"
                {...form.register("schoolOrigin")}
                className="w-full rounded-2xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15"
              />
              {form.formState.errors.schoolOrigin && (
                <p className="mt-1 text-xs text-rose-600">
                  {form.formState.errors.schoolOrigin.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                <span>Lokasi / Domisili</span>
              </label>
              <input
                type="text"
                placeholder="Contoh: Laladon, Kec. Ciomas"
                {...form.register("domicile")}
                className="w-full rounded-2xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15"
              />
              {form.formState.errors.domicile && (
                <p className="mt-1 text-xs text-rose-600">
                  {form.formState.errors.domicile.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-[#0F172A]">
              Jurusan yang Diminati
            </label>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {MAJOR_OPTIONS.map((option) => {
                const selected = selectedMajor === option.code;
                const majorTheme = MAJOR_THEMES[option.code];
                return (
                  <label
                    key={option.code}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all ${
                      selected
                        ? `${majorTheme.activeBorder} ${majorTheme.surfaceBg}`
                        : "border-[#E2E8F0] bg-white hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      value={option.code}
                      {...form.register("desiredMajor")}
                      className="mt-1 h-4 w-4 shrink-0"
                      style={{ accentColor: majorTheme.hexPrimary }}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-block rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                            selected ? majorTheme.iconBg : majorTheme.badgeBg
                          }`}
                        >
                          {option.label}
                        </span>
                      </div>
                      <span className="mt-1 block text-xs leading-snug text-[#475569]">
                        {option.fullName}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
            {form.formState.errors.desiredMajor && (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.desiredMajor.message}
              </p>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {form.formState.isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    {isEditMode ? "Simpan Perubahan" : "Simpan & Masuk ke Beranda"}
                  </span>
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
