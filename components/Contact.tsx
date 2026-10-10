"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { unsplash, PHOTOS } from "@/lib/images";
import { ArrowIcon, CheckIcon } from "./Icons";

const interests = ["Wholesale", "Retail / Deli", "Restaurant", "Distribution"];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [interest, setInterest] = useState("Wholesale");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <div className="overflow-hidden rounded-[2.5rem] bg-espresso shadow-2xl">
          <div className="grid lg:grid-cols-2">
            {/* Image / pitch side */}
            <div className="relative hidden lg:block">
              <Image
                src={unsplash(PHOTOS.sack, 1000, 78)}
                alt="Sacks of premium Golden Sacks rice ready for delivery in Kenya"
                fill
                sizes="(max-width: 1024px) 0px, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/50 to-espresso/10" />
              <div className="absolute bottom-0 left-0 p-10 text-cream">
                <h3 className="font-serif text-3xl font-medium leading-tight">
                  Let&apos;s get premium rice on your shelves.
                </h3>
                <p className="mt-4 max-w-sm text-cream/75">
                  Tell us what you need and we&apos;ll send samples, pricing and a
                  single-origin story your customers will love.
                </p>
                <ul className="mt-6 space-y-2 text-sm text-cream/80">
                  {[
                    "Free sample pack",
                    "Volume & private-label options",
                    "Reply within 1 business day",
                  ].map((x) => (
                    <li key={x} className="flex items-center gap-2">
                      <CheckIcon className="h-4 w-4 text-lime" /> {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form side */}
            <div className="p-8 sm:p-12">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-lime">
                Get in touch
              </span>
              <h3 className="mt-3 font-serif text-3xl font-medium text-cream">
                Order samples
              </h3>

              {sent ? (
                <div className="mt-10 rounded-2xl border border-lime/30 bg-lime/10 p-8 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-lime text-espresso">
                    <CheckIcon className="h-7 w-7" />
                  </span>
                  <p className="mt-5 font-serif text-2xl font-semibold text-cream">
                    Thank you!
                  </p>
                  <p className="mt-2 text-cream/75">
                    Your request is in. Our team will reach out within one
                    business day with samples and pricing.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" name="name" placeholder="Jane Rivera" required />
                    <Field
                      label="Business"
                      name="company"
                      placeholder="Rivera Foods"
                    />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Email"
                      name="email"
                      type="email"
                      placeholder="jane@company.com"
                      required
                    />
                    <Field
                      label="Phone"
                      name="phone"
                      type="tel"
                      placeholder="+254 700 000 000"
                    />
                  </div>

                  <div>
                    <span className="mb-2 block text-sm font-medium text-cream/80">
                      I&apos;m interested in
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {interests.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setInterest(opt)}
                          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                            interest === opt
                              ? "bg-gold text-espresso"
                              : "border border-cream/25 text-cream/80 hover:border-cream/50"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-cream/80"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      placeholder="Tell us about your volumes or questions…"
                      className="w-full rounded-xl border border-cream/20 bg-cream/5 px-4 py-3 text-cream placeholder:text-cream/40 outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/30"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-base font-bold text-espresso transition-all hover:bg-lime"
                  >
                    Send request
                    <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </button>
                  <p className="text-center text-xs text-cream/50">
                    We&apos;ll only use your details to respond. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-cream/80"
      >
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-cream/20 bg-cream/5 px-4 py-3 text-cream placeholder:text-cream/40 outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/30"
      />
    </div>
  );
}
