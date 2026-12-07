export function SignsSection() {
  return (
    <section className="signs" id="signs" aria-labelledby="signs-title">
      <p className="kicker">In plain sight</p>
      <h2 id="signs-title">The all-seeing eye</h2>
      <p>
        Imagine an intelligence that sees everything, hears everything and knows
        nearly everything about your life.
      </p>
      <p>
        The all-seeing eye has appeared in art, culture and symbolism for
        centuries. It appears above the unfinished pyramid on the American
        one-dollar bill. The one-eye gesture has also become a recurring image
        in popular culture.
      </p>
      <p>
        Today, artificial intelligence is bringing unprecedented surveillance
        capabilities into reality. What you buy. Where you go. What you say.
        Who you know.
      </p>
      <p>
        What happens when these technologies become connected to a single,
        powerful intelligence?
      </p>
      <p>
        Could humanity be building the very system described in Revelation
        nearly 2,000 years ago?
      </p>
      <p className="signs-close">
        A world where nothing is hidden. A system from which no one can escape.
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
          <figcaption>The sign</figcaption>
        </figure>
      </div>
      <figure className="signs-lineup">
        <img
          src="/images/sign-species.webp"
          alt="Four figures labeled Mantis, Grey, Reptilian, and Nordic."
          width={1024}
          height={682}
        />
      </figure>
    </section>
  );
}
