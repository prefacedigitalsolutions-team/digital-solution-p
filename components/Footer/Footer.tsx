"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Footer.css";

// apni asli details yahan daalo
const EMAIL = "hello@yourdomain.com";
const PHONE = "+91 00000 00000";
const YEAR = 2026;

const pages = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Portfolio", "/portfolio"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
];
const services = ["Web Design", "Web Development", "UI/UX Design", "SEO", "Website Support"];
const socials = [
  ["Instagram", "#"],
  ["LinkedIn", "#"],
  ["WhatsApp", "#"],
];

export default function Footer() {
  const pathname = usePathname();
  const root = useRef<HTMLElement>(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && el.classList.add("is-in"),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  // home par sirf video rahegi
  if (pathname === "/") return null;

  const spotlight = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <footer className="foot" ref={root}>
      <div className="foot-cta">
        <h2>Have a project in mind?</h2>
        <Link href="/contact" className="blinds">
          {Array.from({ length: 5 }).map((_, i) => (
            <i key={i} style={{ transitionDelay: `${i * 0.05}s` }} />
          ))}
          <span>Start a Project</span>
        </Link>
      </div>

      <div className="foot-grid">
        <div>
          <h3>Preface Digital Solutions</h3>
          <p>Web design and development agency building fast, modern websites.</p>
          <p className="foot-time">
            <span /> Delhi, India {time && `| ${time}`}
          </p>
        </div>

        <div>
          <h4>Pages</h4>
          <ul>
            {pages.map(([name, href]) => (
              <li key={href}>
                <Link href={href} className="foot-link">{name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Services</h4>
          <ul>
            {services.map((s) => (
              <li key={s}>
                <Link href="/services" className="foot-link">{s}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li>
              <a href={`mailto:${EMAIL}`} className="foot-link">{EMAIL}</a>
            </li>
            <li>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="foot-link">{PHONE}</a>
            </li>
            {socials.map(([name, href]) => (
              <li key={name}>
                <a href={href} className="foot-link">{name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="foot-word" onMouseMove={spotlight} aria-hidden="true">
        {["base", "glow"].map((layer) => (
          <svg key={layer} className={`word-${layer}`} viewBox="0 0 1000 190">
            <text x="0" y="165" textLength="1000" lengthAdjust="spacingAndGlyphs">
              PREFACE
            </text>
          </svg>
        ))}
      </div>

      <div className="foot-bottom">
        <p>© {YEAR} Preface Digital Solutions. All rights reserved.</p>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}