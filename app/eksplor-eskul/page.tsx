import type { Metadata } from "next";
import { Users } from "lucide-react";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";
import { ExploreEskulClient } from "@/components/school/ExploreEskulClient";

export const metadata: Metadata = {
  title: "Eksplor Ekstrakurikuler | SKANIC Open House 2027",
  description:
    "Eksplorasi 8 ekstrakurikuler aktif di SMKN 1 Ciomas di bawah binaan OSIS & MPK: Paskibra, Pramuka, Rohis, English Club, PMR, Voli, Basket, dan Futsal.",
};

export default function EksplorEskulPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <PageHeroBanner
        badge="OSIS & MPK · 8 Eskul Aktif"
        badgeIcon={<Users className="h-3.5 w-3.5" />}
        title="Eksplor Ekstrakurikuler SKANIC"
        description="Temukan wadah pengembangan bakat, kepemimpinan, olahraga, dan prestasi siswa di SMKN 1 Ciomas."
      />
      <ExploreEskulClient />
    </div>
  );
}
