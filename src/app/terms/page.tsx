import type { Metadata } from "next";
import { PlainPage } from "@/components/PlainPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "How to read and use the teaching on Whats666.com.",
};

export default function TermsPage() {
  return (
    <PlainPage title="Terms of Use">
      <p>
        Scripture quotations are from the World English Bible, which is in the
        public domain. You may read them here and check them in a Bible of your
        own.
      </p>
      <p>
        Teaching on this site is for spiritual encouragement and Bible reading.
        Prophetic connections to technology are interpretations. They are not
        established facts, and they are not political, medical, or financial
        advice.
      </p>
      <p>
        You are responsible for testing what you read against Scripture. A
        prayer prompted by this site is between you and God. The site does not
        claim to know your heart.
      </p>
    </PlainPage>
  );
}
