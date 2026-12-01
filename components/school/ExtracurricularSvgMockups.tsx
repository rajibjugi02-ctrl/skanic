import React from "react";

interface SvgMockupProps {
  id: string;
  className?: string;
}

export function PaskibraSvg() {
  return (
    <svg
      viewBox="0 0 320 140"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ilustrasi Paskibra SMKN 1 Ciomas"
    >
      <defs>
        <linearGradient id="paskibra-bg" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0F172A" />
          <stop offset="0.6" stopColor="#1E293B" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="gold-grad" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FDE047" />
          <stop offset="0.5" stopColor="#EAB308" />
          <stop offset="1" stopColor="#CA8A04" />
        </linearGradient>
        <filter id="paskibra-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Background with subtle grid lines */}
      <rect width="320" height="140" fill="url(#paskibra-bg)" />
      <circle cx="270" cy="70" r="60" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
      <circle cx="270" cy="70" r="95" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 4" opacity="0.15" />

      {/* Flagpole */}
      <line x1="85" y1="18" x2="85" y2="130" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
      <circle cx="85" cy="18" r="5" fill="url(#gold-grad)" />
      <line x1="88" y1="26" x2="88" y2="82" stroke="#94A3B8" strokeWidth="1" strokeDasharray="2 2" />

      {/* Waving Indonesian Red & White Flag */}
      <path
        d="M87 24 C115 20, 140 32, 175 25 C190 22, 205 27, 215 25 L215 54 C205 56, 190 51, 175 54 C140 61, 115 49, 87 53 Z"
        fill="#DC2626"
      />
      <path
        d="M87 53 C115 49, 140 61, 175 54 C190 51, 205 56, 215 54 L215 83 C205 85, 190 80, 175 83 C140 90, 115 78, 87 82 Z"
        fill="#F8FAFC"
        stroke="#E2E8F0"
        strokeWidth="0.5"
      />

      {/* Gold Shield Badge with Star */}
      <g transform="translate(230, 42)">
        <path
          d="M32 0 L60 12 C60 42, 32 68, 32 68 C32 68, 4 42, 4 12 Z"
          fill="url(#gold-grad)"
          stroke="#FEF08A"
          strokeWidth="2"
        />
        <path
          d="M32 6 L54 16 C54 40, 32 60, 32 60 C32 60, 10 40, 10 16 Z"
          fill="#1E293B"
          opacity="0.9"
        />
        {/* Star */}
        <polygon
          points="32,20 35.5,29 45,29 37.5,35 40,44 32,38.5 24,44 26.5,35 19,29 28.5,29"
          fill="url(#gold-grad)"
          filter="url(#paskibra-glow)"
        />
      </g>

      {/* Clean text badge in bottom left */}
      <rect x="20" y="105" width="85" height="20" rx="10" fill="#0F172A" opacity="0.6" />
      <text x="62.5" y="119" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="bold" letterSpacing="1">
        PASKIBRA
      </text>
    </svg>
  );
}

