import type { Metadata } from "next";
import WorkBanner from "@/components/Portfolio/WorkBanner";
import CaseStudy from "@/components/Portfolio/CaseStudy";

export const metadata: Metadata = {
  title: "Portfolio | Preface Digital Solutions",
  description: "Websites designed and developed by Preface Digital Solutions.",
};

export default function PortfolioPage() {
  return (
    <main>
      <WorkBanner />
      <CaseStudy />
    </main>
  );
}