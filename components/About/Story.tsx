"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Story.css";

// apni images yahan badlo, jaise "/images/hero.jpg" (public/images folder me rakhna)
const IMAGES = {
  hero: "https://picsum.photos/seed/preface-hero/1200/900",
  card1: "https://picsum.photos/seed/preface-one/600/300",
  card2: "https://picsum.photos/seed/preface-two/600/300",
  card3: "https://picsum.photos/seed/preface-three/600/300",
};

const stages = [
  { skin: "sketch", title: "Discover", text: "We understand your business, audience and goals." },
  { skin: "wire", title: "Wireframe", text: "We map every section so the website has a clear flow." },
  { skin: "design", title: "Design", text: "Your brand gets its own type, layout and imagery." },
  { skin: "develop", title: "Develop", text: "We write clean, fast and responsive code." },
  { skin: "live", title: "Launch", text: "We test, publish and support your website." },
];

function Mock({ skin }: { skin: string }) {
  const hasImages = skin !== "sketch" && skin !== "wire";
  const cards = [
    ["Quality", IMAGES.card1],
    ["Speed", IMAGES.card2],
    ["Support", IMAGES.card3],
  ];

  return (
    <div className={`mock mock--${skin}`}>
      {skin === "live" && <img className="m-bg" src={IMAGES.hero} alt="" />}

      <div className="m-nav">
        <b>YourBrand</b>
        <span>Home</span>
        <span>Shop</span>
        <span>Contact</span>
      </div>

      <div className="m-hero">
        <div>
          <h4><span>Grow your</span><br /><span>business online</span></h4>
          <p><span>A website made for your customers.</span></p>
          <em>Get Started</em>
        </div>
        {hasImages && skin !== "live" ? (
          <img className="m-image" src={IMAGES.hero} alt="" />
        ) : (
          <div className="m-image" />
        )}
      </div>

      <div className="m-cards">
        {cards.map(([name, src]) => (
          <div key={name}>
            {hasImages ? <img src={src} alt="" /> : <i />}
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".build-pin",
          start: "top top",
          end: "+=4000",
          pin: true,
          scrub: 0.6,
        },
        onUpdate() {
          const t = this.time();
          setActive(Math.max(0, Math.min(4, Math.floor((t - 0.9) / 1.4) + 1)));
        },
      });

      stages.slice(1).forEach((stage, i) => {
        const at = 0.4 + i * 1.4;
        tl.fromTo(
          `.mock--${stage.skin}`,
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "none" },
          at
        )
          .fromTo(".scan", { left: "0%" }, { left: "100%", duration: 1, ease: "none", immediateRender: false }, at)
          .set(".scan", { autoAlpha: 1 }, at)
          .set(".scan", { autoAlpha: 0 }, at + 1);
      });

      tl.to({}, { duration: 0.6 });
      tl.fromTo(".build-progress i", { scaleX: 0 }, { scaleX: 1, duration: tl.duration(), ease: "none" }, 0);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="build" ref={root}>
      <div className="build-pin">
        <div className="build-side">
          <p className="build-label">From Idea to Live</p>
          <h2>Watch your website take shape.</h2>

          <ol>
            {stages.map((s, i) => (
              <li key={s.title} className={i === active ? "on" : ""}>
                <b>0{i + 1}</b>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="build-progress"><i /></div>
        </div>

        <div className="frame" aria-hidden="true">
          {stages.map((s) => (
            <Mock key={s.skin} skin={s.skin} />
          ))}
          <span className="scan" />
        </div>
      </div>
    </section>
  );
}