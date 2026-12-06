"use client";

import { useEffect, useRef, useState } from "react";
import { chapters, gospelPoints, kindLabel } from "@/content/site";
import { DecideButton } from "@/components/prayer";
import { prefersReducedMotion } from "@/lib/scroll";

const firstChapter = chapters[0]?.id ?? null;

function isChapter(id: string) {
  return chapters.some((chapter) => chapter.id === id);
}

export function Chapters() {
  const [openId, setOpenId] = useState<string | null>(firstChapter);
  const previousOpen = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    function openFromHash() {
      const id = window.location.hash.replace(/^#/, "");
      if (isChapter(id)) setOpenId(id);
    }

    function onOpen(event: Event) {
      const id = (event as CustomEvent<string>).detail;
      if (typeof id === "string" && isChapter(id)) setOpenId(id);
    }

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    window.addEventListener("whats666:open", onOpen);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      window.removeEventListener("whats666:open", onOpen);
    };
  }, []);

  useEffect(() => {
    if (previousOpen.current === undefined || previousOpen.current === openId) {
      previousOpen.current = openId;
      return;
    }
    previousOpen.current = openId;
    if (!openId) return;
    const target = document.getElementById(openId);
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  }, [openId]);

  return (
    <section className="presentation" id="presentation">
      <div className="presentation-intro">
        <p className="kicker">The Prophecy</p>
        <h2>
          What is <span className="lime">666?</span>
        </h2>
        <p>
          Nearly 2,000 years ago, the Bible revealed a prophecy about a beast
          that would rise to power, receive authority over the nations, and
          establish a system in which no one could buy or sell without its mark.
        </p>
        <p>Its number is 666.</p>
        <p>
          Today, humanity is racing to create artificial superintelligence — an
          intelligence that could surpass our own.
        </p>
        <p>
          Could this technology become part of the beast system described in
          Revelation?
        </p>
        <p>What does this mean for humanity, and what does it mean for you?</p>
        <p>
          Explore the prophecy, the rise of artificial intelligence, and the
          promise of Jesus Christ&apos;s return.
        </p>
      </div>
      <div className="faq">
        {chapters.map((chapter) => {
          const open = openId === chapter.id;
          const panelId = `${chapter.id}-panel`;
          return (
            <article
              key={chapter.id}
              id={chapter.id}
              className={open ? "faq-item is-open" : "faq-item"}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenId(open ? null : chapter.id)}
                >
                  <span className="faq-num">{chapter.number}</span>
                  <span className="faq-title">{chapter.title}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {open ? "–" : "+"}
                  </span>
                </button>
              </h3>
              <div id={panelId} className="faq-panel" hidden={!open}>
                <p className={`kind kind-${chapter.kind}`}>{kindLabel[chapter.kind]}</p>
                {chapter.image ? (
                  <div className="chapter-media">
                    <img
                      src={chapter.image}
                      alt={chapter.imageAlt ?? ""}
                      width={1280}
                      height={720}
                    />
                  </div>
                ) : null}
                {chapter.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {chapter.id === "gospel" ? (
                  <ol className="gospel-points">
                    {gospelPoints.map((point) => (
                      <li key={point.title}>
                        <strong>{point.title}</strong>
                        <span>{point.text}</span>
                      </li>
                    ))}
                  </ol>
                ) : null}
                {chapter.scripture ? (
                  <blockquote className="scripture">
                    <p>{chapter.scripture.text}</p>
                    <cite>{chapter.scripture.reference}</cite>
                  </blockquote>
                ) : null}
                {chapter.video ? (
                  <div className="video-slot">
                    <span className="video-play" aria-hidden="true">
                      ▶
                    </span>
                    <p>
                      <strong>Video coming.</strong> Interviews and verified research
                      will be placed here.
                    </p>
                  </div>
                ) : null}
                {chapter.id === "decision" ? (
                  <DecideButton className="angle-btn angle-btn-lg">
                    I want to follow Jesus
                  </DecideButton>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
