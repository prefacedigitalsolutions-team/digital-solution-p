import type { Metadata } from "next";
import BlogBanner from "@/components/Blog/BlogBanner";
import BlogList from "@/components/Blog/BlogList";

export const metadata: Metadata = {
  title: "Blog | Preface Digital Solutions",
  description: "Simple guides on websites, design and SEO.",
};

export default function BlogPage() {
  return (
    <main>
      <BlogBanner />
      <BlogList />
    </main>
  );
}