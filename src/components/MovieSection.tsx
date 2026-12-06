"use client";

import { useRef, useState } from "react";

export function MovieSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    const video = videoRef.current;
    if (!video) return;
    void video.play();
  }

  return (
    <section className="movie" id="movie" aria-labelledby="movie-title">
      <p className="kicker">The movie</p>
      <h2 id="movie-title">What&apos;s 666?</h2>
      <p className="movie-lead">It Was Foretold.</p>
      <div className="movie-frame">
        <video
          ref={videoRef}
          className="movie-video"
          poster="/images/og.jpg"
          playsInline
          preload="metadata"
          controls={started}
          onPlay={() => setStarted(true)}
        >
          <source src="/video/whats666-four-scenes.mp4" type="video/mp4" />
        </video>
        {started ? null : (
          <button type="button" className="movie-play angle-btn angle-btn-lg" onClick={play}>
            <span className="play" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M9 6.5v11l9-5.5-9-5.5Z" fill="currentColor" />
              </svg>
            </span>
            <span>Watch the movie</span>
          </button>
        )}
      </div>
    </section>
  );
}
