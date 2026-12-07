// app/components/RelatedPosts.jsx
import Link from "next/link";
import { categoryStyle } from "@/lib/categories";
import CoverImage from "@/app/components/CoverImage";

export default function RelatedPosts({ posts }) {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="keep-reading" className="surface-section">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="keep-reading"
            className="font-display text-3xl font-semibold text-foreground"
          >
            Keep reading
          </h2>
          <Link
            href="/blog"
            className="text-[15px] font-semibold text-reef underline-offset-4 hover:underline"
          >
            All guides
          </Link>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={post.permalink} className="group flex flex-col">
              <CoverImage
                src={post.coverImage}
                alt={post.coverAlt ?? post.title}
                category={post.category}
                className="aspect-[3/2] w-full rounded-xl"
                sizes="(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw"
              />
              <span
                className={`mt-4 self-start rounded-full px-2.5 py-0.5 text-[13px] font-semibold ${categoryStyle(
                  post.category,
                )}`}
              >
                {post.category}
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-foreground underline-offset-4 decoration-coral decoration-2 group-hover:underline">
                {post.title}
              </h3>
              {post.description && (
                <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">
                  {post.description}
                </p>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
