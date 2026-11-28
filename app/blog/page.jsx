import BlogPageClient from "./BlogPageClient";
import { getPublishedPosts } from "@/lib/posts";

export const metadata = {
  title: "The Coast Is Clear | Okaloosa County Real Estate Insights",
  description:
    "Local market analysis, investment breakdowns, and hyper-local guides for the Emerald Coast — Fort Walton Beach, Destin, Niceville, Crestview, and Pensacola — from a Florida real estate associate and full-stack developer.",
  alternates: { canonical: "https://www.lindseykhoward.com/blog" },
  openGraph: {
    title: "The Coast Is Clear | Okaloosa County Real Estate Insights",
    description:
      "Local market analysis, investment breakdowns, and hyper-local guides for the Emerald Coast.",
    url: "https://www.lindseykhoward.com/blog",
    type: "website",
  },
};

export default function BlogPage() {
  const posts = getPublishedPosts();
  return <BlogPageClient posts={posts} />;
}
