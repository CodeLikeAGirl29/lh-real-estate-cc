// app/blog/[slug]/BlogPostClient.jsx
//
// A Server Component (no "use client") — MDXContent renders via
// next-mdx-remote/rsc and must run server-side. TableOfContents and
// ShareButtons are themselves "use client" components, composed in here
// as normal — that's the standard RSC pattern, not a special case.
//
// Layout, top to bottom:
//   1. Title block on the plain page ground: back link, category, headline,
//      the post's description as a standfirst, and the byline.
//   2. The cover photo at full brightness, wide.
//   3. A slim sticky contents rail beside one readable column of text
//      (a collapsible "In this article" on phones and tablets).
//   4. Share links, then an author box with real contact buttons.
//   5. "Keep reading" in a full-width shell band.
import Link from "next/link";
import { FaArrowLeft, FaEnvelope, FaPhone } from "react-icons/fa6";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { MDXContent } from "../../components/mdx-content";
import TableOfContents from "../../components/TableOfContents";
import ShareButtons from "../../components/ShareButtons";
import RelatedPosts from "../../components/RelatedPosts";
import CoverImage from "../../components/CoverImage";
import { categoryStyle } from "@/lib/categories";
import { SITE_URL } from "@/lib/seo";
import { slugify } from "@/lib/slugify";

const CONTACT_EMAIL = "lindsey.howard.re@outlook.com";
const PHONE_DISPLAY = "(850) 533-5877";
const PHONE_HREF = "tel:+18505335877";

function estimateReadTime(mdxSource) {
  const words = mdxSource.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

/**
 * The h2/h3 headings in a post's MDX, for the contents list. Ids use the
 * same slugify as mdx-content.jsx so the links land on the rendered
 * headings. Code fences are skipped so a "## " inside one isn't counted.
 */
function getHeadings(mdxSource) {
  const withoutCode = mdxSource.replace(/```[\s\S]*?```/g, "");
  return Array.from(withoutCode.matchAll(/^(#{2,3})\s+(.+?)\s*#*\s*$/gm)).map(
    ([, hashes, raw]) => {
      const text = raw
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // [text](url) -> text
        .replace(/[*_`]/g, "")
        .trim();
      return { id: slugify(text), text, level: hashes.length };
    },
  );
}

// Frontmatter dates are plain YYYY-MM-DD strings. Format them in UTC so a
// date never slips back a day depending on where the page is rendered.
function formatDate(value) {
  if (!value) return null;
  return new Date(value).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function Initials({ size = "h-11 w-11 text-base" }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-coral font-display font-semibold text-white ${size}`}
    >
      LH
    </span>
  );
}

export default function BlogPostClient({ post, related }) {
  const shareUrl = `${SITE_URL}${post.permalink}`;
  const headings = getHeadings(post.content);
  const published = formatDate(post.date);
  const updated = post.updated && post.updated !== post.date ? formatDate(post.updated) : null;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <article>
        {/* 1. Title block */}
        <header className="mx-auto max-w-6xl px-4 pt-28 sm:px-6 lg:px-8 lg:pt-36">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-reef underline-offset-4 hover:underline"
          >
            <FaArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            The Coast Is Clear
          </Link>

          <div className="mt-8 max-w-4xl">
            <span
              className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${categoryStyle(
                post.category,
              )}`}
            >
              {post.category}
            </span>
            <h1 className="mt-4 font-display text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.015em] text-foreground sm:text-5xl lg:text-[3.5rem]">
              {post.title}
            </h1>
            {post.description && (
              <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted sm:text-xl">
                {post.description}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-foreground/10 pt-6">
              <div className="flex items-center gap-3">
                <Initials />
                <div className="leading-tight">
                  <Link
                    href="/about"
                    className="font-semibold text-foreground hover:text-reef"
                  >
                    Lindsey Howard
                  </Link>
                  <p className="text-sm text-muted">REALTOR® with eXp Realty</p>
                </div>
              </div>
              <dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
                <div className="flex gap-1.5">
                  <dt className="sr-only">Published</dt>
                  <dd>
                    <time dateTime={post.date}>{published}</time>
                  </dd>
                </div>
                {updated && (
                  <div className="flex gap-1.5">
                    <dt>Updated</dt>
                    <dd>
                      <time dateTime={post.updated}>{updated}</time>
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="sr-only">Reading time</dt>
                  <dd>{estimateReadTime(post.content)}</dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        {/* 2. Cover photo, full brightness */}
        <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
          <CoverImage
            src={post.coverImage}
            alt={post.coverAlt ?? post.title}
            category={post.category}
            className="aspect-[16/9] w-full rounded-2xl sm:aspect-[21/9]"
            sizes="(min-width: 1152px) 1088px, 100vw"
            priority
          />
        </div>

        {/* 3. Contents rail + reading column */}
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:px-8 lg:pt-16">
          <aside className="lg:order-none">
            <div className="lg:sticky lg:top-28">
              <TableOfContents items={headings} containerId="article-content" />
            </div>
          </aside>

          <div className="min-w-0 max-w-[68ch]">
            <div id="article-content" className="prose-ledger prose max-w-none">
              <MDXContent source={post.content} />
            </div>

            {/* 4. Share, then the author box */}
            <div className="mt-12 border-t border-foreground/10 pt-6">
              <ShareButtons url={shareUrl} title={post.title} />
            </div>

            <aside
              aria-label="About the author"
              className="mt-10 rounded-2xl bg-paper p-6 text-ink sm:p-8"
            >
              <div className="flex items-start gap-4">
                <Initials size="h-14 w-14 text-lg" />
                <div>
                  <p className="font-display text-2xl font-semibold leading-tight">
                    Lindsey Howard
                  </p>
                  <p className="mt-1 text-[15px] text-ink/75">
                    REALTOR® with eXp Realty in Fort Walton Beach, and a full-stack
                    developer. I write these guides with real Okaloosa County numbers
                    so you can make the call with your eyes open.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-reef px-5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
                >
                  <FaEnvelope className="h-3.5 w-3.5" aria-hidden="true" />
                  Email me
                </a>
                <a
                  href={PHONE_HREF}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 px-5 text-sm font-semibold tabular text-ink transition-colors hover:border-reef hover:text-reef"
                >
                  <FaPhone className="h-3.5 w-3.5" aria-hidden="true" />
                  {PHONE_DISPLAY}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* 5. Keep reading */}
      <RelatedPosts posts={related} />

      <Footer />
    </main>
  );
}
