import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="plain not-found">
      <p className="kicker">404</p>
      <h1>This page is not here.</h1>
      <p>The question is still the same. What is 666, and who is Jesus?</p>
      <p>
        <Link href="/">Return home</Link>
      </p>
    </main>
  );
}
