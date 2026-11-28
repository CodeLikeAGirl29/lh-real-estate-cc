"use client";

import { prefillLead } from "@/lib/leadPrefill";
import React, { useState } from "react";
import Image from "next/image";
<<<<<<< HEAD
import { m } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";
=======
import Link from "next/link";
>>>>>>> b474f92b1a5afb88db8d538e3fdbb569f9213f97

const towns = [
  {
    name: "Fort Walton Beach",
    note: "Close to Hurlburt and the island. Steady year-round demand, not just summer.",
  },
  {
    name: "Niceville",
    note: "Right next to Eglin, on the bay. Quieter streets and a lot of military families.",
  },
  {
    name: "Crestview",
    note: "Newer neighborhoods and more house for the money, if you don't mind the drive.",
  },
  {
    name: "Destin",
    note: "Vacation rentals, the busiest summers, and the priciest sand in the county.",
  },
<<<<<<< HEAD
};
=======
];
>>>>>>> b474f92b1a5afb88db8d538e3fdbb569f9213f97

export default function Hero() {
  const [address, setAddress] = useState("");

  const handleValuationSubmit = (e) => {
    e.preventDefault();
    const trimmed = address.trim();
    if (!trimmed) return;
    try {
      prefillLead({
        message: `I'd like a home value estimate for: ${trimmed}`,
        subject: "Home value request",
        source: "hero-cma",
      });
    } catch {}
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
<<<<<<< HEAD
    <section
      id="hero"
      className="charcoal-section relative overflow-hidden pt-28 pb-24 lg:pt-36 lg:pb-32 border-b border-muted/20"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          {/* Left Column — Copy + Valuation Form */}
          <m.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6"
          >
            {/* Eyebrow */}
            <m.div
              variants={item}
              className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted mb-5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-reef" />
              Now Serving Okaloosa County, FL
            </m.div>

            {/* Main Headline */}
            <m.h1
              variants={item}
              className="font-display text-4xl sm:text-5xl lg:text-[3.2rem] font-extrabold tracking-tight leading-[1.1] text-foreground"
            >
              Passion. Persistence.{" "}
              <span className="text-reef">Properties.</span>
            </m.h1>

            {/* Subtitle */}
            <m.p
              variants={item}
              className="mt-5 text-lg text-muted max-w-md leading-relaxed"
            >
              Your goals are my mission. I approach every deal with relentless
              focus and determination, ensuring every step moves you closer to
              success.
            </m.p>

            {/* Valuation Lead Capture — simplified to a single clean pill */}
            <m.form
              variants={item}
              onSubmit={handleValuationSubmit}
              className="mt-8 max-w-md"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow flex items-center border border-muted/20 rounded-lg bg-surface">
                  <Search className="absolute left-4 w-4 h-4 text-muted pointer-events-none" />
=======
    <>
      <section id="hero" className="relative pt-16 lg:pt-[72px]">
        <div className="lg:grid lg:min-h-[calc(100svh-72px)] lg:grid-cols-2">
          {/* The photo: Crab Island from above. The one loud thing on the page. */}
          <figure className="relative h-[42svh] min-h-[280px] overflow-hidden lg:order-last lg:h-auto">
            <div className="tide-in absolute inset-0">
              <Image
                src="/images/local-coastline.jpg"
                alt="Boats anchored in clear emerald water at Crab Island in Destin, seen from above"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-5 pb-4 pt-16 text-sm text-white sm:px-6 lg:px-8 lg:pb-6">
              Crab Island, Destin. Yes, the water really is that color.
            </figcaption>
          </figure>

          {/* The pitch */}
          <div className="flex items-center px-4 py-12 sm:px-6 sm:py-16 lg:py-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14">
            <div className="max-w-[34rem]">
              <h1 className="font-display text-[2.5rem] font-semibold leading-[1.05] text-foreground sm:text-[3.25rem] lg:text-[3.75rem]">
                Know the real monthly cost before you fall for the house.
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-foreground/80">
                I&apos;m Lindsey, a Fort Walton Beach agent with eXp Realty.
                Before you tour a single home, I&apos;ll show you what it
                actually costs each month: the mortgage, the flood zone, the
                insurance, and your BAH if you&apos;re PCSing to Eglin or
                Hurlburt.
              </p>

              <form onSubmit={handleValuationSubmit} className="mt-10">
                <label
                  htmlFor="hero-address"
                  className="block font-display text-xl font-semibold text-foreground"
                >
                  Selling? See what your home is worth.
                </label>
                <div className="mt-3 flex flex-col gap-3 sm:flex-row">
>>>>>>> b474f92b1a5afb88db8d538e3fdbb569f9213f97
                  <input
                    id="hero-address"
                    type="text"
                    placeholder="Your street address"
                    autoComplete="street-address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
<<<<<<< HEAD
                    className="w-full pl-11 pr-4 py-3 bg-transparent text-foreground placeholder-muted focus:outline-none text-sm font-sans"
=======
                    className="min-w-0 flex-1 rounded-full border border-foreground/20 bg-background px-5 py-3.5 text-base text-foreground placeholder:text-muted focus:border-reef focus:outline-none"
>>>>>>> b474f92b1a5afb88db8d538e3fdbb569f9213f97
                    required
                  />
                  <button
                    type="submit"
                    className="shrink-0 cursor-pointer rounded-full bg-reef px-7 py-3.5 font-semibold text-background transition-opacity hover:opacity-90"
                  >
                    Get my home value
                  </button>
                </div>
<<<<<<< HEAD
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-lg bg-reef hover:brightness-110 active:scale-[0.98] text-background font-semibold text-sm transition-all duration-150 shrink-0 cursor-pointer"
                >
                  Get CMA <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </m.form>

            {/* Trust microcopy — direct-line positioning instead of a
                team/logo strip, since this is a solo practice */}
            <m.div variants={item} className="mt-8 flex items-center gap-3">
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-muted/20">
                <Image
                  src="/images/lindsey-profile.jpg"
                  alt="Lindsey Howard"
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>
              <p className="text-sm text-muted">
                Direct line with Lindsey — no call center, no hand-offs.{" "}
                <a
                  href="#contact"
                  className="text-reef hover:underline font-medium"
                >
                  Tell me about your move
                </a>
              </p>
            </m.div>
          </m.div>

          {/* Right Column — Clean Framed Photo */}
          <div className="lg:col-span-6">
            <m.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative w-full"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-muted/20">
                <Image
                  src="/images/hero-img.png"
                  alt="Aerial view of the turquoise Emerald Coast waters near Fort Walton Beach, FL"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 560px"
                  className="object-cover"
                />
              </div>
            </m.div>
=======
                <p className="mt-3 text-sm text-muted">
                  Free, no obligation. I price it against real sold homes from
                  the local MLS.
                </p>
              </form>

              <p className="mt-8 text-base text-foreground/80">
                Buying instead?{" "}
                <Link
                  href="#calculator"
                  className="font-semibold text-reef underline decoration-reef/40 underline-offset-4 hover:decoration-reef"
                >
                  Estimate a monthly payment
                </Link>
              </p>
            </div>
>>>>>>> b474f92b1a5afb88db8d538e3fdbb569f9213f97
          </div>
        </div>
      </section>

      {/* Where I work: one honest line per town */}
      <section aria-labelledby="towns-heading" className="border-y border-foreground/10">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 id="towns-heading" className="font-display text-2xl font-semibold text-foreground">
            Where I work
          </h2>
          <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {towns.map((town) => (
              <li key={town.name} className="border-l-2 border-reef/50 pl-4">
                <p className="font-display text-xl font-semibold text-foreground">
                  {town.name}
                </p>
                <p className="mt-2 leading-relaxed text-foreground/75">{town.note}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-foreground/80">
            Plus Shalimar, Mary Esther, Valparaiso and everywhere in between.{" "}
            <Link
              href="#market-map"
              className="font-semibold text-reef underline decoration-reef/40 underline-offset-4 hover:decoration-reef"
            >
              Compare neighborhoods on the map
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
