"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Why.css";

// apni images yahan badlo
const reasons = [
  {
    title: "Made only for you",
    text: "No copy paste templates. Every layout is planned around your business.",
    image: "https://picsum.photos/seed/preface-why1/900/1100",
  },
  {
    title: "Fast on every device",
    text: "Light code and optimised images, so visitors do not have to wait.",
    image: "https://picsum.photos/seed/preface-why2/900/1100",
  },
  {
    title: "Direct communication",
    text: "You talk to the person building your website, so nothing gets lost.",
    image: "https://picsum.photos/seed/preface-why3/900/1100",
  },
  {
    title: "Support after launch",
    text: "We help with updates and fixes even after your website goes live.",
    image: "https://picsum.photos/seed/preface-why4/900/1100",
  },
];

export default function Why() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const pin = root.current!.querySelector<HTMLElement>(".why-pin")!;
      const track = root.current!.querySelector<HTMLElement>(".why-track")!;
      const distance = () => track.scrollWidth - pin.clientWidth;

      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      gsap.fromTo(
        ".why-progress i",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: pin, start: "top top", end: () => `+=${distance()}`, scrub: true },
        }
      );

      gsap.utils.toArray<HTMLElement>(".why-card").forEach((card) => {
        gsap.fromTo(
          card.querySelector("img"),
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: slide,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="why" ref={root}>
      <div className="why-pin">
        <div className="why-track">
          <div className="why-intro">
            <p>Why Preface</p>
            <h2>Reasons to build with us.</h2>
            <span>Keep scrolling →</span>
          </div>

          {reasons.map((r, i) => (
            <article className="why-card" key={r.title}>
              <img src={r.image} alt="" loading="lazy" />
              <b>0{i + 1}</b>
              <div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="why-progress"><i /></div>
      </div>
    </section>
  );
}