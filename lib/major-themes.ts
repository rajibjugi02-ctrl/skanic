import type { MajorCode } from "@/lib/types";

export interface MajorTheme {
  code: MajorCode;
  name: string;
  hexPrimary: string;
  hexAccent: string;
  hexSurface: string;
  activeBorder: string;
  cardBorder: string;
  iconBg: string;
  badgeBg: string;
  checkColor: string;
  highlightBox: string;
  surfaceBg: string;
  accentText: string;
  buttonBg: string;
}

export const MAJOR_THEMES: Record<MajorCode, MajorTheme> = {
  PPLG: {
    code: "PPLG",
    name: "Charcoal Graphite",
    hexPrimary: "#1E293B",
    hexAccent: "#0F172A",
    hexSurface: "#F1F5F9",
    activeBorder: "border-[#1E293B] ring-1 ring-[#1E293B]",
    cardBorder: "border-slate-300",
    iconBg: "bg-[#1E293B] text-white",
    badgeBg: "bg-slate-100 text-[#0F172A] border border-slate-200",
    checkColor: "text-[#334155]",
    highlightBox: "border-slate-200 bg-slate-100/80 text-[#0F172A]",
    surfaceBg: "bg-[#F1F5F9]",
    accentText: "text-[#1E293B]",
    buttonBg: "bg-[#1E293B] hover:bg-[#0F172A] text-white",
  },
  BCF: {
    code: "BCF",
    name: "Soft Sage Emerald",
    hexPrimary: "#059669",
    hexAccent: "#10B981",
    hexSurface: "#ECFDF5",
    activeBorder: "border-[#059669] ring-1 ring-[#059669]",
    cardBorder: "border-emerald-200",
    iconBg: "bg-[#059669] text-white",
    badgeBg: "bg-[#ECFDF5] text-[#059669] border border-emerald-200",
    checkColor: "text-[#059669]",
    highlightBox: "border-emerald-200 bg-[#ECFDF5] text-[#059669]",
    surfaceBg: "bg-[#ECFDF5]",
    accentText: "text-[#059669]",
    buttonBg: "bg-[#059669] hover:bg-[#047857] text-white",
  },
  Animasi: {
    code: "Animasi",
    name: "Deep Navy Slate",
    hexPrimary: "#1E3A8A",
    hexAccent: "#1D4ED8",
    hexSurface: "#EFF6FF",
    activeBorder: "border-[#1D4ED8] ring-1 ring-[#1D4ED8]",
    cardBorder: "border-blue-200",
    iconBg: "bg-[#1E3A8A] text-white",
    badgeBg: "bg-[#EFF6FF] text-[#1E3A8A] border border-blue-200",
    checkColor: "text-[#1D4ED8]",
    highlightBox: "border-blue-200 bg-[#EFF6FF] text-[#1E3A8A]",
    surfaceBg: "bg-[#EFF6FF]",
    accentText: "text-[#1E3A8A]",
    buttonBg: "bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white",
  },
  TPFL: {
    code: "TPFL",
    name: "Warm Amber Orange",
    hexPrimary: "#D97706",
    hexAccent: "#EA580C",
    hexSurface: "#FFFBEB",
    activeBorder: "border-[#D97706] ring-1 ring-[#D97706]",
    cardBorder: "border-amber-200",
    iconBg: "bg-[#D97706] text-white",
    badgeBg: "bg-[#FFFBEB] text-[#D97706] border border-amber-200",
    checkColor: "text-[#EA580C]",
    highlightBox: "border-amber-200 bg-[#FFFBEB] text-[#B45309]",
    surfaceBg: "bg-[#FFFBEB]",
    accentText: "text-[#D97706]",
    buttonBg: "bg-[#D97706] hover:bg-[#EA580C] text-white",
  },
  TO: {
    code: "TO",
    name: "Crimson Berry Slate",
    hexPrimary: "#BE123C",
    hexAccent: "#1E40AF",
    hexSurface: "#FFF1F2",
    activeBorder: "border-[#BE123C] ring-1 ring-[#BE123C]",
    cardBorder: "border-rose-200",
    iconBg: "bg-[#BE123C] text-white",
    badgeBg: "bg-[#FFF1F2] text-[#BE123C] border border-rose-200",
    checkColor: "text-[#BE123C]",
    highlightBox: "border-rose-200 bg-[#FFF1F2] text-[#9F1239]",
    surfaceBg: "bg-[#FFF1F2]",
    accentText: "text-[#BE123C]",
    buttonBg: "bg-[#BE123C] hover:bg-[#9F1239] text-white",
  },
};
