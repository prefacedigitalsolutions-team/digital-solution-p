import type { Metadata } from "next";
import ServiceBanner from "@/components/Services/ServiceBanner";
import ServiceDetails from "@/components/Services/ServiceDetails";
import ServiceFaq from "@/components/Services/ServiceFaq";

export const metadata: Metadata = {
  title: "Services | Preface Digital Solutions",
  description: "Web design, development, UI/UX, SEO and website support.",
};

export default function ServicesPage() {
  return (
    <main>
      <ServiceBanner />
      <ServiceDetails />
      <ServiceFaq />
    </main>
  );
}