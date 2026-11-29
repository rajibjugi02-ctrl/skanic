export type MajorCode = "PPLG" | "Animasi" | "BCF" | "TO" | "TPFL";

export interface UserProfile {
  fullName: string;
  schoolOrigin: string;
  desiredMajor: MajorCode;
  domicile: string;
}

export interface StoredUser {
  id: string;
  email: string;
  name: string;
  passwordHash?: string;
  provider: "credentials" | "google";
  onboardingCompleted: boolean;
  profile?: UserProfile;
}

export const MAJOR_OPTIONS: { code: MajorCode; label: string; fullName: string }[] = [
  {
    code: "PPLG",
    label: "PPLG",
    fullName: "Pengembangan Perangkat Lunak dan Gim",
  },
  {
    code: "Animasi",
    label: "Animasi",
    fullName: "Animasi 2D & 3D",
  },
  {
    code: "BCF",
    label: "BCF",
    fullName: "Broadcasting dan Perfilman",
  },
  {
    code: "TO",
    label: "TO",
    fullName: "Teknik Otomotif",
  },
  {
    code: "TPFL",
    label: "TPFL",
    fullName: "Teknik Pengelasan dan Fabrikasi Logam",
  },
];
