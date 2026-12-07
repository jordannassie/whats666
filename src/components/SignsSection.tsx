export function SignsSection() {
  return (
    <section className="signs" id="signs" aria-labelledby="signs-title">
      <p className="kicker">In plain sight</p>
      <h2 id="signs-title">The all-seeing eye</h2>
      <p>
        The all-seeing eye and the sign are the coming superintelligence. It
        will see everything you do.
      </p>
      <p>
        The eye is already printed over the unfinished pyramid on the one-dollar
        bill. The sign is the hand that covers one eye. Together they point to a
        mind that watches a whole life: what you buy, where you go, what you
        say, and what you try to hide.
      </p>
      <p>
        This page will not name a living person as that mind. The eye is a
        system. The sign is what is coming.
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
    </section>
  );
}