export function PramukaSvg() {
  return (
    <svg
      viewBox="0 0 320 140"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ilustrasi Pramuka SMKN 1 Ciomas"
    >
      <defs>
        <linearGradient id="pramuka-bg" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#451A03" />
          <stop offset="0.6" stopColor="#78350F" />
          <stop offset="1" stopColor="#B45309" />
        </linearGradient>
        <radialGradient id="pramuka-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#78350F" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="320" height="140" fill="url(#pramuka-bg)" />
      <circle cx="100" cy="70" r="65" fill="url(#pramuka-sun)" />

      {/* Coconut Shoot Silhouette (Tunas Kelapa) */}
      <g transform="translate(68, 20)">
        {/* Coconut Seed base */}
        <ellipse cx="32" cy="78" rx="22" ry="17" fill="#FBBF24" />
        {/* Two emerging shoots */}
        <path
          d="M32 78 C25 60, 10 40, 2 12 C18 25, 28 45, 32 78 Z"
          fill="#FDE68A"
        />
        <path
          d="M32 78 C38 52, 54 28, 64 6 C52 24, 42 50, 32 78 Z"
          fill="#F59E0B"
        />
        {/* Central stem */}
        <path
          d="M30 78 C30 45, 31 20, 32 0 C33 20, 34 45, 34 78 Z"
          fill="#FEF08A"
        />
      </g>

      {/* Scouting Navigation Compass */}
      <g transform="translate(205, 18)">
        <circle cx="52" cy="52" r="48" fill="#1C1917" stroke="#FDE68A" strokeWidth="2.5" />
        <circle cx="52" cy="52" r="42" stroke="#78350F" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="52" cy="52" r="36" fill="#292524" />

        {/* Cardinal markers */}
        <text x="52" y="24" textAnchor="middle" fill="#EF4444" fontSize="10" fontWeight="bold">N</text>
        <text x="52" y="88" textAnchor="middle" fill="#E7E5E4" fontSize="9" fontWeight="bold">S</text>
        <text x="84" y="55" textAnchor="middle" fill="#E7E5E4" fontSize="9" fontWeight="bold">E</text>
        <text x="20" y="55" textAnchor="middle" fill="#E7E5E4" fontSize="9" fontWeight="bold">W</text>

        {/* Compass Needle */}
        <polygon points="52,28 57,52 47,52" fill="#EF4444" />
        <polygon points="52,76 57,52 47,52" fill="#E7E5E4" />
        <circle cx="52" cy="52" r="5" fill="#F59E0B" stroke="#292524" strokeWidth="1.5" />
      </g>

      {/* Scout Rope Border Accent */}
      <path
        d="M20 124 Q 75 116, 130 124 T 240 124 T 300 124"
        stroke="#FDE68A"
        strokeWidth="2.5"
        strokeDasharray="6 4"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );
}

export function RohisSvg() {
  return (
    <svg
      viewBox="0 0 320 140"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ilustrasi Rohis SMKN 1 Ciomas"
    >
      <defs>
        <linearGradient id="rohis-bg" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#064E3B" />
          <stop offset="0.6" stopColor="#047857" />
          <stop offset="1" stopColor="#0D9488" />
        </linearGradient>
      </defs>

      <rect width="320" height="140" fill="url(#rohis-bg)" />

      {/* Mosque Silhouette / Dome in background */}
      <g opacity="0.35" transform="translate(180, 10)">
        {/* Main Dome */}
        <path
          d="M60 110 L60 65 C60 25, 80 15, 90 0 C100 15, 120 25, 120 65 L120 110 Z"
          fill="#A7F3D0"
        />
        {/* Crescent on dome */}
        <circle cx="90" cy="-6" r="6" fill="#FDE047" />
        <circle cx="92" cy="-8" r="5" fill="#047857" />

        {/* Side Minaret */}
        <rect x="25" y="35" width="14" height="75" rx="3" fill="#A7F3D0" />
        <polygon points="25,35 32,15 39,35" fill="#A7F3D0" />
      </g>

      {/* Glowing Star in Night Sky */}
      <polygon points="215,22 217,28 223,28 218,32 220,38 215,34 210,38 212,32 207,28 213,28" fill="#FDE047" />
      <circle cx="280" cy="30" r="1.5" fill="#FFFFFF" opacity="0.8" />
      <circle cx="260" cy="50" r="1" fill="#FFFFFF" opacity="0.6" />
      <circle cx="170" cy="38" r="1.5" fill="#FFFFFF" opacity="0.7" />

      {/* Open Holy Book (Al-Qur'an) on Wooden Rehal */}
      <g transform="translate(45, 34)">
        {/* Rehal (Dudukan Kayu Geometris) */}
        <path d="M15 76 L75 42 L85 48 L25 82 Z" fill="#78350F" />
        <path d="M75 76 L15 42 L5 48 L65 82 Z" fill="#92400E" />

        {/* Soft Radiance from Pages */}
        <ellipse cx="45" cy="40" rx="36" ry="18" fill="#F0FDF4" opacity="0.25" />

        {/* Left Page */}
        <path
          d="M45 42 C30 35, 12 36, 6 42 L8 68 C16 63, 32 62, 45 68 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="0.8"
        />
        {/* Right Page */}
        <path
          d="M45 42 C60 35, 78 36, 84 42 L82 68 C74 63, 58 62, 45 68 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="0.8"
        />
        {/* Script lines */}
        <line x1="16" y1="48" x2="38" y2="48" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <line x1="14" y1="54" x2="36" y2="54" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <line x1="16" y1="60" x2="34" y2="60" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />

        <line x1="52" y1="48" x2="74" y2="48" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <line x1="54" y1="54" x2="76" y2="54" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <line x1="56" y1="60" x2="74" y2="60" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      </g>
    </svg>
  );
}

