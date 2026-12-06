import { chapters, gospelPoints, kindLabel } from "@/content/site";
import { DecideButton } from "@/components/prayer";
import { Reveal } from "@/components/Reveal";

export function Chapters() {
  return (
    <section className="presentation" id="presentation">
      <Reveal className="presentation-intro">
        <p className="kicker">The presentation</p>
        <h2>Read it with an open Bible.</h2>
        <p>
          Scripture on this page is the World English Bible. What machines can
          do, what researchers are concerned about, and how prophecy may speak
          to this moment are labeled so they are not mixed together. Interviews
          and sourced research will be added in the video frames. Nothing is
          quoted here until it has been checked.
        </p>
      </Reveal>
      {chapters.map((chapter, index) => (
        <article
          key={chapter.id}
          id={chapter.id}
          className={index % 2 === 1 ? "chapter flip" : "chapter"}
        >
          {chapter.image ? (
            <div className="chapter-media">
              <img
                src={chapter.image}
                alt={chapter.imageAlt ?? ""}
                width={1280}
                height={720}
                loading="lazy"
              />
            </div>
          ) : (
            <div className="chapter-mark" aria-hidden="true">
              <span>{chapter.number}</span>
            </div>
          )}
          <Reveal>
            <p className="kicker">Chapter {chapter.number}</p>
            <h2>{chapter.title}</h2>
            <p className={`kind kind-${chapter.kind}`}>{kindLabel[chapter.kind]}</p>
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
          </Reveal>
        </article>
      ))}
    </section>
  );
}
