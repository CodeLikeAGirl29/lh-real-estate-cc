"use client";

import { prefillLead } from "@/lib/leadPrefill";
import React, { useState } from "react";
import Image from "next/image";
import { m } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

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
                  <input
                    type="text"
                    placeholder="Enter your property address..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-transparent text-foreground placeholder-muted focus:outline-none text-sm font-sans"
                    required
                  />
                </div>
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
          </div>
        </div>
      </div>
    </section>
  );
}