export function EnglishClubSvg() {
  return (
    <svg
      viewBox="0 0 320 140"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ilustrasi English Club SMKN 1 Ciomas"
    >
      <defs>
        <linearGradient id="english-bg" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#312E81" />
          <stop offset="0.6" stopColor="#4338CA" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>

      <rect width="320" height="140" fill="url(#english-bg)" />

      {/* Global Communication Wireframe Globe */}
      <g transform="translate(200, 16)" opacity="0.85">
        <circle cx="55" cy="55" r="50" stroke="#A5B4FC" strokeWidth="1.5" strokeDasharray="4 2" />
        <ellipse cx="55" cy="55" rx="24" ry="50" stroke="#818CF8" strokeWidth="1.5" />
        <line x1="5" y1="55" x2="105" y2="55" stroke="#818CF8" strokeWidth="1.5" />
        <line x1="16" y1="30" x2="94" y2="30" stroke="#6366F1" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="16" y1="80" x2="94" y2="80" stroke="#6366F1" strokeWidth="1" strokeDasharray="2 2" />
        {/* Communication Nodes */}
        <circle cx="55" cy="30" r="3.5" fill="#38BDF8" />
        <circle cx="75" cy="55" r="3.5" fill="#F472B6" />
        <circle cx="35" cy="80" r="3.5" fill="#FBBF24" />
      </g>

      {/* Chat Speech Bubbles with Typography */}
      <g transform="translate(32, 22)">
        {/* Main Bubble: Aa Typography */}
        <rect x="0" y="0" width="105" height="65" rx="18" fill="#FFFFFF" />
        <polygon points="25,65 15,82 40,65" fill="#FFFFFF" />
        <text x="24" y="44" fill="#312E81" fontSize="28" fontWeight="900" fontFamily="sans-serif">
          Aa
        </text>
        <circle cx="76" cy="34" r="14" fill="#EEF2FF" />
        <text x="76" y="38" textAnchor="middle" fill="#4F46E5" fontSize="12" fontWeight="bold">
          EN
        </text>

        {/* Secondary Bubble: Global Voice */}
        <g transform="translate(70, 48)">
          <rect x="0" y="0" width="85" height="38" rx="14" fill="#F59E0B" />
          <polygon points="65,38 75,48 55,38" fill="#F59E0B" />
          <text x="42.5" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="extrabold" letterSpacing="0.5">
            SPEAK UP
          </text>
        </g>
      </g>
    </svg>
  );
}

