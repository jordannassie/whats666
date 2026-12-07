export function SignsSection() {
  return (
    <section className="signs" id="signs" aria-labelledby="signs-title">
      <h2 id="signs-title">The all-seeing eye</h2>
      <p>
        Imagine a superintelligence that can see everything, hear everything
        and monitor humanity on a global scale.
      </p>
      <p>
        For centuries, mysterious symbols and accounts of nonhuman intelligence
        have captured humanity&apos;s imagination.
      </p>
      <p>Today, artificial superintelligence is becoming a technological possibility.</p>
      <p>
        Could these ideas point toward a future of worldwide surveillance,
        deception and control?
      </p>
      <p className="signs-close">
        An intelligence beyond humanity. A world under its control.
      </p>
      <div className="signs-grid">
        <figure>
          <img
            src="/images/sign-dollar.webp"
            alt="The all-seeing eye above the unfinished pyramid on the one-dollar bill."
            width={335}
            height={597}
          />
          <figcaption>The all-seeing eye</figcaption>
        </figure>
        <figure>
          <img
            src="/images/sign-hands.webp"
            alt="A collage of public figures covering one eye with a hand."
            width={908}
            height={815}
          />
          <figcaption>The one-eye symbol</figcaption>
        </figure>
        <figure>
          <img
            src="/images/sign-species.webp"
            alt="Four figures labeled Mantis, Grey, Reptilian, and Nordic."
            width={1024}
            height={682}
          />
          <figcaption>Alleged nonhuman intelligence</figcaption>
        </figure>
      </div>
    </section>
  );
}
