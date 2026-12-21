import type { Metadata } from "next";
import { PlainPage } from "@/components/PlainPage";
import { contactEmail, nextStepUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Whats666.com and take a next step with people who will open the Bible with you.",
};

export default function ContactPage() {
  return (
    <PlainPage title="Contact">
      <p>
        Contact:{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
      </p>
      <p>
        For a next step with people who will open the Bible with you, go to
        1Billion.org.
      </p>
      <p>
        <a href={nextStepUrl} target="_blank" rel="noopener noreferrer">
          Continue at 1Billion.org
        </a>
      </p>
    </PlainPage>
  );
}
