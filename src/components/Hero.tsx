"use client";

import { useState } from "react";
import { featured } from "@/content/site";
import { scrollToId } from "@/lib/scroll";
import { DigitalRain } from "@/components/DigitalRain";

export function Hero() {
  const [active, setActive] = useState(0);

  function move(direction: number) {
    const next = (active + direction + featured.length) % featured.length;
    setActive(next);
    scrollToId(featured[next].id);
  }

  return (
    <section className="hero" aria-label="Introduction">
      <img
        className="hero-ai"
        src="/images/hero-ai.webp"
        alt="A humanoid machine in profile, with green circuitry and 666 glowing on its temple."
        width={864}
        height={1152}
      />
      <img
        className="hero-jesus"
        src="/images/hero-jesus.webp"
        alt="Jesus Christ looking upward, a wooden cross behind him in golden light."
        width={864}
        height={1152}
      />
      <DigitalRain />
      <div className="hero-shade" />
      <div className="rays" aria-hidden="true" />
      <div className="hero-frame" aria-hidden="true" />

      <button
        type="button"
        className="hero-arrow hero-arrow-left"
        aria-label="Previous chapter"
        onClick={() => move(-1)}
      >
        <Chevron direction="left" />
      </button>
      <button
        type="button"
        className="hero-arrow hero-arrow-right"
        aria-label="Next chapter"
        onClick={() => move(1)}
      >
        <Chevron direction="right" />
      </button>

      <div className="hero-copy">
        <h1>
          What&apos;s <span className="lime">666?</span>
        </h1>
        <p className="hero-kicker">It Was Foretold.</p>
        <p className="hero-lead">
          <span>Humanity is preparing for the arrival of superintelligence.</span>
          <span>Are you preparing for the return of Jesus Christ?</span>
        </p>
        <a
          className="angle-btn angle-btn-lg"
          href="#presentation"
          onClick={(event) => {
            event.preventDefault();
            scrollToId("presentation");
          }}
        >
          <span className="play" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M9 6.5v11l9-5.5-9-5.5Z" fill="currentColor" />
            </svg>
          </span>
          <span>Discover the Truth</span>
        </a>
      </div>

      <div className="hero-dots" role="tablist" aria-label="Featured chapters">
        {featured.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-label={item.title}
            className={index === active ? "is-active" : undefined}
            onClick={() => {
              setActive(index);
              scrollToId(item.id);
            }}
          />
        ))}
      </div>
    </section>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={direction === "left" ? "M14.5 5 8 12l6.5 7" : "M9.5 5 16 12l-6.5 7"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}
