import Image from "next/image";

interface SkanicLogoProps {
  className?: string;
  variant?: "dark" | "light";
}

export function SkanicLogo({
  className = "",
  variant = "dark",
}: SkanicLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/assets/logo-skanic.png"
        alt="Logo SMKN 1 Ciomas"
        width={40}
        height={50}
        priority
        className="h-9 w-auto shrink-0 object-contain drop-shadow-xs sm:h-10"
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-sm font-extrabold tracking-tight sm:text-base ${
            isLight ? "text-white" : "text-slate-900"
          }`}
        >
          SKANIC2027
        </span>
        <span
          className={`mt-0.5 text-[11px] font-medium tracking-wide ${
            isLight ? "text-sky-100" : "text-slate-500"
          }`}
        >
          SMKN 1 Ciomas
        </span>
      </div>
    </div>
  );
}
