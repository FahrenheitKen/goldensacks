import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="container-x flex min-h-screen flex-col items-center justify-center py-24 text-center">
      <span className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
        404
      </span>
      <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-espresso sm:text-5xl">
        This page could not be found.
      </h1>
      <p className="mt-4 max-w-md text-ink/70">
        The page you are looking for may have moved. Try one of the links
        below, or head back to our premium rice collection.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-espresso px-7 py-3.5 text-base font-semibold text-cream transition-colors hover:bg-gold hover:text-espresso"
        >
          Back to home
        </Link>
        <Link
          href="/#products"
          className="rounded-full border border-espresso/25 px-7 py-3.5 text-base font-semibold text-espresso transition-colors hover:border-gold hover:text-gold"
        >
          Browse our rice
        </Link>
      </div>
    </main>
  );
}
