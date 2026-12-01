"use client";

import React from "react";

export type PhotoboxAccessoryType =
  | "lanyard"
  | "toga"
  | "smk-pk"
  | "pixel-glasses"
  | "clapperboard"
  | "wrench"
  | "bubble-otw"
  | "bubble-calon"
  | "bubble-skanic27"
  | "logo-skanic"
  | "star-sparkle"
  | "heart-badge"
  | "crown-juara"
  | "retro-sunglasses"
  | "badge-skanic2027";

export interface PhotoboxPlacedAccessory {
  instanceId: string;
  type: PhotoboxAccessoryType;
  x: number; // Persentase posisi horizontal 5..95%
  y: number; // Persentase posisi vertikal 5..95%
  scale: number; // Nilai skala numerik 0.4 .. 2.2 (default 1.0)
  rotation?: number; // Rotasi dalam derajat -180 .. 180 (default 0)
}

export interface AccessoryMeta {
  type: PhotoboxAccessoryType;
  label: string;
  category: "Sekolah" | "Vokasi" | "Stiker Lucu";
  viewBox: string;
  aspectRatio: number; // height / width
  baseWidthPct: number; // Persentase lebar proporsional terhadap container strip foto
}

export const PHOTOBOX_ACCESSORY_CATALOG: AccessoryMeta[] = [
  {
    type: "lanyard",
    label: "ID Card Calon Siswa",
    category: "Sekolah",
    viewBox: "0 0 140 140",
    aspectRatio: 1,
    baseWidthPct: 20,
  },
  {
    type: "toga",
    label: "Topi Toga Kelulusan",
    category: "Sekolah",
    viewBox: "0 0 150 110",
    aspectRatio: 110 / 150,
    baseWidthPct: 22,
  },
  {
    type: "smk-pk",
    label: "Pita SMK PK",
    category: "Sekolah",
    viewBox: "0 0 130 130",
    aspectRatio: 1,
    baseWidthPct: 18,
  },
  {
    type: "logo-skanic",
    label: "Logo SKANIC Stiker",
    category: "Sekolah",
    viewBox: "0 0 120 120",
    aspectRatio: 1,
    baseWidthPct: 17,
  },
  {
    type: "pixel-glasses",
    label: "Kacamata Pixel PPLG",
    category: "Vokasi",
    viewBox: "0 0 170 70",
    aspectRatio: 70 / 170,
    baseWidthPct: 26,
  },
  {
    type: "clapperboard",
    label: "Clapperboard Animasi",
    category: "Vokasi",
    viewBox: "0 0 140 120",
    aspectRatio: 120 / 140,
    baseWidthPct: 21,
  },
  {
    type: "wrench",
    label: "Kunci Pas TO & TPFL",
    category: "Vokasi",
    viewBox: "0 0 130 130",
    aspectRatio: 1,
    baseWidthPct: 18,
  },
  {
    type: "bubble-otw",
    label: 'Stiker "OTW SKANIC!"',
    category: "Stiker Lucu",
    viewBox: "0 0 170 75",
    aspectRatio: 75 / 170,
    baseWidthPct: 28,
  },
  {
    type: "bubble-calon",
    label: 'Stiker "Calon Anak SMK"',
    category: "Stiker Lucu",
    viewBox: "0 0 180 75",
    aspectRatio: 75 / 180,
    baseWidthPct: 29,
  },
  {
    type: "bubble-skanic27",
    label: 'Stiker "SKANIC2027"',
    category: "Stiker Lucu",
    viewBox: "0 0 150 70",
    aspectRatio: 70 / 150,
    baseWidthPct: 22,
  },
  {
    type: "star-sparkle",
    label: "Bintang Sparkle",
    category: "Stiker Lucu",
    viewBox: "0 0 120 120",
    aspectRatio: 1,
    baseWidthPct: 14,
  },
  {
    type: "heart-badge",
    label: "Stiker Hati SKANIC",
    category: "Stiker Lucu",
    viewBox: "0 0 120 110",
    aspectRatio: 110 / 120,
    baseWidthPct: 15,
  },
  {
    type: "crown-juara",
    label: "Mahkota Juara",
    category: "Stiker Lucu",
    viewBox: "0 0 140 100",
    aspectRatio: 100 / 140,
    baseWidthPct: 18,
  },
  {
    type: "retro-sunglasses",
    label: "Kacamata Keren",
    category: "Vokasi",
    viewBox: "0 0 170 68",
    aspectRatio: 68 / 170,
    baseWidthPct: 24,
  },
  {
    type: "badge-skanic2027",
    label: "Lencana SKANIC2027",
    category: "Sekolah",
    viewBox: "0 0 160 72",
    aspectRatio: 72 / 160,
    baseWidthPct: 22,
  },
];

