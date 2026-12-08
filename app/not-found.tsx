import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Nasken",
};

export default function NotFound() {
  return (
    <section className="container-content py-16 sm:py-20">
      <h1>Page not found</h1>
      <p className="mt-4 text-ink-muted">The page you asked for does not exist.</p>
      <p className="mt-6">
        <Link href="/" className="link">
          Go to the home page
        </Link>
      </p>
    </section>
  );
}
