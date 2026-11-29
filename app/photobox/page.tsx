import type { Metadata } from "next";
import { Camera } from "lucide-react";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";
import { PhotoboxStudio } from "@/components/photobox/PhotoboxStudio";

export const metadata: Metadata = {
  title: "SKANIC Photobox Studio | Open House 2027",
  description:
    "Photobox studio interaktif SMKN 1 Ciomas: Multi-shot 1–5 foto, 6 tema frame editorial, stiker aksesoris die-cut kustom yang bisa digeser, dan ekspor PNG resolusi tinggi.",
};

export default function PhotoboxPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <PageHeroBanner
        badge="6 Tema Frame · Aksesoris Vektor HD · Multi-Shot 1–5 Foto"
        badgeIcon={<Camera className="h-3.5 w-3.5" />}
        title="SKANIC Photobox Studio"
        description="Ambil 1 hingga 5 foto beruntun ala photobooth, pilih tema frame khas SKANIC, pasang aksesoris lucu yang bisa digeser posisinya, dan unduh hasilnya dalam format HD."
      />
      <PhotoboxStudio />
    </div>
  );
}
