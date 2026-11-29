import { Building2 } from "lucide-react";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";
import { SchoolTourClient } from "@/components/pages/SchoolTourClient";

export default function SchoolTourPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <PageHeroBanner
        badge="Tur Virtual & Teaching Factory"
        badgeIcon={<Building2 className="h-3.5 w-3.5" />}
        title="School Tour & Karya Siswa"
        description="Jelajahi ruang praktik, studio kreatif, dan bengkel berstandar industri di SMKN 1 Ciomas beserta hasil karya nyata siswa dan unit TEFA."
      />
      <SchoolTourClient />
    </div>
  );
}
