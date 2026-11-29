"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";

interface PageHeroBannerProps {
  badge: string;
  badgeIcon?: ReactNode;
  title: string;
  description: string;
}

export function PageHeroBanner({
  badge,
  badgeIcon,
  title,
  description,
}: PageHeroBannerProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#1E40AF] via-[#2563EB] to-[#3B82F6] pb-10">
      <SiteHeader transparent />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-6xl px-4 pt-4 sm:px-6 sm:pt-6"
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-all hover:bg-white/25"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Beranda</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-50 backdrop-blur-sm">
            {badgeIcon}
            <span>{badge}</span>
          </span>
        </div>

        <h1 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-50/95 sm:text-base">
          {description}
        </p>
      </motion.div>
    </div>
  );
}
