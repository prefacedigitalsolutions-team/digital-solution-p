"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Navbar.css";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`bar ${open ? "bar--open" : ""}`}>
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><b>P</b></span>
          <span className="brand-name">
            PREFACE
            <small>DIGITAL SOLUTIONS</small>
          </span>
        </Link>

        <div className="bar-right">
          <Link href="/contact" className="wave" onClick={() => setOpen(false)} aria-label="Start a Project">
            {"Start a Project".split("").map((ch, i) => (
              <span key={i} aria-hidden="true" style={{ transitionDelay: `${i * 0.018}s` }}>
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </Link>

          <button className="toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
            <span className="toggle-label">
              <span>Menu</span>
              <span>Close</span>
            </span>
            <span className="toggle-icon"><i /><i /></span>
          </button>
        </div>
      </header>

      <nav className={`overlay ${open ? "overlay--open" : ""}`}>
        <div className="curtain curtain--red" />
        <div className="curtain curtain--cyan" />
        <div className="curtain curtain--black" />

        <ul className="overlay-list">
          {links.map((link, i) => (
            <li key={link.href} style={{ "--i": i } as React.CSSProperties}>
              <Link
                href={link.href}
                className={pathname === link.href ? "row row--active" : "row"}
                onClick={() => setOpen(false)}
              >
                <span className="row-text">
                  <small>0{i + 1}</small>
                  {link.name}
                </span>
                <span className="band" aria-hidden="true">
                  <span className="band-track">
                    {Array.from({ length: 12 }).map((_, n) => (
                      <span key={n}>{link.name} <em>✦</em></span>
                    ))}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="overlay-foot">
          <span>Web Design &amp; Development Agency</span>
          <span>Delhi, India</span>
        </div>
      </nav>
    </>
  );
}