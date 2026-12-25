"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./ServiceDetails.css";

// apni images yahan badlo
const details = [
  {
    name: "Web Design",
    title: "Design that feels like your brand.",
    text: "We plan the layout, colors and typography around your business and audience.",
    points: ["Custom layouts", "Mobile first design", "Brand colors and type"],
    image: "https://picsum.photos/seed/preface-d1/900/1100",
  },
  {
    name: "Development",
    title: "Clean code, quick loading.",
    text: "Your design becomes a responsive website built with React and Next.js.",
    points: ["Business websites", "Landing pages", "Smooth animations"],
    image: "https://picsum.photos/seed/preface-d2/900/1100",
  },
  {
    name: "UI/UX Design",
    title: "Easy for every visitor.",
    text: "We shape simple journeys so people find what they need without confusion.",
    points: ["User flow", "Wireframes", "Clickable prototypes"],
    image: "https://picsum.photos/seed/preface-d3/900/1100",
  },
  {
    name: "SEO",
    title: "Built to be found.",
    text: "A search friendly structure that helps search engines understand your website.",
    points: ["Meta tags", "Sitemap setup", "Speed improvements"],
    image: "https://picsum.photos/seed/preface-d4/900/1100",
  },
  {
    name: "Support",
    title: "We stay after launch.",
    text: "Get help with updates, fixes and small changes when your business needs them.",
    points: ["Content updates", "Bug fixes", "Regular checks"],
    image: "https://picsum.photos/seed/preface-d5/900/1100",
  },
];

export default function ServiceDetails() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    root.current?.querySelectorAll(".sd-item").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="sd" ref={root}>
      <div className="sd-media" aria-hidden="true">
        <div className="sd-frame">
          {details.map((d, i) => (
            <img key={d.name} src={d.image} alt="" loading="lazy" className={i <= active ? "show" : ""} />
          ))}
          <p>
            <b>0{active + 1}</b> / 0{details.length}
          </p>
        </div>
      </div>

      <div className="sd-list">
        {details.map((d, i) => (
          <article key={d.name} data-index={i} className={`sd-item ${i === active ? "on" : ""}`}>
            <img src={d.image} alt={d.name} loading="lazy" />
            <span className="sd-name">{d.name}</span>
            <h2>{d.title}</h2>
            <p>{d.text}</p>
            <ul>
              {d.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Link href="/contact" className="flip">
              <span>
                <b>Discuss This</b>
                <b aria-hidden="true">Let&apos;s Start →</b>
              </span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}