import { DecideButton } from "@/components/prayer";
import { gospelPoints } from "@/content/site";

const gospelScripture = {
  reference: "John 3:16, WEB",
  text: "For God so loved the world, that he gave his one and only Son, that whoever believes in him should not perish, but have eternal life.",
  sourceUrl: "https://worldenglish.bible/b/JHN/3.htm#V16",
};

const decisionScripture = {
  reference: "Romans 10:9, WEB",
  text: "that if you will confess with your mouth that Jesus is Lord, and believe in your heart that God raised him from the dead, you will be saved.",
  sourceUrl: "https://worldenglish.bible/b/ROM/10.htm#V9",
};

export function GospelBand() {
  return (
    <section className="home-section home-gospel" aria-label="The Gospel and your decision">
      <div className="home-section-inner">
        <div className="home-gospel-panel" id="gospel">
          <p className="home-label">The hope</p>
          <h2 id="gospel-band-title">The Gospel</h2>
          <p className="home-gospel-lead">
            God loves you. Jesus died for your sins. He rose again. And He is
            coming back.
          </p>

          <ol className="home-gospel-points">
            {gospelPoints.slice(0, 4).map((point) => (
              <li key={point.title}>
                <strong>{point.title}</strong>
                <span>{point.text}</span>
              </li>
            ))}
          </ol>

          <blockquote className="home-scripture">
            <p>{gospelScripture.text}</p>
            <cite>
              <a
                href={gospelScripture.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {gospelScripture.reference}
              </a>
            </cite>
          </blockquote>
        </div>

        <div className="home-gospel-panel home-decision" id="decision">
          <p className="home-label">Your response</p>
          <h2>Your Decision</h2>
          <p className="home-gospel-lead">
            No website can save you. If you are ready to turn from sin and trust
            Jesus Christ, pray — in your own words, or with the prayer we will
            show you — then tell someone and take a next step with people who
            open the Bible with you.
          </p>

          <blockquote className="home-scripture">
            <p>{decisionScripture.text}</p>
            <cite>
              <a
                href={decisionScripture.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {decisionScripture.reference}
              </a>
            </cite>
          </blockquote>

          <DecideButton className="home-cta">
            I want to follow Jesus
          </DecideButton>
        </div>
      </div>
    </section>
  );
}
