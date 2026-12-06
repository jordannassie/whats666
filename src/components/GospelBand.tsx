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
          <span aria-hidden="true">✝ </span>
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
