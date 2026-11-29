import { Camera } from "lucide-react";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";
import { PhotoboxStudio } from "@/components/twibbon/PhotoboxStudio";

export default function TwibbonPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <PageHeroBanner
        badge="Photobox Studio 4K (2160x2700)"
        badgeIcon={<Camera className="h-3.5 w-3.5" />}
        title="Twibbon SKANIC Open House 2027"
        description="Gunakan kamera photobox dengan timer hitung mundur atau unggah foto dari galeri, posisikan langsung di stage, lalu unduh dalam kualitas 4K yang tajam."
      />
      <PhotoboxStudio />
    </div>
  );
}
