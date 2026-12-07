export function HeavensSection() {
  return (
    <section className="heavens" id="heavens" aria-labelledby="heavens-title">
      <h2 id="heavens-title">Signs in the heavens</h2>
      <p>
        For thousands of years, the Bible has described extraordinary encounters
        involving heavenly beings, chariots of fire and mysterious objects
        moving through the sky.
      </p>
      <p>
        Ezekiel witnessed wheels within wheels that moved in multiple
        directions. Elijah was taken into heaven in a whirlwind accompanied by
        a chariot of fire.
      </p>
      <p>Today, military pilots report encounters with unidentified aerial phenomena.</p>
      <p>
        Could some of these unexplained encounters have a spiritual dimension
        rather than an extraterrestrial origin?
      </p>
      <p className="heavens-close">
        What humanity calls unexplained, Scripture invites us to examine
        through the reality of the spiritual world.
      </p>
      <blockquote className="scripture">
        <p>
          And there will be great earthquakes, famines, and plagues in various
          places. There will be terrors and great signs from heaven.
        </p>
        <cite>Luke 21:11</cite>
      </blockquote>
      <ul className="heavens-refs">
        <li>
          <span>Ezekiel 1:4–28</span>
          Wheels within wheels.
        </li>
        <li>
          <span>2 Kings 2:11</span>
          The chariot of fire.
        </li>
        <li>
          <span>2 Kings 6:17</span>
          Heavenly chariots.
        </li>
        <li>
          <span>Revelation 16:14</span>
          Spiritual beings performing signs.
        </li>
      </ul>
      <figure className="heavens-shot">
        <img
          src="/images/sign-tictac.webp"
          alt="A military infrared display with a bright oval object inside the targeting brackets."
          width={800}
          height={800}
        />
        <figcaption>Unidentified aerial phenomena</figcaption>
      </figure>
    </section>
  );
}
