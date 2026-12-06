import { DecideButton } from "@/components/prayer";

export function GospelBand() {
  return (
    <section className="gospel-band" aria-labelledby="gospel-band-title">
      <div className="gospel-copy">
        <div className="gospel-head">
          <span className="gospel-rule" />
          <h2 id="gospel-band-title">The Gospel</h2>
          <span className="gospel-rule" />
        </div>
        <p>
          God loves you. Jesus died for your sins. He rose again. And He is
          coming back.
        </p>
        <DecideButton className="angle-btn angle-btn-lg">
          <span className="cross-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path
                d="M12 3v18M8 8h8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="square"
              />
            </svg>
          </span>
          I want to follow Jesus
        </DecideButton>
      </div>
      <img
        className="gospel-earth"
        src="/images/gospel-earth.webp"
        alt=""
        width={1280}
        height={720}
      />
    </section>
  );
}
