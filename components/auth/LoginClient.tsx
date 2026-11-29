"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import { SkanicLogo } from "@/components/ui/SkanicLogo";
import { TeacherMascot } from "@/components/mascot/TeacherMascot";
import {
  loginSchema,
  registerSchema,
  type LoginInput,
  type RegisterInput,
} from "@/lib/validation";

function GoogleLogoSvg() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function LoginClient({
  isGoogleConfigured,
}: {
  isGoogleConfigured: boolean;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [googleLoading, setGoogleLoading] = useState(false);

  const loginForm = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const registerForm = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setGoogleLoading(true);
    try {
      if (isGoogleConfigured) {
        await signIn("google", { callbackUrl: "/" });
        return;
      }

      const res = await signIn("credentials", {
        mode: "dev-google",
        redirect: false,
      });

      if (res?.error) {
        setAuthError("Gagal masuk dengan akun Google lokal.");
        setGoogleLoading(false);
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setAuthError("Terjadi kendala saat menghubungkan ke Google.");
      setGoogleLoading(false);
    }
  };

  const onLoginSubmit = async (data: LoginInput) => {
    setAuthError(null);
    const res = await signIn("credentials", {
      email: data.email,
      password: data.password,
      mode: "login",
      redirect: false,
    });

    if (res?.error) {
      setAuthError("Email atau kata sandi tidak sesuai.");
      return;
    }

    router.push("/");
    router.refresh();
  };

  const onRegisterSubmit = async (data: RegisterInput) => {
    setAuthError(null);
    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const payload = (await response.json()) as { error?: string };
    if (!response.ok) {
      setAuthError(payload.error || "Pendaftaran gagal diproses.");
      return;
    }

    const res = await signIn("credentials", {
      email: data.email,
      password: data.password,
      mode: "login",
      redirect: false,
    });

    if (res?.error) {
      setAuthError("Akun berhasil dibuat, silakan masuk secara manual.");
      setTab("login");
      return;
    }

    router.push("/onboarding");
    router.refresh();
  };

  const isSubmitting =
    loginForm.formState.isSubmitting ||
    registerForm.formState.isSubmitting ||
    googleLoading;

  return (
    <div className="grid min-h-screen grid-cols-1 bg-[#F8FAFC] lg:grid-cols-12">
      {/* Left Split: Clean Airy Gradient Panel */}
      <div className="p-3 sm:p-5 lg:col-span-6 lg:p-6">
        <div className="bg-skanic-gradient flex h-full flex-col justify-between rounded-3xl p-6 text-white shadow-lg shadow-blue-950/10 sm:p-8 lg:p-10">
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-3">
            <SkanicLogo variant="light" />
            <span className="text-xs font-medium tracking-wide text-blue-100">
              Open House 2027
            </span>
          </div>

          {/* Middle-Top Copy */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-8 lg:mt-10"
          >
            <h1 className="max-w-md font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Kenali Masa Depanmu di SMKN 1 Ciomas
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-blue-50/90 sm:text-base">
              Jelajahi 5 program keahlian unggulan, fasilitas Teaching Factory, dan buat foto Twibbon resmi SKANIC Open House 2027.
            </p>
          </motion.div>

          {/* Bottom Mascot Stage with ample headroom */}
          <div className="mt-auto pt-8">
            <div className="flex items-end justify-center pb-2">
              <TeacherMascot variant="duo" size="lg" enableParallax />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/10 pt-4 text-xs font-medium text-slate-700/85">
              <span>SMK Pusat Keunggulan &middot; 5 Jurusan &middot; TEFA Industri</span>
              <span>Jl. Raya Laladon, Kab. Bogor</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Split: Clean Auth Form */}
      <div className="flex items-center justify-center px-4 py-6 sm:px-8 lg:col-span-6 lg:py-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="w-full max-w-md rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="mb-6">
            <h2 className="font-heading text-xl font-extrabold text-[#0F172A] sm:text-2xl">
              {tab === "login" ? "Masuk ke Portal" : "Daftar Akun Pengunjung"}
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              {tab === "login"
                ? "Gunakan akun Google atau email yang sudah terdaftar."
                : "Buat akun baru untuk mengikuti rangkaian Open House 2027."}
            </p>
          </div>

          {/* Animated Mode Tabs */}
          <div className="mb-6 grid grid-cols-2 rounded-2xl bg-[#F8FAFC] p-1">
            <button
              type="button"
              onClick={() => {
                setTab("login");
                setAuthError(null);
              }}
              className={`relative rounded-xl py-2.5 text-sm font-semibold transition-colors ${
                tab === "login"
                  ? "text-[#0F172A]"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              {tab === "login" && (
                <motion.span
                  layoutId="login-auth-tab"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-white shadow-2xs"
                />
              )}
              <span className="relative z-10">Masuk</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("register");
                setAuthError(null);
              }}
              className={`relative rounded-xl py-2.5 text-sm font-semibold transition-colors ${
                tab === "register"
                  ? "text-[#0F172A]"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              {tab === "register" && (
                <motion.span
                  layoutId="login-auth-tab"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-white shadow-2xs"
                />
              )}
              <span className="relative z-10">Daftar</span>
            </button>
          </div>

          {/* Google Sign-In */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.985 }}
            disabled={isSubmitting}
            onClick={handleGoogleSignIn}
            className="flex w-full items-center justify-center gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-slate-300 hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {googleLoading ? (
              <Loader2 className="h-4 w-4 animate-spin text-[#64748B]" />
            ) : (
              <GoogleLogoSvg />
            )}
            <span>Masuk dengan Google</span>
          </motion.button>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#E2E8F0]" />
            <span className="text-xs font-medium text-slate-400">atau</span>
            <div className="h-px flex-1 bg-[#E2E8F0]" />
          </div>

          {authError && (
            <div className="mb-4 flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          {tab === "login" ? (
            <form
              onSubmit={loginForm.handleSubmit(onLoginSubmit)}
              className="space-y-4"
            >
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="nama@email.com"
                  {...loginForm.register("email")}
                  className="w-full rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15"
                />
                {loginForm.formState.errors.email && (
                  <p className="mt-1 text-xs text-rose-600">
                    {loginForm.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                  Kata Sandi
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimal 6 karakter"
                    {...loginForm.register("password")}
                    className="w-full rounded-2xl border border-[#E2E8F0] bg-white py-3 pl-4 pr-11 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0F172A]"
                    aria-label="Tampilkan kata sandi"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {loginForm.formState.errors.password && (
                  <p className="mt-1 text-xs text-rose-600">
                    {loginForm.formState.errors.password.message}
                  </p>
                )}
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loginForm.formState.isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <span>Masuk Sekarang</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </motion.button>
            </form>
          ) : (
            <form
              onSubmit={registerForm.handleSubmit(onRegisterSubmit)}
              className="space-y-4"
            >
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Nadia Putri"
                  {...registerForm.register("name")}
                  className="w-full rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15"
                />
                {registerForm.formState.errors.name && (
                  <p className="mt-1 text-xs text-rose-600">
                    {registerForm.formState.errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="nama@email.com"
                  {...registerForm.register("email")}
                  className="w-full rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15"
                />
                {registerForm.formState.errors.email && (
                  <p className="mt-1 text-xs text-rose-600">
                    {registerForm.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                  Kata Sandi
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimal 6 karakter"
                    {...registerForm.register("password")}
                    className="w-full rounded-2xl border border-[#E2E8F0] bg-white py-3 pl-4 pr-11 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0F172A]"
                    aria-label="Tampilkan kata sandi"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {registerForm.formState.errors.password && (
                  <p className="mt-1 text-xs text-rose-600">
                    {registerForm.formState.errors.password.message}
                  </p>
                )}
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {registerForm.formState.isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <span>Daftar & Lanjutkan</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
