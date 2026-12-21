"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState, type MouseEvent } from "react";
import { chapters, locales, nav } from "@/content/site";
import { scrollToId } from "@/lib/scroll";
import { usePrayer } from "@/components/prayer";
import { Wordmark } from "@/components/Wordmark";

function resolveNavHref(href: string): string {
  if (href.startsWith("/")) return href;
  if (href.startsWith("#")) return `/${href}`;
  return `/${href}`;
}

function isHashNav(href: string): boolean {
  return href.startsWith("#");
}

export function Header() {
  const pathname = usePathname();
  const { openPrayer } = usePrayer();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [langOpen, setLangOpen] = useState(false);
  const searchId = useId();
  const langId = useId();

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setLangOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("lock-scroll", menuOpen || searchOpen);
    return () => document.documentElement.classList.remove("lock-scroll");
  }, [menuOpen, searchOpen]);

  function go(hash: string) {
    setMenuOpen(false);
    setSearchOpen(false);
    setOpenGroup(null);
    setLangOpen(false);
    if (pathname === "/") {
      scrollToId(hash);
    }
  }

  function onHashNavClick(
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    if (!isHashNav(href)) {
      setMenuOpen(false);
      setSearchOpen(false);
      setOpenGroup(null);
      setLangOpen(false);
      return;
    }
    if (pathname === "/") event.preventDefault();
    go(href.slice(1));
  }

  const results = chapters.filter((chapter) => {
    const haystack = `${chapter.title} ${chapter.nav}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  return (
    <header className="site-header">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div className="header-bar">
        <Link href="/" className="logo-link" aria-label="Whats666.com home">
          <Wordmark />
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="nav-group"
                onMouseEnter={() => setOpenGroup(item.label)}
                onMouseLeave={() => setOpenGroup(null)}
              >
                <button
                  type="button"
                  className="nav-link"
                  aria-expanded={openGroup === item.label}
                  onClick={() =>
                    setOpenGroup((current) =>
                      current === item.label ? null : item.label,
                    )
                  }
                >
                  {item.label}
                  <Caret />
                </button>
                <div
                  className={
                    openGroup === item.label ? "nav-drop is-open" : "nav-drop"
                  }
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={resolveNavHref(child.href)}
                      onClick={(event) => onHashNavClick(event, child.href)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={resolveNavHref(item.href)}
                className="nav-link"
                onClick={(event) => onHashNavClick(event, item.href)}
              >
                {item.label}
              </Link>
            ),
          )}
          <button type="button" className="angle-btn angle-btn-sm" onClick={openPrayer}>
            <span>Your Decision</span>
          </button>
        </nav>

        <div className="header-tools">
          <div className="tool-pop">
            <button
              type="button"
              className="icon-btn"
              aria-expanded={langOpen}
              aria-controls={langId}
              aria-label="Language"
              onClick={() => {
                setLangOpen((value) => !value);
                setSearchOpen(false);
              }}
            >
              <GlobeIcon />
            </button>
            {langOpen ? (
              <div id={langId} className="tool-menu" role="menu">
                {locales.map((locale) => (
                  <button
                    key={locale.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked="true"
                    onClick={() => setLangOpen(false)}
                  >
                    {locale.label}
                  </button>
                ))}
                <p>More languages will be added.</p>
              </div>
            ) : null}
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-expanded={searchOpen}
            aria-controls={searchId}
            aria-label="Search chapters"
            onClick={() => {
              setSearchOpen((value) => !value);
              setLangOpen(false);
            }}
          >
            <SearchIcon />
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {searchOpen ? (
        <div id={searchId} className="search-panel" role="search">
          <label className="sr-only" htmlFor={`${searchId}-input`}>
            Search chapters
          </label>
          <input
            id={`${searchId}-input`}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search chapters"
            autoFocus
          />
          <ul>
            {results.map((chapter) => (
              <li key={chapter.id}>
                <Link
                  href={`/#${chapter.id}`}
                  onClick={(event) => {
                    if (pathname === "/") event.preventDefault();
                    go(chapter.id);
                  }}
                >
                  <span>{chapter.number}</span>
                  {chapter.title}
                </Link>
              </li>
            ))}
            {results.length === 0 ? <li className="search-empty">No matching chapter.</li> : null}
          </ul>
        </div>
      ) : null}

      {menuOpen ? (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          {nav.map((item) => (
            <div key={item.label}>
              <Link
                href={resolveNavHref(item.href)}
                onClick={(event) => onHashNavClick(event, item.href)}
              >
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link
                  key={child.href}
                  href={resolveNavHref(child.href)}
                  className="mobile-sub"
                  onClick={(event) => onHashNavClick(event, child.href)}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <button type="button" className="angle-btn angle-btn-block" onClick={openPrayer}>
            <span>Your Decision</span>
          </button>
        </nav>
      ) : null}
    </header>
  );
}

function Caret() {
  return (
    <svg viewBox="0 0 12 8" aria-hidden="true" className="caret">
      <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 12h18M12 3c2.4 2.6 3.6 5.6 3.6 9s-1.2 6.4-3.6 9c-2.4-2.6-3.6-5.6-3.6-9S9.6 5.6 12 3Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 16.5 20.5 21" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
