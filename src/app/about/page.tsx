import type { Metadata } from "next";
import { PlainPage } from "@/components/PlainPage";

export const metadata: Metadata = {
  title: "About",
  description:
    "Whats666.com explains the gospel to a generation growing up with artificial intelligence.",
};

export default function AboutPage() {
  return (
    <PlainPage title="About">
      <p>
        Whats666.com is a teaching site. The name asks a question people are
        already asking: what is 666, and what does it have to do with the world
        being built around intelligent machines?
      </p>
      <p>
        We quote the World English Bible. We separate three things that are
        easy to blur: what technology is already doing, what researchers are
        concerned about, and how Christians may read biblical prophecy. A
        connection offered as interpretation is not presented as a news fact.
      </p>
      <p>
        This site does not name a living person, a company, or a device as the
        beast or the mark. Wisdom belongs to the text. Panic does not.
      </p>
      <p>
        The hope of the site is older than the question. Jesus Christ died for
        sinners, rose from the dead, and is coming again.
      </p>
    </PlainPage>
  );
}
