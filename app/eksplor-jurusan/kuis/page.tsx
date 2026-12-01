import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";
import { MajorQuizClient } from "@/components/pages/MajorQuizClient";

export const metadata: Metadata = {
  title: "Kuis Minat Jurusan | SKANIC2027",
  description:
    "Ikuti kuis studi kasus vokasi SKANIC2027 untuk menemukan jurusan terbaikmu di SMKN 1 Ciomas.",
};

export default function MajorQuizPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <PageHeroBanner
        badge="Kuis Interaktif · SKANIC2027"
        badgeIcon={<Sparkles className="h-3.5 w-3.5" />}
        title="Kuis Minat Jurusan"
        description="Temukan rekomendasi jurusan PPLG, Animasi, BCF, TO, atau TPFL yang paling sesuai dengan minat dan gaya belajarmu."
      />
      <MajorQuizClient />
    </div>
  );
}
