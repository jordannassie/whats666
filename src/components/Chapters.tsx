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
        <p className="kicker">The presentation</p>
        <h2>Read it with an open Bible.</h2>
        <p>
          Scripture on this page is the World English Bible. What machines can
          do, what researchers are concerned about, and how prophecy may speak
          to this moment are labeled so they are not mixed together. Interviews
          and sourced research will be added in the video frames. Nothing is
          quoted here until it has been checked.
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
