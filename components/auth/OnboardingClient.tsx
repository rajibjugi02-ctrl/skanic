"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Loader2, MapPin, School, User } from "lucide-react";
import Link from "next/link";
import { SkanicLogo } from "@/components/layout/SkanicLogo";
import { MAJOR_OPTIONS } from "@/lib/types";
import { onboardingSchema, type OnboardingInput } from "@/lib/validation";

export function OnboardingClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isEditMode = searchParams.get("mode") === "edit";
  const { data: session, update } = useSession();
  const [serverError, setServerError] = useState<string | null>(null);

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
    if (session?.user) {
      const profile = session.user.profile;
      form.reset({
        fullName: profile?.fullName || session.user.name || "",
        schoolOrigin: profile?.schoolOrigin || "",
        desiredMajor: profile?.desiredMajor || "PPLG",
        domicile: profile?.domicile || "",
      });
    }
  }, [session, form]);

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

    await update({
      onboardingCompleted: true,
      profile: payload.profile ?? data,
    });

    router.push("/");
    router.refresh();
  };

  return (
    <div className="bg-skanic-gradient flex min-h-screen flex-col px-4 py-8 sm:px-6">
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between">
        <SkanicLogo variant="light" />
        {isEditMode && (
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mx-auto mt-8 w-full max-w-2xl rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="border-b border-slate-100 pb-5">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
            {isEditMode ? "Perbarui Profil Pengunjung" : "Langkah Wajib Sebelum Masuk"}
          </span>
          <h1 className="mt-3 font-heading text-2xl font-bold text-[#0F172A]">
            {isEditMode ? "Edit Biodata Pengunjung" : "Lengkapi Biodata Pengunjung"}
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Informasi ini digunakan untuk personalisasi pengalaman Open House dan caption otomatis pada Twibbon SKANIC 2027.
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
                return (
                  <label
                    key={option.code}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all ${
                      selected
                        ? "border-[#2563EB] bg-teal-50/40 ring-1 ring-[#2563EB]"
                        : "border-[#E2E8F0] bg-white hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      value={option.code}
                      {...form.register("desiredMajor")}
                      className="mt-1 h-4 w-4 accent-[#2563EB]"
                    />
                    <div>
                      <span className="block text-sm font-bold text-[#0F172A]">
                        {option.label}
                      </span>
                      <span className="block text-xs text-[#475569]">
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
