import { GraduationCap } from "lucide-react";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";
import { SchoolInfoClient } from "@/components/pages/SchoolInfoClient";
import { SCHOOL_PROFILE } from "@/data/skanicData";

export default function InformasiSekolahPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <PageHeroBanner
        badge={`SMK Pusat Keunggulan`}
        badgeIcon={<GraduationCap className="h-3.5 w-3.5" />}
        title={SCHOOL_PROFILE.name}
        description={SCHOOL_PROFILE.tagline}
      />
      <SchoolInfoClient />
    </div>
  );
}
