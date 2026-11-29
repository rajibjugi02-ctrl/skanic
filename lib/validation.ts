import { z } from "zod";

export const MAJOR_CODES = ["PPLG", "Animasi", "BCF", "TO", "TPFL"] as const;

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email wajib diisi")
    .email("Format email tidak valid"),
  password: z
    .string()
    .min(6, "Kata sandi minimal 6 karakter"),
});

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter")
    .max(80, "Nama maksimal 80 karakter"),
  email: z
    .string()
    .trim()
    .min(1, "Email wajib diisi")
    .email("Format email tidak valid"),
  password: z
    .string()
    .min(6, "Kata sandi minimal 6 karakter")
    .max(100, "Kata sandi terlalu panjang"),
});

export const onboardingSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Nama lengkap minimal 2 karakter")
    .max(80, "Nama lengkap maksimal 80 karakter"),
  schoolOrigin: z
    .string()
    .trim()
    .min(3, "Asal sekolah (SMP/MTs) minimal 3 karakter")
    .max(100, "Asal sekolah maksimal 100 karakter"),
  desiredMajor: z.enum(MAJOR_CODES, {
    message: "Pilih salah satu jurusan yang diminati",
  }),
  domicile: z
    .string()
    .trim()
    .min(2, "Lokasi atau domisili minimal 2 karakter")
    .max(80, "Domisili maksimal 80 karakter"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type OnboardingInput = z.infer<typeof onboardingSchema>;
