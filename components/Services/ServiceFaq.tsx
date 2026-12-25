"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ServiceFaq.css";

// jawab apne kaam ke hisaab se badal lena
const faqs = [
  ["How long does a website take?", "It depends on the number of pages and features. We share a clear timeline after understanding your project."],
  ["How much will it cost?", "Every project is different. Tell us what you need and we will send a quote before any work starts."],
  ["Will my website work on mobile?", "Yes. We design and test every page for phones, tablets and desktops."],
  ["Can you redesign my old website?", "Yes. We study your current website and rebuild it with a fresh design and better structure."],
  ["What do you need from me to start?", "Your business details, logo, content, images and a few websites you like."],
  ["Do you help after launch?", "Yes. We can help with updates, fixes and small changes after your website goes live."],
];

const LABEL = "Ask Your Question";
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*";

export default function ServiceFaq() {
  const root = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const [open, setOpen] = useState(0);
  const [label, setLabel] = useState(LABEL);

  const scramble = () => {
    clearInterval(timer.current);
    let step = 0;
    timer.current = setInterval(() => {
      step += 0.5;
      setLabel(
        LABEL.split("")
          .map((c, i) => (c === " " || i < step ? c : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join("")
      );
      if (step >= LABEL.length) clearInterval(timer.current);
    }, 25);
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".faq-item", {
        opacity: 0,
        x: 60,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".faq-list", start: "top 80%", once: true },
      });
    }, root);

    return () => {
      ctx.revert();
      clearInterval(timer.current);
    };
  }, []);

  return (
    <section className="faq" ref={root}>
      <div className="faq-side">
        <p className="faq-kicker">FAQ</p>
        <h2>Questions before we start?</h2>
        <p className="faq-note">Here are the things clients usually want to know.</p>

        <Link href="/contact" className="scramble" onMouseEnter={scramble} onFocus={scramble} aria-label={LABEL}>
          <span aria-hidden="true">{label}</span>
        </Link>
      </div>

      <div className="faq-list">
        {faqs.map(([q, a], i) => (
          <div key={q} className={`faq-item ${open === i ? "open" : ""}`}>
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
              <small>0{i + 1}</small>
              <span>{q}</span>
              <i aria-hidden="true" />
            </button>
            <div className="faq-answer">
              <div>
                <p>{a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}