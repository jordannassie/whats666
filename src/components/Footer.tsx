"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contactEmail, nav, nextStepUrl, tagline } from "@/content/site";
import { scrollToId } from "@/lib/scroll";
import { Wordmark } from "@/components/Wordmark";

const legal = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

function resolveNavHref(href: string): string {
  if (href.startsWith("/")) return href;
  if (href.startsWith("#")) return `/${href}`;
  return `/${href}`;
}

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link href="/" className="logo-link" aria-label="Whats666.com home">
          <Wordmark />
        </Link>
        <p className="footer-tag">{tagline}</p>
        <nav aria-label="Footer">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={resolveNavHref(item.href)}
              onClick={(event) => {
                if (!item.href.startsWith("#")) return;
                if (pathname !== "/") return;
                event.preventDefault();
                scrollToId(item.href.slice(1));
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="footer-legal">
        {legal.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
        <a href={nextStepUrl} target="_blank" rel="noopener noreferrer">
          1Billion.org
        </a>
      </div>
      <p className="footer-note">
        Contact:{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
      </p>
      <p className="footer-note">
        Scripture from the World English Bible, which is in the public domain.
        Social links will be added when the accounts exist.
      </p>
    </footer>
  );
}
