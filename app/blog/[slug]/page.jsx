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
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found", robots: { index: false } };
  }

<<<<<<< HEAD
  const url = `https://www.lindseykhoward.com${post.permalink}`;

  return {
    title: post.title,
    description: post.description,
=======
  const url = `/blog/${slug}`;
  // seoTitle/seoDescription are search-focused versions; the on-page
  // headline keeps the creative title.
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const published = toIsoDate(post.date);
  const modified = toIsoDate(post.updated) || published;

  return {
    title,
    description,
>>>>>>> b474f92b1a5afb88db8d538e3fdbb569f9213f97
    alternates: { canonical: url },
    authors: [{ name: AGENT.name, url: `${SITE_URL}/about` }],
    openGraph: {
<<<<<<< HEAD
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.date,
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: post.coverImage ? [post.coverImage] : undefined,
=======
      title,
      description,
      url,
      type: "article",
      siteName: BLOG_NAME,
      publishedTime: published,
      modifiedTime: modified,
      authors: [`${SITE_URL}/about`],
      section: post.category,
      images: [{ url: post.image, alt: post.imageAlt || post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [post.image],
>>>>>>> b474f92b1a5afb88db8d538e3fdbb569f9213f97
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || !post.published) notFound();

<<<<<<< HEAD
  const related = getAllPosts()
    .filter((p) => p.published && p.slug !== post.slug)
    .sort((a, b) => {
      const aScore = a.category === post.category ? 1 : 0;
      const bScore = b.category === post.category ? 1 : 0;
      if (aScore !== bScore) return bScore - aScore;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    })
    .slice(0, 3);

  return <BlogPostClient post={post} related={related} />;
=======
  const url = `${SITE_URL}/blog/${slug}`;
  const published = toIsoDate(post.date);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: post.seoTitle || post.title,
    alternativeHeadline: post.seoTitle ? post.title : undefined,
    description: post.seoDescription || post.excerpt,
    image: absoluteUrl(post.image),
    datePublished: published,
    dateModified: toIsoDate(post.updated) || published,
    articleSection: post.category,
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
            { name: post.title, path: `/blog/${slug}` },
          ])
        )}
      />
      <BlogPostClient post={post} />
    </>
  );
>>>>>>> b474f92b1a5afb88db8d538e3fdbb569f9213f97
}
