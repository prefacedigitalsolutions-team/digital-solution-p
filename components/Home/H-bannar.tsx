"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import "./H-bannar.css";

// Put your video file in public/videos/hero.mp4 and reference it as "/videos/hero.mp4"
const VIDEO = "/videos/home-vedio.mp4";

export default function HBannar() {
  const router = useRouter();
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    router.prefetch("/about");
  }, [router]);

  const toggleVideo = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  };

  const goAbout = () => {
    setLeaving(true);
    setTimeout(() => router.push("/about"), 700);
  };

  return (
    <section className="film">
      <div className="film-frame">
        <video
          ref={video}
          className="film-video"
          src={VIDEO}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
        />
      </div>

      <div className="shutters" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.09}s` }} />
        ))}
      </div>

      <p className="thought"></p>

      <button className="explore" onClick={goAbout}>
        <span>Explore More</span>
        <i>↓</i>
      </button>

      <button
        className="control"
        onClick={toggleVideo}
        aria-label={paused ? "Play video" : "Pause video"}
      >
        <i className={paused ? "icon-play" : "icon-pause"} />
      </button>

      <div className={`wipe ${leaving ? "wipe--on" : ""}`} />
    </section>
  );
}