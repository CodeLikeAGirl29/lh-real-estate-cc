import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import BlogPostClient from "./BlogPostClient";
import {
  SITE_URL,
  BLOG_NAME,
  AGENT,
  absoluteUrl,
  breadcrumbSchema,
  jsonLd,
  toIsoDate,
} from "@/lib/seo";

export function generateStaticParams() {
  return getAllPosts()
    .filter((post) => post.published)
    .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || !post.published) {
    return { title: "Post Not Found", robots: { index: false } };
  }

  const url = post.permalink;
  // seoTitle/seoDescription are search-focused versions; the on-page
  // headline keeps the creative title.
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.description;
  const published = toIsoDate(post.date);
  const modified = toIsoDate(post.updated) || published;
  const image = post.coverImage || "/images/local-coastline.jpg";

  return {
    title,
    description,
    alternates: { canonical: url },
    authors: [{ name: AGENT.name, url: `${SITE_URL}/about` }],
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: BLOG_NAME,
      publishedTime: published,
      modifiedTime: modified,
      authors: [`${SITE_URL}/about`],
      section: post.category,
      tags: post.tags,
      images: [{ url: image, alt: post.coverAlt || post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || !post.published) notFound();

  const related = getAllPosts()
    .filter((p) => p.published && p.slug !== post.slug)
    .sort((a, b) => {
      const aScore = a.category === post.category ? 1 : 0;
      const bScore = b.category === post.category ? 1 : 0;
      if (aScore !== bScore) return bScore - aScore;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    })
    .slice(0, 3);

  const url = `${SITE_URL}${post.permalink}`;
  const published = toIsoDate(post.date);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: post.seoTitle || post.title,
    alternativeHeadline: post.seoTitle ? post.title : undefined,
    description: post.seoDescription || post.description,
    image: post.coverImage ? absoluteUrl(post.coverImage) : undefined,
    datePublished: published,
    dateModified: toIsoDate(post.updated) || published,
    articleSection: post.category,
    keywords: post.tags?.length ? post.tags.join(", ") : undefined,
    inLanguage: "en-US",
    author: {
      "@type": "Person",
      name: AGENT.name,
      url: `${SITE_URL}/about`,
      jobTitle: "REALTOR®",
      worksFor: { "@type": "Organization", name: AGENT.brokerage },
    },
    publisher: { "@id": `${SITE_URL}/#agent` },
    isPartOf: { "@id": `${SITE_URL}/blog#blog` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleSchema)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: BLOG_NAME, path: "/blog" },
            { name: post.title, path: post.permalink },
          ])
        )}
      />
      <BlogPostClient post={post} related={related} />
    </>
  );
}
