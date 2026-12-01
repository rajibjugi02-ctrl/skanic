"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { ChevronDown, LogOut, UserPen, ArrowLeft } from "lucide-react";
import { SkanicLogo } from "@/components/layout/SkanicLogo";

interface SiteHeaderProps {
  backHref?: string;
  backLabel?: string;
  transparent?: boolean;
}

export function SiteHeader({
  backHref,
  backLabel,
  transparent = false,
}: SiteHeaderProps) {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const displayName =
    session?.user?.profile?.fullName || session?.user?.name || "Pengunjung";
  const schoolOrigin =
    session?.user?.profile?.schoolOrigin || "Calon Siswa SKANIC";

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <header
      className={
        transparent
          ? "relative z-30 pt-2"
          : "sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md"
      }
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          {backHref ? (
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{backLabel || "Kembali"}</span>
            </Link>
          ) : (
            <Link href="/" className="focus:outline-none">
              <SkanicLogo variant={transparent ? "light" : "dark"} />
            </Link>
          )}
        </div>

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className={`flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-3 text-left transition-all focus:outline-none ${
              transparent
                ? "border-white/40 bg-white/95 shadow-md shadow-blue-950/10 hover:bg-white"
                : "border-slate-200 bg-white shadow-2xs hover:border-slate-300 hover:bg-slate-50 focus:ring-2 focus:ring-blue-600/20"
            }`}
            aria-expanded={open}
            aria-haspopup="menu"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
              {initials || "SK"}
            </span>
            <span className="hidden max-w-[160px] flex-col sm:flex">
              <span className="truncate text-xs font-semibold text-slate-900">
                {displayName}
              </span>
              <span className="truncate text-[11px] text-slate-500">
                {schoolOrigin}
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>

          {open && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-60 origin-top-right rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10"
            >
              <div className="border-b border-slate-100 px-3 py-2 sm:hidden">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {displayName}
                </p>
                <p className="truncate text-xs text-slate-500">{schoolOrigin}</p>
              </div>
              <Link
                href="/onboarding?mode=edit"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-700"
              >
                <UserPen className="h-4 w-4 text-slate-400" />
                <span>Edit Profil / Ubah Biodata</span>
              </Link>
              <button
                type="button"
                role="menuitem"
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50"
              >
                <LogOut className="h-4 w-4" />
                <span>Keluar</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
