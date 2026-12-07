export function SignsSection() {
  return (
    <section className="signs" id="signs" aria-labelledby="signs-title">
      <p className="kicker">In plain sight</p>
      <h2 id="signs-title">The eye and the sign</h2>
      <p>
        The unfinished pyramid and the eye are printed on the United States
        one-dollar bill. A widely shared set of photographs shows public figures
        covering one eye with a hand.
      </p>
      <p>
        People argue about what that pattern means. This page will not name a
        living person as the deceiver. A photograph is not a verdict. Scripture
        already names the source of deception. The pictures are here so you can
        look.
      </p>
      <div className="signs-grid">
        <figure>
          <img
            src="/images/sign-dollar.webp"
            alt="The eye above the unfinished pyramid on the one-dollar bill."
            width={335}
            height={597}
          />
          <figcaption>The one-dollar bill</figcaption>
        </figure>
        <figure>
          <img
            src="/images/sign-hands.webp"
            alt="A collage of public figures covering one eye with a hand."
            width={908}
            height={815}
          />
          <figcaption>One eye covered</figcaption>
        </figure>
      </div>
    </section>
  );
}
