import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { FloatingFaq } from "@/components/faq/FloatingFaq";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SKANIC2027 | SMKN 1 Ciomas",
  description:
    "Portal resmi informasi SKANIC2027, pengenalan jurusan, tur sekolah virtual, ekstrakurikuler, dan photobox SMKN 1 Ciomas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0F172A] selection:bg-blue-100 selection:text-blue-900">
        <AuthProvider>
          {children}
          <FloatingFaq />
        </AuthProvider>
      </body>
    </html>
  );
}
