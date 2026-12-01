"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MenuIcon, CloseIcon } from "./Icons";

const links = [
  { href: "/#about", label: "Our Story" },
  { href: "/rice", label: "Rice" },
  { href: "/guides", label: "Guides" },
  { href: "/#process", label: "Field to Sack" },
  { href: "/#faq", label: "FAQs" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-md shadow-[0_10px_30px_-18px_rgba(93,65,44,0.55)]"
          : "bg-transparent"
      }`}
    >
      <nav className="container-x flex items-center justify-between py-4">
        <Link
          href="/"
          className="flex items-center"
          aria-label="Golden Sacks home"
        >
          <Image
            src="/logo.png"
            alt="Golden Sacks — Premium Rice Supplier in Kenya"
            width={490}
            height={340}
            priority
            className="h-[98px] w-auto"
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group relative text-sm font-medium text-espresso/80 transition-colors hover:text-espresso"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <Link
          href="/#contact"
          className="hidden rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-cream shadow-lg shadow-espresso/20 transition-all hover:bg-gold hover:shadow-gold/30 md:inline-block"
        >
          Order Samples
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg text-espresso md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden border-t border-espresso/10 bg-cream/95 backdrop-blur-md transition-[max-height,opacity] duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container-x flex flex-col gap-1 py-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium text-espresso/85 transition-colors hover:bg-sand hover:text-espresso"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-espresso px-5 py-3 text-center text-base font-semibold text-cream"
          >
            Order Samples
          </Link>
        </div>
      </div>
    </header>
  );
}
