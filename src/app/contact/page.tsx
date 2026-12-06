import type { Metadata } from "next";
import { PlainPage } from "@/components/PlainPage";
import { nextStepUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Take a next step with the people behind Whats666.com.",
};

export default function ContactPage() {
  return (
    <PlainPage title="Contact">
      <p>
        A direct mailbox for Whats666.com is not published yet. For a next step
        with people who will open the Bible with you, go to 1Billion.org.
      </p>
      <p>
        <a href={nextStepUrl} target="_blank" rel="noopener noreferrer">
          Continue at 1Billion.org
        </a>
      </p>
    </PlainPage>
  );
}
