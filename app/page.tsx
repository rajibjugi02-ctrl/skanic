import { SiteHeader } from "@/components/layout/SiteHeader";
import { BentoDashboard } from "@/components/bento/BentoDashboard";

export default function HomePage() {
  return (
    <div className="bg-skanic-gradient relative flex min-h-screen flex-col overflow-x-hidden">
      <SiteHeader transparent />
      <BentoDashboard />
    </div>
  );
}
