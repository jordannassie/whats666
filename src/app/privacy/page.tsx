import type { Metadata } from "next";
import { PlainPage } from "@/components/PlainPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Whats666.com handles information on this device.",
};

export default function PrivacyPage() {
  return (
    <PlainPage title="Privacy Policy">
      <p>
        Whats666.com does not ask you to create an account, and it does not
        sell personal information. There is no advertising tracker on this
        site.
      </p>
      <p>
        If you tap “I prayed to follow Jesus,” this browser stores that choice
        in session storage on your device so the page can show the next step.
        It is not sent to a server by this site. Closing the browser session
        clears it.
      </p>
      <p>
        The host, Netlify, may keep ordinary server logs such as IP address,
        browser, and the page requested. Those logs are used to run and protect
        the site.
      </p>
    </PlainPage>
  );
}