export function getAccessoryMeta(type: PhotoboxAccessoryType): AccessoryMeta {
  return (
    PHOTOBOX_ACCESSORY_CATALOG.find((m) => m.type === type) ??
    PHOTOBOX_ACCESSORY_CATALOG[0]
  );
}

// Clean, 100% scalable SVG strings with responsive width="100%" height="100%"
export const ACCESSORY_SVG_DATA: Record<PhotoboxAccessoryType, string> = {
  lanyard: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-lanyard" x="-10%" y="-10%" width="125%" height="125%">
    <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity="0.25"/>
  </filter>
  <path d="M45,0 C45,25 60,35 66,45 L74,45 C80,35 95,25 95,0" fill="none" stroke="#1D4ED8" stroke-width="7" stroke-linecap="round"/>
  <path d="M45,0 C45,25 60,35 66,45 L74,45 C80,35 95,25 95,0" fill="none" stroke="#93C5FD" stroke-width="2" stroke-linecap="round"/>
  <rect x="64" y="44" width="12" height="10" rx="3" fill="#94A3B8" stroke="#FFFFFF" stroke-width="1.5"/>
  <g filter="url(#shadow-lanyard)">
    <rect x="25" y="52" width="90" height="82" rx="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
    <rect x="30" y="57" width="80" height="72" rx="8" fill="#2563EB"/>
    <rect x="30" y="57" width="80" height="22" rx="6" fill="#1E40AF"/>
    <text x="70" y="72" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-size="9" font-weight="900" text-anchor="middle" letter-spacing="0.5">SMKN 1 CIOMAS</text>
    <circle cx="50" cy="98" r="14" fill="#DBEAFE" stroke="#FFFFFF" stroke-width="1.5"/>
    <path d="M50,91 A6,6 0 1,0 50,103 A6,6 0 1,0 50,91 Z M42,108 C42,103 45,101 50,101 C55,101 58,103 58,108 Z" fill="#2563EB"/>
    <text x="72" y="93" fill="#FFFFFF" font-family="sans-serif" font-size="8" font-weight="bold">CALON SISWA</text>
    <rect x="70" y="98" width="34" height="12" rx="4" fill="#F59E0B"/>
    <text x="87" y="107" fill="#FFFFFF" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">2027</text>
  </g>
</svg>`,

  toga: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 110" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-toga" x="-10%" y="-10%" width="125%" height="125%">
    <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity="0.3"/>
  </filter>
  <g filter="url(#shadow-toga)">
    <path d="M42,50 L42,75 C42,88 108,88 108,75 L108,50 Z" fill="#0F172A" stroke="#FFFFFF" stroke-width="3"/>
    <ellipse cx="75" cy="74" rx="33" ry="10" fill="#1E293B"/>
    <polygon points="75,16 142,42 75,68 8,42" fill="#0F172A" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="75,20 136,42 75,64 14,42" fill="#1E293B"/>
    <circle cx="75" cy="42" r="5" fill="#F59E0B" stroke="#FFFFFF" stroke-width="1.5"/>
    <path d="M75,42 Q98,54 106,72" fill="none" stroke="#FBBF24" stroke-width="3" stroke-linecap="round"/>
    <rect x="103" y="70" width="8" height="18" rx="3" fill="#F59E0B" stroke="#FFFFFF" stroke-width="1.5"/>
  </g>
</svg>`,

  "smk-pk": `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 130" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-smkpk">
    <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity="0.25"/>
  </filter>
  <polygon points="50,75 36,120 54,112 62,122 62,80" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2"/>
  <polygon points="80,75 94,120 76,112 68,122 68,80" fill="#1E40AF" stroke="#FFFFFF" stroke-width="2"/>
  <g filter="url(#shadow-smkpk)">
    <circle cx="65" cy="55" r="44" fill="#FFFFFF"/>
    <circle cx="65" cy="55" r="40" fill="#2563EB"/>
    <circle cx="65" cy="55" r="33" fill="#1E40AF" stroke="#FBBF24" stroke-width="2.5" stroke-dasharray="4 2"/>
    <text x="65" y="48" fill="#FDE047" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="900" text-anchor="middle" letter-spacing="1">SMK</text>
    <rect x="42" y="54" width="46" height="18" rx="6" fill="#F59E0B" stroke="#FFFFFF" stroke-width="1"/>
    <text x="65" y="67" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-size="10" font-weight="900" text-anchor="middle">PK</text>
    <text x="65" y="80" fill="#93C5FD" font-family="sans-serif" font-size="6.5" font-weight="bold" text-anchor="middle">UNGGULAN</text>
  </g>
</svg>`,

  "logo-skanic": `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-logo-acc">
    <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity="0.3"/>
  </filter>
  <g filter="url(#shadow-logo-acc)">
    <path d="M60,6 L108,22 C108,70 60,114 60,114 C60,114 12,70 12,22 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"/>
    <path d="M60,10 L104,24 C104,68 60,110 60,110 C60,110 16,68 16,24 Z" fill="#1E40AF"/>
    <path d="M60,20 L96,32 C96,64 60,98 60,98 C60,98 24,64 24,32 Z" fill="#E2E8F0"/>
    <circle cx="60" cy="55" r="16" fill="#0F172A"/>
    <circle cx="60" cy="55" r="9" fill="#E2E8F0"/>
    <rect x="54" y="49" width="12" height="10" rx="2" fill="#2563EB"/>
    <path d="M30,68 C35,82 50,86 60,86 C70,86 85,82 90,68 C80,76 65,77 60,77 C55,77 40,76 30,68 Z" fill="#F59E0B"/>
    <text x="60" y="28" fill="#FFFFFF" font-family="sans-serif" font-size="6.5" font-weight="bold" text-anchor="middle">SMKN 1</text>
    <text x="60" y="94" fill="#0F172A" font-family="sans-serif" font-size="6.5" font-weight="900" text-anchor="middle">CIOMAS</text>
  </g>
</svg>`,

  "pixel-glasses": `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 70" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-pixel">
    <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity="0.3"/>
  </filter>
  <g filter="url(#shadow-pixel)">
    <path d="M8,20 H54 V46 H38 V40 H22 V46 H8 Z M70,20 H116 V46 H100 V40 H84 V46 H70 Z M54,24 H70 V32 H54 Z M0,16 H8 V26 H0 Z M116,20 H132 V16 H148 V26 H132 V26 Z"
      fill="#FFFFFF" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round"/>
    <rect x="12" y="22" width="40" height="22" fill="#0F172A"/>
    <rect x="18" y="26" width="12" height="12" fill="#38BDF8"/>
    <rect x="34" y="32" width="6" height="6" fill="#FFFFFF"/>
    <rect x="52" y="26" width="18" height="8" fill="#0F172A"/>
    <rect x="70" y="22" width="40" height="22" fill="#0F172A"/>
    <rect x="76" y="26" width="12" height="12" fill="#38BDF8"/>
    <rect x="92" y="32" width="6" height="6" fill="#FFFFFF"/>
    <rect x="2" y="18" width="10" height="6" fill="#0F172A"/>
    <rect x="110" y="22" width="16" height="6" fill="#0F172A"/>
    <rect x="126" y="16" width="22" height="6" fill="#0F172A"/>
    <rect x="120" y="34" width="40" height="14" rx="4" fill="#10B981" stroke="#FFFFFF" stroke-width="1.5"/>
    <text x="140" y="44" fill="#FFFFFF" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle">&lt;PPLG/&gt;</text>
  </g>
</svg>`,

  clapperboard: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 120" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-clap">
    <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity="0.3"/>
  </filter>
  <g filter="url(#shadow-clap)">
    <rect x="10" y="10" width="100" height="90" rx="10" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="5"/>
    <g transform="rotate(-10 20 40)">
      <rect x="15" y="18" width="94" height="20" rx="4" fill="#0F172A"/>
      <polygon points="25,18 35,18 25,38 15,38" fill="#F8FAFC"/>
      <polygon points="45,18 55,18 45,38 35,38" fill="#F8FAFC"/>
      <polygon points="65,18 75,18 65,38 55,38" fill="#F8FAFC"/>
      <polygon points="85,18 95,18 85,38 75,38" fill="#F8FAFC"/>
    </g>
    <rect x="14" y="42" width="92" height="54" rx="6" fill="#0F172A"/>
    <rect x="20" y="48" width="80" height="14" rx="3" fill="#1E293B"/>
    <text x="60" y="58" fill="#38BDF8" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="bold" text-anchor="middle">ANIMASI &amp; BCF</text>
    <text x="25" y="76" fill="#F8FAFC" font-family="monospace" font-size="7">SCENE: 2027</text>
    <text x="25" y="88" fill="#F8FAFC" font-family="monospace" font-size="7">TAKE: 01 ACTION</text>
    <polygon points="120,20 122,26 128,26 123,30 125,36 120,32 115,36 117,30 112,26 118,26" fill="#FBBF24" stroke="#FFFFFF" stroke-width="1.5"/>
    <polygon points="128,45 129,48 132,48 130,50 131,53 128,51 125,53 126,50 124,48 127,48" fill="#F59E0B" stroke="#FFFFFF" stroke-width="1"/>
  </g>
</svg>`,

  wrench: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 130" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-wrench">
    <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity="0.3"/>
  </filter>
  <g filter="url(#shadow-wrench)">
    <circle cx="65" cy="65" r="46" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="4"/>
    <circle cx="65" cy="65" r="42" fill="#F59E0B"/>
    <g transform="rotate(45 65 65)">
      <rect x="60" y="24" width="10" height="82" rx="4" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>
      <path d="M54,28 C54,16 76,16 76,28 L69,28 L69,32 L61,32 L61,28 Z" fill="#94A3B8" stroke="#0F172A" stroke-width="2"/>
      <circle cx="65" cy="98" r="9" fill="#94A3B8" stroke="#0F172A" stroke-width="2"/>
      <circle cx="65" cy="98" r="4" fill="#F59E0B"/>
    </g>
    <circle cx="65" cy="65" r="14" fill="#0F172A" stroke="#FFFFFF" stroke-width="2"/>
    <circle cx="65" cy="65" r="6" fill="#F59E0B"/>
    <rect x="36" y="92" width="58" height="16" rx="6" fill="#0F172A" stroke="#FFFFFF" stroke-width="1.5"/>
    <text x="65" y="103" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="900" text-anchor="middle">TO &amp; TPFL</text>
  </g>
</svg>`,

  "bubble-otw": `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 75" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-otw">
    <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity="0.25"/>
  </filter>
  <g filter="url(#shadow-otw)">
    <path d="M20,10 H150 A16,16 0 0,1 166,26 V44 A16,16 0 0,1 150,60 H48 L28,72 L32,60 H20 A16,16 0 0,1 4,44 V26 A16,16 0 0,1 20,10 Z"
      fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M22,14 H148 A12,12 0 0,1 160,26 V44 A12,12 0 0,1 148,56 H46 L32,64 L34,56 H22 A12,12 0 0,1 10,44 V26 A12,12 0 0,1 22,14 Z"
      fill="#2563EB"/>
    <text x="85" y="40" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-size="16" font-weight="900" text-anchor="middle" letter-spacing="1">
      OTW SKANIC!
    </text>
  </g>
</svg>`,

  "bubble-calon": `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 75" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-calon">
    <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity="0.25"/>
  </filter>
  <g filter="url(#shadow-calon)">
    <path d="M20,10 H160 A16,16 0 0,1 176,26 V44 A16,16 0 0,1 160,60 H130 L140,72 L115,60 H20 A16,16 0 0,1 4,44 V26 A16,16 0 0,1 20,10 Z"
      fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M22,14 H158 A12,12 0 0,1 170,26 V44 A12,12 0 0,1 158,56 H128 L134,64 L117,56 H22 A12,12 0 0,1 10,44 V26 A12,12 0 0,1 22,14 Z"
      fill="#F59E0B"/>
    <text x="90" y="39" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="900" text-anchor="middle" letter-spacing="0.5">
      Calon Anak SMK
    </text>
  </g>
</svg>`,

  "bubble-skanic27": `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 70" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-s27">
    <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity="0.25"/>
  </filter>
  <g filter="url(#shadow-s27)">
    <rect x="6" y="8" width="138" height="52" rx="26" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>
    <rect x="10" y="12" width="130" height="44" rx="22" fill="#0F172A"/>
    <polygon points="28,24 30,29 35,29 31,32 33,37 28,34 23,37 25,32 21,29 26,29" fill="#FBBF24"/>
    <text x="84" y="39" fill="#F8FAFC" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="900" text-anchor="middle" letter-spacing="0.8">
      SKANIC2027
    </text>
  </g>
</svg>`,

  "star-sparkle": `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-star">
    <feDropShadow dx="0" dy="3" stdDeviation="2" flood-opacity="0.22"/>
  </filter>
  <g filter="url(#shadow-star)">
    <path d="M60,8 L72,44 L110,60 L72,76 L60,112 L48,76 L10,60 L48,44 Z" fill="#FBBF24" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="94" cy="24" r="7" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
    <circle cx="26" cy="94" r="5" fill="#F472B6" stroke="#FFFFFF" stroke-width="2"/>
  </g>
</svg>`,

  "heart-badge": `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 110" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-heart">
    <feDropShadow dx="0" dy="3" stdDeviation="2" flood-opacity="0.22"/>
  </filter>
  <g filter="url(#shadow-heart)">
    <path d="M60,96 C60,96 14,68 14,38 C14,22 27,12 40,12 C49,12 56,17 60,24 C64,17 71,12 80,12 C93,12 106,22 106,38 C106,68 60,96 60,96 Z" fill="#FB7185" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="38" cy="34" r="5" fill="#FFE4E6" opacity="0.8"/>
  </g>
</svg>`,

  "crown-juara": `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 100" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-crown">
    <feDropShadow dx="0" dy="3" stdDeviation="2" flood-opacity="0.25"/>
  </filter>
  <g filter="url(#shadow-crown)">
    <path d="M18,78 L12,30 L44,52 L70,18 L96,52 L128,30 L122,78 Z" fill="#F59E0B" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/>
    <rect x="18" y="74" width="104" height="14" rx="5" fill="#D97706" stroke="#FFFFFF" stroke-width="3"/>
    <circle cx="70" cy="18" r="6" fill="#FDE047" stroke="#FFFFFF" stroke-width="2"/>
    <circle cx="12" cy="30" r="5" fill="#FDE047" stroke="#FFFFFF" stroke-width="2"/>
    <circle cx="128" cy="30" r="5" fill="#FDE047" stroke="#FFFFFF" stroke-width="2"/>
  </g>
</svg>`,

  "retro-sunglasses": `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 68" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-sunglass">
    <feDropShadow dx="0" dy="3" stdDeviation="2" flood-opacity="0.25"/>
  </filter>
  <g filter="url(#shadow-sunglass)">
    <rect x="8" y="14" width="66" height="40" rx="14" fill="#0F172A" stroke="#FFFFFF" stroke-width="3.5"/>
    <rect x="96" y="14" width="66" height="40" rx="14" fill="#0F172A" stroke="#FFFFFF" stroke-width="3.5"/>
    <path d="M74,26 Q85,20 96,26" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
    <line x1="20" y1="26" x2="36" y2="20" stroke="#38BDF8" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
    <line x1="108" y1="26" x2="124" y2="20" stroke="#38BDF8" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
  </g>
</svg>`,

  "badge-skanic2027": `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 72" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <filter id="shadow-b27">
    <feDropShadow dx="0" dy="3" stdDeviation="2" flood-opacity="0.25"/>
  </filter>
  <g filter="url(#shadow-b27)">
    <rect x="8" y="10" width="144" height="52" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2.5"/>
    <rect x="13" y="15" width="134" height="42" rx="12" fill="#1E3A8A"/>
    <text x="80" y="34" fill="#93C5FD" font-family="'Plus Jakarta Sans', sans-serif" font-size="9" font-weight="800" text-anchor="middle" letter-spacing="1.2">SMKN 1 CIOMAS</text>
    <text x="80" y="49" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" font-weight="900" text-anchor="middle" letter-spacing="1">SKANIC2027</text>
  </g>
</svg>`,
};
