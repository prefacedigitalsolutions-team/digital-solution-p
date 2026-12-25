"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./CaseStudy.css";

// image me website ka lamba full page screenshot daalna
const works = [
  { name: "Project 01", type: "Business Website", url: "#", image: "https://picsum.photos/seed/preface-long1/1200/2400" },
  { name: "Project 02", type: "Online Store", url: "#", image: "https://picsum.photos/seed/preface-long2/1200/2400" },
  { name: "Project 03", type: "Landing Page", url: "#", image: "https://picsum.photos/seed/preface-long3/1200/2400" },
  { name: "Project 04", type: "Portfolio Website", url: "#", image: "https://picsum.photos/seed/preface-long4/1200/2400" },
  { name: "Project 05", type: "Web App", url: "#", image: "https://picsum.photos/seed/preface-long5/1200/2400" },
];

export default function CaseStudy() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".lk-panel",
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1,
          stagger: 0.12,
          ease: "power4.inOut",
          scrollTrigger: { trigger: ".lk-row", start: "top 75%", once: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="lk" ref={root}>
      <div className="lk-top">
        <h2>
          The <em>Lookbook</em>
        </h2>
        <p>Open a panel to scroll through the website.</p>
      </div>

      <div className="lk-row">
        {works.map((work, i) => (
          <article
            key={work.name}
            className={`lk-panel ${i === active ? "on" : ""}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
          >
            <img src={work.image} alt={`${work.name} website`} loading="lazy" />

            <button
              className="lk-open"
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-label={`Open ${work.name}`}
              aria-expanded={i === active}
            />

            <span className="lk-num">0{i + 1}</span>
            <span className="lk-side">{work.name}</span>

            <div className="lk-info">
              <div>
                <p>{work.type}</p>
                <h3>{work.name}</h3>
              </div>
              <a href={work.url} className="bracket" tabIndex={i === active ? 0 : -1}>
                <span>Live Site</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}