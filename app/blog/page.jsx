import BlogPageClient from "./BlogPageClient";
import { getPublishedPosts } from "@/lib/posts";
import {
  SITE_URL,
  BLOG_NAME,
  absoluteUrl,
  breadcrumbSchema,
  jsonLd,
  toIsoDate,
} from "@/lib/seo";

const TITLE = `${BLOG_NAME}: Okaloosa County Real Estate Blog`;
const DESCRIPTION =
  "Hyper-local real estate insight for Fort Walton Beach, Destin, Niceville, and Crestview: PCS and BAH guides, flood zones, wind mitigation, insurance, and market analysis.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/blog`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

// The list only needs each post's card details. Sending the full MDX body
// of every post to the browser would bloat the page for nothing.
function toCard(post) {
  const words = post.content.trim().split(/\s+/).length;
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    category: post.category,
    tags: post.tags ?? [],
    permalink: post.permalink,
    coverImage: post.coverImage ?? null,
    coverAlt: post.coverAlt ?? null,
    readTime: Math.max(1, Math.round(words / 200)),
  };
}

export default function BlogPage() {
  const posts = getPublishedPosts();

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    name: BLOG_NAME,
    description: DESCRIPTION,
    url: `${SITE_URL}/blog`,
    publisher: { "@id": `${SITE_URL}/#agent` },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.seoTitle || post.title,
      url: `${SITE_URL}${post.permalink}`,
      datePublished: toIsoDate(post.date),
      image: post.coverImage ? absoluteUrl(post.coverImage) : undefined,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(blogSchema)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: BLOG_NAME, path: "/blog" },
          ])
        )}
      />
      <BlogPageClient posts={posts.map(toCard)} />
    </>
  );
}
