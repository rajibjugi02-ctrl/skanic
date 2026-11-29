import { Camera } from "lucide-react";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";
import { PhotoboxStudio } from "@/components/photobox/PhotoboxStudio";

export default function PhotoboxPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <PageHeroBanner
        badge="Multi-Shot 1–5 Foto · Stiker SKANIC"
        badgeIcon={<Camera className="h-3.5 w-3.5" />}
        title="SKANIC Photobox"
        description="Ambil 1 hingga 5 foto beruntun ala photobooth, pilih tema frame dan stiker eksklusif SMKN 1 Ciomas, lalu unduh hasilnya dalam kualitas HD."
      />
      <PhotoboxStudio />
    </div>
  );
}
