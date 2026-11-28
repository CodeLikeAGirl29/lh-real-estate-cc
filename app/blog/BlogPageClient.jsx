// app/blog/BlogPageClient.jsx
"use client";
import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import { FaArrowRight, FaCalendarDays, FaMagnifyingGlass } from "react-icons/fa6";
import { m } from "framer-motion";
import CornerArrow from "../components/CornerArrow";
import CoverImage from "../components/CoverImage";
import { CATEGORIES } from "@/lib/categories";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const FILTER_OPTIONS = ["All", ...CATEGORIES];

export default function BlogPageClient({ posts }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      const matchesQuery =
        q.length === 0 ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        (post.tags ?? []).some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [posts, activeCategory, query]);

  return (
    <main className="charcoal-section min-h-screen selection:bg-steel/30">
      <Navbar />

      {/* Hero Section */}
      <div className="relative pt-32 pb-16 px-6 lg:px-8 border-b border-surface">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-6xl mx-auto text-center mt-12 mb-8"
        >
          <span className="inline-block px-4 py-1.5 bg-steel/10 text-steel font-mono text-[10px] font-bold uppercase tracking-widest mb-6">
            Insights & Intelligence
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
<<<<<<< HEAD
            The Coast <span className="text-reef italic">Is</span> Clear
          </h1>
          <p className="text-muted max-w-2xl mx-auto text-lg leading-relaxed">
            Where Florida real estate logic meets full-stack precision.
            Engineering the Emerald Coast lifestyle, one entry at a time.
=======
            The Coast Is <span className="text-reef italic">Clear</span>
          </h1>
          <p className="text-muted max-w-2xl mx-auto text-lg leading-relaxed">
            Okaloosa County real estate, explained with real numbers — PCS and
            BAH, flood zones, insurance, and market moves across Fort Walton
            Beach, Destin, Niceville, and Crestview.
>>>>>>> b474f92b1a5afb88db8d538e3fdbb569f9213f97
          </p>
        </m.div>

        {/* Filters + search */}
        <div className="max-w-6xl mx-auto mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setActiveCategory(option)}
                className={`px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest transition-colors ${
                  activeCategory === option
                    ? "bg-reef text-background"
                    : "bg-surface text-muted hover:text-foreground"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <FaMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search articles"
              className="w-full border border-muted/20 bg-surface py-2 pl-9 pr-4 font-mono text-xs text-foreground placeholder-muted focus:border-reef focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="charcoal-section py-24">
        {filtered.length === 0 ? (
          <p className="text-center text-muted font-mono text-sm uppercase tracking-widest">
            No articles match that filter.
          </p>
        ) : (
          <m.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((post) => (
              <m.article
                key={post.slug}
                variants={item}
                whileHover={{
                  y: -8,
                  boxShadow: "0 12px 28px -10px rgba(44,92,140,0.35)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group frame surface-section relative flex flex-col border border-muted/10 transition-[colors,filter] duration-500 hover:border-reef/50 hover:brightness-110"
              >
                <CornerArrow />
                <CoverImage
                  src={post.coverImage}
                  alt={post.coverAlt ?? post.title}
                  category={post.category}
                  className="aspect-[16/10] w-full border-b border-muted/10"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-4 mb-5 pb-5 border-b border-muted/10">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-reef">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-2 text-muted text-[11px] font-mono uppercase tracking-widest">
                      <FaCalendarDays className="text-muted/50" />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-reef transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-muted text-sm leading-relaxed mb-8 flex-1 line-clamp-3">
                    {post.description}
                  </p>

                  <Link
                    href={post.permalink}
                    className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-foreground group-hover:text-steel transition-colors"
                  >
                    Read Article{" "}
                    <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </m.article>
            ))}
          </m.div>
        )}
      </div>

      <Footer />
    </main>
  );
}
