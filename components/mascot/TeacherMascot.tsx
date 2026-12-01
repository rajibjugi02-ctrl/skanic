"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TeacherMascotProps {
  variant?: "female" | "male" | "duo";
  enableParallax?: boolean;
  className?: string;
  imageClassName?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

function FallbackTeacherSvg({
  role,
  className,
}: {
  role: "female" | "male";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={
        role === "female"
          ? "Maskot Guru Perempuan SMKN 1 Ciomas"
          : "Maskot Guru Laki-laki SMKN 1 Ciomas"
      }
    >
      <path
        d="M44 192C44 152 60 136 90 136C120 136 136 152 136 192H44Z"
        fill="#A68966"
      />
      <path
        d="M74 138L88 168L90 168L106 138"
        stroke="#1D4ED8"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="81"
        y="167"
        width="18"
        height="22"
        rx="3"
        fill="#FFFFFF"
        stroke="#1D4ED8"
        strokeWidth="1.5"
      />
      <ellipse cx="90" cy="92" rx="26" ry="29" fill="#F6D5B8" />
      {role === "female" ? (
        <path
          d="M54 88C54 60 70 46 90 46C110 46 126 60 126 88"
          stroke="#8E7353"
          strokeWidth="14"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M63 85C62 60 74 44 91 44C108 44 118 59 117 85"
          fill="#1E293B"
        />
      )}
      <circle cx="78" cy="89" r="2.2" fill="#1E293B" />
      <circle cx="102" cy="89" r="2.2" fill="#1E293B" />
      <path
        d="M83 103C85.5 106.5 94.5 106.5 97 103"
        stroke="#8B5A3C"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MascotCharacter({
  role,
  sizeClass,
  imageClassName = "",
}: {
  role: "female" | "male";
  sizeClass: string;
  imageClassName?: string;
}) {
  const [imgError, setImgError] = useState(false);
  const src =
    role === "female"
      ? "/assets/mascot/teacher-female.png?v=3"
      : "/assets/mascot/teacher-male.png?v=3";
  const alt =
    role === "female"
      ? "Guru Perempuan SMKN 1 Ciomas"
      : "Guru Laki-laki SMKN 1 Ciomas";

  // Slightly different timings so female & male mascots breathe independently
  const duration = role === "female" ? 3.6 : 4.0;
  const delay = role === "female" ? 0 : 0.6;

  return (
    <div className="relative flex flex-col items-center select-none">
      <motion.div
        animate={{
          y: [0, -7, 0],
          rotate: [-1.2, 1.4, -1.2],
          scale: [1, 1.02, 1],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
        whileHover={{
          scale: 1.05,
          y: -10,
          rotate: 1.5,
          transition: { type: "spring", stiffness: 240, damping: 18 },
        }}
        whileTap={{ scale: 0.98 }}
        style={{ transformOrigin: "bottom center" }}
        className="relative z-10 will-change-transform"
      >
        {!imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            onError={() => setImgError(true)}
            style={{
              filter: "drop-shadow(0 12px 18px rgba(15, 23, 42, 0.16))",
            }}
            className={`${sizeClass} object-contain ${imageClassName}`}
          />
        ) : (
          <FallbackTeacherSvg role={role} className={sizeClass} />
        )}
      </motion.div>

      {/* Dynamic Ground Shadow synced with mascot float */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 0.85, 1],
          opacity: [0.22, 0.12, 0.22],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
        className="-mt-2.5 h-3.5 w-24 rounded-full bg-slate-900 blur-[6px] will-change-transform sm:w-28"
      />
    </div>
  );
}

export function TeacherMascot({
  variant = "duo",
  enableParallax = false,
  className = "",
  imageClassName = "",
  size = "md",
}: TeacherMascotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 18 });

  const translateX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const translateY = useTransform(springY, [-0.5, 0.5], [-6, 6]);

  const sizeClass =
    size === "sm"
      ? "h-28 w-auto sm:h-32"
      : size === "lg"
      ? "h-44 w-auto sm:h-56"
      : size === "xl"
      ? "h-52 w-auto sm:h-64 md:h-[268px]"
      : "h-36 w-auto sm:h-44";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableParallax || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enableParallax ? { x: translateX, y: translateY } : undefined}
      className={`inline-flex items-end justify-center gap-3 sm:gap-5 ${className}`}
    >
      {(variant === "female" || variant === "duo") && (
        <MascotCharacter
          role="female"
          sizeClass={sizeClass}
          imageClassName={imageClassName}
        />
      )}
      {(variant === "male" || variant === "duo") && (
        <MascotCharacter
          role="male"
          sizeClass={sizeClass}
          imageClassName={imageClassName}
        />
      )}
    </motion.div>
  );
}
