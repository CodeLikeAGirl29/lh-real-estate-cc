// app/blog/[slug]/BlogPostClient.jsx
//
// A Server Component (no "use client") — MDXContent renders via
// next-mdx-remote/rsc and must run server-side. TableOfContents and
// ShareButtons are themselves "use client" components, composed in here
// as normal — that's the standard RSC pattern, not a special case.
import Image from "next/image";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import { FaArrowLeft, FaClock, FaTag, FaEnvelope } from "react-icons/fa6";
import { MDXContent } from "../../components/mdx-content";
import TableOfContents from "../../components/TableOfContents";
import ShareButtons from "../../components/ShareButtons";
import RelatedPosts from "../../components/RelatedPosts";
import CoverImage from "../../components/CoverImage";

const SITE_URL = "https://www.lindseykhoward.com";

function estimateReadTime(mdxSource) {
  const words = mdxSource.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

export default function BlogPostClient({ post, related }) {
  const shareUrl = `${SITE_URL}${post.permalink}`;

  return (
    <main className="bg-background min-h-screen selection:bg-steel/30">
      <Navbar />

      {/* Hero Header */}
      <div className="relative h-[60vh] w-full pt-20">
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.coverAlt ?? post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover brightness-50"
          />
        ) : (
          <CoverImage
            src={undefined}
            alt={post.coverAlt ?? post.title}
            category={post.category}
            className="h-full w-full brightness-75"
            priority
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-background via-transparent" />
        <div className="relative z-10 flex h-full items-end pb-12 px-6 lg:px-24">
          <div className="max-w-4xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-reef mb-6 hover:text-foreground transition-colors font-bold text-xs uppercase tracking-widest"
            >
              <FaArrowLeft /> Back to The Coast Is Clear
            </Link>
            <h1 className="font-display text-4xl lg:text-6xl font-black text-foreground leading-tight mb-4">
              {post.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-muted text-sm font-mono">
              <span className="flex items-center gap-2">
                <FaTag className="text-reef" /> {post.category}
              </span>
              <span className="flex items-center gap-2">
                <FaClock className="text-reef" /> {estimateReadTime(post.content)}
              </span>
              <span className="text-reef font-bold">
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-6 lg:px-24 py-20 flex flex-col lg:flex-row gap-16">
        {/* Blog Body */}
        <div className="lg:w-2/3">
          <div
            id="article-content"
            className="prose-ledger prose max-w-none"
          >
            <MDXContent source={post.content} />
          </div>

          <div className="mt-10 border-t border-muted/20 pt-6">
            <ShareButtons url={shareUrl} title={post.title} />
          </div>

          <RelatedPosts posts={related} />
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:w-1/3 flex flex-col gap-6">
          <div className="lg:sticky lg:top-32 flex flex-col gap-6">
            <TableOfContents containerId="article-content" />

            <div className="corner-marks p-8 bg-surface border border-foreground/10 text-center">
              <div className="w-20 h-20 bg-reef text-background rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold">
                LH
              </div>
              <h2 className="font-display text-foreground mb-2 text-xl font-bold">
                Lindsey Howard
              </h2>
              <p className="text-foreground/60 text-sm mb-6">
                Full-Stack Developer &amp; Real Estate Associate specialized
                in Okaloosa County property logic.
              </p>
              <a href="mailto:lindsey.howard.re@outlook.com" className="block">
                <span className="w-full py-3 px-6 text-sm font-bold uppercase tracking-wide text-background bg-reef mb-4 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                  <FaEnvelope /> Let&apos;s Talk Property
                </span>
              </a>
              <p className="text-[10px] text-muted uppercase tracking-widest font-bold">
                Reimagining Real Estate
              </p>
            </div>
          </div>
        </aside>
      </section>

      <Footer />
    </main>
  );
}
