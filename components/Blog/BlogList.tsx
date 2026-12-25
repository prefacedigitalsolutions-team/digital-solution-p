"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import "./BlogList.css";

// apne articles yahan likho. body ki har line ek paragraph hai
const posts = [
  {
    tag: "Business",
    title: "Why your business needs a website",
    image: "https://picsum.photos/seed/preface-b1/900/650",
    body: [
      "Many customers search online before they call or visit a business.",
      "A website shows what you offer, where you are and how to reach you, at any time of the day.",
      "Unlike a social media page, you decide how it looks and what it says.",
    ],
  },
  {
    tag: "Design",
    title: "What makes a design look professional",
    image: "https://picsum.photos/seed/preface-b2/900/650",
    body: [
      "Good design is mostly about clarity, not decoration.",
      "Use enough space, two or three colors and a readable font size.",
      "Give every section one main message and one clear action.",
    ],
  },
  {
    tag: "Speed",
    title: "Why slow websites lose visitors",
    image: "https://picsum.photos/seed/preface-b3/900/650",
    body: [
      "People often leave a page that takes too long to load.",
      "Large images are a common reason, so compress them and use modern formats.",
      "Load heavy animation only where it is needed.",
    ],
  },
  {
    tag: "SEO",
    title: "SEO basics for small businesses",
    image: "https://picsum.photos/seed/preface-b4/900/650",
    body: [
      "Give every page a clear title and description.",
      "Write useful content using the words your customers actually search.",
      "Keep your business name, address and phone number the same everywhere.",
    ],
  },
];

const tags = ["All", ...posts.map((p) => p.tag)];

export default function BlogList() {
  const list = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("All");
  const [hover, setHover] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  const shown = posts.filter((p) => filter === "All" || p.tag === filter);
  const article = open === null ? null : posts[open];

  // image mouse ke peeche chalti hai
  useEffect(() => {
    const area = list.current;
    const card = preview.current;
    if (!area || !card) return;

    const x = gsap.quickTo(card, "x", { duration: 0.5, ease: "power3" });
    const y = gsap.quickTo(card, "y", { duration: 0.5, ease: "power3" });
    const tilt = gsap.quickTo(card, "rotation", { duration: 0.4, ease: "power3" });

    const move = (e: PointerEvent) => {
      const r = area.getBoundingClientRect();
      x(e.clientX - r.left);
      y(e.clientY - r.top);
      tilt(gsap.utils.clamp(-10, 10, e.movementX * 0.6));
    };
    area.addEventListener("pointermove", move);
    return () => area.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section className="bl" id="articles">
      <div className="bl-top">
        <h2>Latest articles</h2>
        <div className="bl-filters">
          {tags.map((t) => (
            <button key={t} className={t === filter ? "on" : ""} onClick={() => setFilter(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="bl-list" ref={list} onPointerLeave={() => setHover(null)}>
        <div key={filter}>
          {shown.map((post, i) => (
            <button
              key={post.title}
              className="bl-row"
              style={{ animationDelay: `${i * 0.08}s` }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHover(posts.indexOf(post))}
              onClick={() => setOpen(posts.indexOf(post))}
            >
              <img src={post.image} alt="" loading="lazy" />
              <small>{post.tag}</small>
              <span>{post.title}</span>
              <i aria-hidden="true">Read</i>
            </button>
          ))}
        </div>

        <div className="bl-preview" ref={preview} aria-hidden="true">
          <div className={hover !== null ? "show" : ""}>
            {posts.map((p, i) => (
              <img key={p.title} src={p.image} alt="" loading="lazy" className={i === hover ? "on" : ""} />
            ))}
          </div>
        </div>
      </div>

      {article && (
        <div className="bl-overlay" onClick={() => setOpen(null)}>
          <article
            className="bl-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={article.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="bl-close" onClick={() => setOpen(null)} autoFocus>
              Close ✕
            </button>
            <img src={article.image} alt="" />
            <div>
              <small>{article.tag}</small>
              <h3>{article.title}</h3>
              {article.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <Link href="/contact" className="bl-talk">Talk to us</Link>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}