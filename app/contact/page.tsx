import type { Metadata } from "next";
import Contact from "@/components/Contact/Contact";

export const metadata: Metadata = {
  title: "Contact | Preface Digital Solutions",
  description: "Tell us about your website project.",
};

export default function ContactPage() {
  return <Contact />;
}