export function PmrSvg() {
  return (
    <svg
      viewBox="0 0 320 140"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ilustrasi PMR SMKN 1 Ciomas"
    >
      <defs>
        <linearGradient id="pmr-bg" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7F1D1D" />
          <stop offset="0.6" stopColor="#991B1B" />
          <stop offset="1" stopColor="#DC2626" />
        </linearGradient>
      </defs>

      <rect width="320" height="140" fill="url(#pmr-bg)" />

      {/* Heartbeat EKG Pulse Line across background */}
      <path
        d="M0 72 L95 72 L110 50 L125 96 L140 32 L152 108 L165 72 L320 72"
        stroke="#FECACA"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.4"
      />

      {/* First Aid Emergency Kit Box */}
      <g transform="translate(42, 25)">
        {/* Kit Handle */}
        <path d="M42 16 C42 6, 68 6, 68 16" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        {/* Kit Body */}
        <rect x="10" y="16" width="90" height="74" rx="14" fill="#FFFFFF" />
        {/* Lock clips */}
        <rect x="24" y="14" width="8" height="6" rx="2" fill="#94A3B8" />
        <rect x="78" y="14" width="8" height="6" rx="2" fill="#94A3B8" />

        {/* Red Cross Emblem */}
        <g transform="translate(55, 53)">
          <rect x="-7" y="-22" width="14" height="44" rx="4" fill="#DC2626" />
          <rect x="-22" y="-7" width="44" height="14" rx="4" fill="#DC2626" />
        </g>
      </g>

      {/* Medical Stethoscope / Shield Icon */}
      <g transform="translate(205, 24)">
        <circle cx="50" cy="50" r="44" fill="#FFFFFF" opacity="0.12" />
        <circle cx="50" cy="50" r="34" fill="#FFFFFF" />

        {/* Inner Caduceus / Heart with Pulse */}
        <path
          d="M50 36 C42 26, 28 32, 34 46 C38 56, 50 64, 50 64 C50 64, 62 56, 66 46 C72 32, 58 26, 50 36 Z"
          fill="#DC2626"
        />
        <path
          d="M38 48 L44 48 L47 43 L52 54 L56 46 L62 48"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

export function VoliSvg() {
  return (
    <svg
      viewBox="0 0 320 140"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ilustrasi Bola Voli SMKN 1 Ciomas"
    >
      <defs>
        <linearGradient id="voli-bg" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0369A1" />
          <stop offset="0.6" stopColor="#0284C7" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
      </defs>

      <rect width="320" height="140" fill="url(#voli-bg)" />

      {/* Volleyball Net in foreground/midground */}
      <g transform="translate(0, 55)">
        {/* Net top tape */}
        <line x1="0" y1="20" x2="320" y2="35" stroke="#FFFFFF" strokeWidth="5" />
        {/* Net grid */}
        <line x1="0" y1="36" x2="320" y2="51" stroke="#E2E8F0" strokeWidth="1.5" opacity="0.7" />
        <line x1="0" y1="52" x2="320" y2="67" stroke="#E2E8F0" strokeWidth="1.5" opacity="0.7" />
        <line x1="0" y1="68" x2="320" y2="83" stroke="#E2E8F0" strokeWidth="1.5" opacity="0.7" />

        {/* Vertical mesh bars */}
        {Array.from({ length: 16 }).map((_, i) => (
          <line
            key={i}
            x1={20 * i + 10}
            y1={20 + i * 1}
            x2={20 * i + 10}
            y2={85 + i * 1}
            stroke="#E2E8F0"
            strokeWidth="1.5"
            opacity="0.6"
          />
        ))}

        {/* Antenna */}
        <line x1="260" y1="-25" x2="260" y2="85" stroke="#EF4444" strokeWidth="4" />
        <line x1="260" y1="-15" x2="260" y2="-5" stroke="#FFFFFF" strokeWidth="4" />
        <line x1="260" y1="5" x2="260" y2="15" stroke="#FFFFFF" strokeWidth="4" />
      </g>

      {/* Motion trail for volleyball spike */}
      <path
        d="M70 20 Q 115 15, 150 45"
        stroke="#FEF08A"
        strokeWidth="3"
        strokeDasharray="6 4"
        fill="none"
        opacity="0.8"
      />

      {/* Volleyball (Mikasa 18-panel Tri-Color: Yellow, Blue, White) */}
      <g transform="translate(145, 12)">
        <circle cx="42" cy="42" r="36" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
        {/* Curved Panel 1 (Blue) */}
        <path
          d="M12 28 C26 22, 44 26, 56 12 C44 8, 24 14, 12 28 Z"
          fill="#1D4ED8"
        />
        {/* Curved Panel 2 (Yellow) */}
        <path
          d="M56 12 C62 30, 74 38, 78 42 C78 30, 70 18, 56 12 Z"
          fill="#EAB308"
        />
        {/* Curved Panel 3 (Blue) */}
        <path
          d="M12 28 C18 48, 22 62, 34 74 C26 70, 16 52, 12 28 Z"
          fill="#1D4ED8"
        />
        {/* Curved Panel 4 (Yellow) */}
        <path
          d="M34 74 C48 64, 58 66, 74 58 C68 70, 50 76, 34 74 Z"
          fill="#EAB308"
        />
        {/* Curved Panel 5 Center (White & Curves) */}
        <path
          d="M30 38 C42 34, 52 40, 58 52 C46 56, 36 50, 30 38 Z"
          fill="#FDE047"
        />
        <circle cx="42" cy="42" r="36" fill="none" stroke="#0F172A" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function BasketSvg() {
  return (
    <svg
      viewBox="0 0 320 140"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ilustrasi Bola Basket SMKN 1 Ciomas"
    >
      <defs>
        <linearGradient id="basket-bg" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9A3412" />
          <stop offset="0.6" stopColor="#C2410C" />
          <stop offset="1" stopColor="#EA580C" />
        </linearGradient>
      </defs>

      <rect width="320" height="140" fill="url(#basket-bg)" />

      {/* Basketball Backboard and Hoop */}
      <g transform="translate(190, 16)">
        {/* Backboard */}
        <rect x="35" y="6" width="75" height="58" rx="6" fill="#FFFFFF" opacity="0.9" stroke="#EA580C" strokeWidth="2.5" />
        <rect x="52" y="24" width="40" height="28" rx="3" fill="none" stroke="#EA580C" strokeWidth="2" />

        {/* Rim (Ring Basket) */}
        <ellipse cx="42" cy="52" rx="22" ry="5" fill="none" stroke="#EA580C" strokeWidth="4" />
        {/* Net */}
        <path
          d="M22 52 L28 85 L38 85 L32 52 M62 52 L56 85 L46 85 L52 52 M32 52 L42 85 L52 52 M26 66 L58 66 M30 76 L54 76"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity="0.8"
        />
      </g>

      {/* Motion Arc */}
      <path
        d="M80 88 Q 120 12, 195 44"
        stroke="#FED7AA"
        strokeWidth="2.5"
        strokeDasharray="5 4"
        fill="none"
        opacity="0.7"
      />

      {/* Basketball */}
      <g transform="translate(45, 40)">
        <circle cx="36" cy="36" r="32" fill="#EA580C" stroke="#431407" strokeWidth="2" />
        {/* Basketball Rib Lines */}
        <line x1="4" y1="36" x2="68" y2="36" stroke="#431407" strokeWidth="2" />
        <line x1="36" y1="4" x2="36" y2="68" stroke="#431407" strokeWidth="2" />
        <path d="M14 14 C28 26, 28 46, 14 58" stroke="#431407" strokeWidth="2" fill="none" />
        <path d="M58 14 C44 26, 44 46, 58 58" stroke="#431407" strokeWidth="2" fill="none" />
        {/* Highlight */}
        <ellipse cx="26" cy="22" rx="10" ry="6" fill="#FED7AA" opacity="0.4" transform="rotate(-30 26 22)" />
      </g>
    </svg>
  );
}

export function FutsalSvg() {
  return (
    <svg
      viewBox="0 0 320 140"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ilustrasi Futsal SMKN 1 Ciomas"
    >
      <defs>
        <linearGradient id="futsal-bg" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#064E3B" />
          <stop offset="0.6" stopColor="#047857" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
      </defs>

      <rect width="320" height="140" fill="url(#futsal-bg)" />

      {/* Futsal Pitch Lines */}
      <path
        d="M0 120 L320 120 M160 120 L160 50"
        stroke="#FFFFFF"
        strokeWidth="2"
        opacity="0.3"
      />
      <circle cx="160" cy="120" r="35" stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.3" />

      {/* Goal Post (Gawang Futsal) in Background */}
      <g transform="translate(195, 25)">
        {/* Net mesh */}
        <polygon points="12,14 85,14 100,85 0,85" fill="#FFFFFF" opacity="0.15" />
        <path
          d="M20 14 L10 85 M40 14 L32 85 M60 14 L55 85 M80 14 L78 85 M10 40 L90 40 M5 65 L95 65"
          stroke="#FFFFFF"
          strokeWidth="1"
          opacity="0.35"
        />
        {/* Red & White Goal Bars */}
        <rect x="0" y="8" width="10" height="78" fill="#FFFFFF" />
        <rect x="0" y="24" width="10" height="18" fill="#EF4444" />
        <rect x="0" y="58" width="10" height="18" fill="#EF4444" />

        <rect x="85" y="8" width="10" height="78" fill="#FFFFFF" />
        <rect x="85" y="24" width="10" height="18" fill="#EF4444" />
        <rect x="85" y="58" width="10" height="18" fill="#EF4444" />

        <rect x="0" y="8" width="95" height="10" fill="#FFFFFF" />
        <rect x="22" y="8" width="20" height="10" fill="#EF4444" />
        <rect x="62" y="8" width="20" height="10" fill="#EF4444" />
      </g>

      {/* Ball Speed Streaks */}
      <line x1="20" y1="62" x2="68" y2="62" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <line x1="30" y1="74" x2="72" y2="74" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      <line x1="15" y1="86" x2="62" y2="86" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.4" />

      {/* Classic Futsal / Football with Hex/Pentagon pattern */}
      <g transform="translate(85, 36)">
        <circle cx="34" cy="34" r="30" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        {/* Central Pentagon */}
        <polygon points="34,22 44,29 40,41 28,41 24,29" fill="#0F172A" />
        {/* Border Pentagons connected */}
        <polygon points="34,4 40,12 28,12" fill="#0F172A" />
        <polygon points="62,24 54,26 58,36" fill="#0F172A" />
        <polygon points="54,54 48,46 56,42" fill="#0F172A" />
        <polygon points="14,54 20,46 12,42" fill="#0F172A" />
        <polygon points="6,24 14,26 10,36" fill="#0F172A" />
        {/* Seams */}
        <line x1="34" y1="22" x2="34" y2="12" stroke="#0F172A" strokeWidth="1.5" />
        <line x1="44" y1="29" x2="54" y2="26" stroke="#0F172A" strokeWidth="1.5" />
        <line x1="40" y1="41" x2="48" y2="46" stroke="#0F172A" strokeWidth="1.5" />
        <line x1="28" y1="41" x2="20" y2="46" stroke="#0F172A" strokeWidth="1.5" />
        <line x1="24" y1="29" x2="14" y2="26" stroke="#0F172A" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function ExtracurricularSvgMockup({
  id,
  className = "w-full aspect-[16/7]",
}: SvgMockupProps) {
  return (
    <div className={`overflow-hidden rounded-2xl ${className}`}>
      {(() => {
        switch (id) {
          case "paskibra":
            return <PaskibraSvg />;
          case "pramuka":
            return <PramukaSvg />;
          case "rohis":
            return <RohisSvg />;
          case "english-club":
          case "english":
            return <EnglishClubSvg />;
          case "pmr":
            return <PmrSvg />;
          case "voli":
            return <VoliSvg />;
          case "basket":
            return <BasketSvg />;
          case "futsal":
            return <FutsalSvg />;
          default:
            return <PaskibraSvg />;
        }
      })()}
    </div>
  );
}
