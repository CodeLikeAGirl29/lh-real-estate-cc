// app/blog/BlogPageClient.jsx
//
// The Coast Is Clear, the blog index. Top to bottom:
//   1. A left-aligned title block with the guide count.
//   2. The newest guide, featured large (hidden while filtering or searching).
//   3. Category filters with counts, and a search box.
//   4. The rest of the guides as cards: photo, category, date, title, summary.
//   5. A band pointing PCS families to the PCS planner.
"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { FaMagnifyingGlass, FaXmark } from "react-icons/fa6";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CoverImage from "../components/CoverImage";
import { CATEGORIES, categoryStyle } from "@/lib/categories";

// Frontmatter dates are plain YYYY-MM-DD strings; format in UTC so they
// never slip back a day.
function formatDate(value, month = "short") {
  return new Date(value).toLocaleDateString("en-US", {
    month,
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function Meta({ post, month }) {
  return (
    <p className="text-sm text-muted">
      <time dateTime={post.date}>{formatDate(post.date, month)}</time>
      <span className="mx-2 text-muted/50" aria-hidden="true">
        /
      </span>
      {post.readTime} min read
    </p>
  );
}

function CategoryPill({ category }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-[13px] font-semibold ${categoryStyle(
        category,
      )}`}
    >
      {category}
    </span>
  );
}

function FeaturedPost({ post }) {
  return (
    <Link
      href={post.permalink}
      className="group grid items-center gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12"
    >
      <CoverImage
        src={post.coverImage}
        alt={post.coverAlt ?? post.title}
        category={post.category}
        className="aspect-[16/10] w-full rounded-2xl"
        sizes="(min-width: 1024px) 640px, 100vw"
        priority
      />
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-reef">Newest guide</span>
          <CategoryPill category={post.category} />
        </div>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] text-foreground underline-offset-[6px] decoration-coral decoration-2 group-hover:underline sm:text-4xl">
          {post.title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">{post.description}</p>
        <div className="mt-5">
          <Meta post={post} month="long" />
        </div>
      </div>
    </Link>
  );
}

function PostCard({ post }) {
  return (
    <article>
      <Link href={post.permalink} className="group flex h-full flex-col">
        <CoverImage
          src={post.coverImage}
          alt={post.coverAlt ?? post.title}
          category={post.category}
          className="aspect-[3/2] w-full rounded-xl"
          sizes="(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw"
        />
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
          <CategoryPill category={post.category} />
          <Meta post={post} />
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-foreground underline-offset-4 decoration-coral decoration-2 group-hover:underline">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-muted">
          {post.description}
        </p>
      </Link>
    </article>
  );
}

export default function BlogPageClient({ posts }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const byCategory = { All: posts.length };
    for (const post of posts) {
      byCategory[post.category] = (byCategory[post.category] ?? 0) + 1;
    }
    return byCategory;
  }, [posts]);

  const filterOptions = ["All", ...CATEGORIES.filter((c) => counts[c])];
  const q = query.trim().toLowerCase();
  const isFiltering = activeCategory !== "All" || q.length > 0;

  const filtered = useMemo(
    () =>
      posts.filter((post) => {
        const matchesCategory =
          activeCategory === "All" || post.category === activeCategory;
        const matchesQuery =
          q.length === 0 ||
          post.title.toLowerCase().includes(q) ||
          post.description.toLowerCase().includes(q) ||
          post.tags.some((tag) => tag.toLowerCase().replace(/-/g, " ").includes(q));
        return matchesCategory && matchesQuery;
      }),
    [posts, activeCategory, q],
  );

  // The newest guide is featured on the unfiltered view only.
  const featured = !isFiltering ? posts[0] : null;
  const grid = featured ? filtered.slice(1) : filtered;

  const clearFilters = () => {
    setActiveCategory("All");
    setQuery("");
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* 1. Title */}
      <header className="mx-auto max-w-6xl px-4 pt-28 sm:px-6 lg:px-8 lg:pt-36">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-b border-foreground/10 pb-8">
          <div>
            <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-foreground sm:text-6xl">
              The Coast Is Clear
            </h1>
            <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-muted">
              Okaloosa County real estate with real numbers: PCS and BAH, flood
              zones, insurance and market moves across Fort Walton Beach, Destin,
              Niceville and Crestview.
            </p>
          </div>
          <p className="text-sm text-muted">
            {posts.length} guides by Lindsey Howard, REALTOR® with eXp Realty
          </p>
        </div>
      </header>

      {/* 2. Featured */}
      {featured && (
        <section aria-label="Newest guide" className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
          <FeaturedPost post={featured} />
        </section>
      )}

      {/* 3. Filters + search */}
      <section
        aria-labelledby="all-guides"
        className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pt-20"
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <h2 id="all-guides" className="font-display text-3xl font-semibold text-foreground">
            {isFiltering ? "Matching guides" : "All guides"}
          </h2>
          <div className="relative w-full lg:w-80">
            <FaMagnifyingGlass
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search BAH, flood, Destin…"
              aria-label="Search guides"
              className="h-11 w-full rounded-full border border-foreground/15 bg-background pl-10 pr-4 text-base text-foreground placeholder:text-muted focus:border-reef focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {filterOptions.map((option) => {
            const active = activeCategory === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(option)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-foreground text-background"
                    : "bg-surface text-foreground hover:bg-foreground/10"
                }`}
              >
                {option === "All" ? "All guides" : option}
                <span className={`tabular text-[13px] font-medium ${active ? "text-background/70" : "text-muted"}`}>
                  {counts[option]}
                </span>
              </button>
            );
          })}
        </div>

        {/* 4. Cards */}
        {grid.length === 0 ? (
          <div className="mt-12 rounded-2xl bg-surface px-6 py-12 text-center">
            <p className="font-display text-2xl font-semibold text-foreground">
              No guides match{q ? ` “${query.trim()}”` : " that filter"}.
            </p>
            <p className="mt-2 text-muted">
              Try a broader word, like BAH, insurance or a city name.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-reef px-5 text-sm font-semibold text-background hover:opacity-90"
            >
              <FaXmark className="h-3.5 w-3.5" aria-hidden="true" />
              Clear filters
            </button>
          </div>
        ) : (
          <>
            {isFiltering && (
              <p className="mt-6 text-sm text-muted" aria-live="polite">
                {grid.length} {grid.length === 1 ? "guide" : "guides"}
                <button
                  type="button"
                  onClick={clearFilters}
                  className="ml-3 font-semibold text-reef underline-offset-4 hover:underline"
                >
                  Clear filters
                </button>
              </p>
            )}
            <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {grid.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </>
        )}
      </section>

      {/* 5. PCS planner */}
      <section className="paper-section">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              PCSing to Eglin, Hurlburt or Duke Field?
            </h2>
            <p className="mt-2 max-w-[56ch] text-ink/80">
              See what your BAH buys with a VA loan, weigh selling against renting
              the home you&apos;re leaving, and get a move timeline from your
              report date.
            </p>
          </div>
          {/* A static page in /public, so a plain link rather than <Link> */}
          <a
            href="/pcs"
            className="inline-flex min-h-12 shrink-0 items-center rounded-full bg-reef px-6 font-semibold text-background hover:opacity-90"
          >
            Open the PCS planner
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
