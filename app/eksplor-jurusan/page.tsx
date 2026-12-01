import { Suspense } from "react";
import { Compass } from "lucide-react";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";
import { ExploreMajorsClient } from "@/components/pages/ExploreMajorsClient";

export default function EksplorJurusanPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <PageHeroBanner
        badge="5 Kompetensi Keahlian"
        badgeIcon={<Compass className="h-3.5 w-3.5" />}
        title="Eksplor Jurusan SMKN 1 Ciomas"
        description="Pelajari fokus keahlian setiap jurusan atau ikuti kuis interaktif untuk menemukan jurusan yang paling cocok dengan minatmu."
      />
      <Suspense fallback={null}>
        <ExploreMajorsClient />
      </Suspense>
    </div>
  );
}
