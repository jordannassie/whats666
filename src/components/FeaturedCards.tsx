"use client";

import Link from "next/link";
import { featured } from "@/content/site";
import { scrollToId } from "@/lib/scroll";

export function FeaturedCards() {
  return (
    <section className="featured" id="featured" aria-label="Featured chapters">
      {featured.map((card) => (
        <Link
          key={card.id}
          href={`/#${card.id}`}
          className="feature-card"
          onClick={(event) => {
            event.preventDefault();
            scrollToId(card.id);
          }}
        >
          <img src={card.image} alt="" width={1280} height={720} />
          <span className="feature-shade" />
          <span className="feature-copy">
            <span className="feature-number">{card.number}</span>
            <span className="feature-title">{card.title}</span>
          </span>
          <span className="feature-arrow" aria-hidden="true">
            <span>›</span>
          </span>
          <span className="sr-only">{card.alt}</span>
        </Link>
      ))}
    </section>
  );
}
