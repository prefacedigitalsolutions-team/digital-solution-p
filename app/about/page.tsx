import type { Metadata } from "next";
import About from "@/components/About/About";

export const metadata: Metadata = {
  title: "About Us | Preface Digital Solutions",
  description: "Web design and development agency based in Delhi.",
};

export default function AboutPage() {
  return <About />;
}