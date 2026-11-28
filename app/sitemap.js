import { getPublishedPosts } from "@/lib/posts";
import projectContent from "@/lib/projectContent";

export default function sitemap() {
  const base = "https://www.lindseykhoward.com";

  const staticRoutes = ["", "/about", "/blog"].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const blogRoutes = getPublishedPosts().map((post) => ({
    url: `${base}${post.permalink}`,
    lastModified: post.date,
  }));

  const projectRoutes = Object.keys(projectContent).map((id) => ({
    url: `${base}/projects/${id}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...blogRoutes, ...projectRoutes];
}
