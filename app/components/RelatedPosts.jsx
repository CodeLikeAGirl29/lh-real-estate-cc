// app/components/RelatedPosts.jsx
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categoryStyle } from "@/lib/categories";
import CoverImage from "@/app/components/CoverImage";

export default function RelatedPosts({ posts }) {
  if (posts.length === 0) return null;

  return (
    <div className="mt-16 border-t border-muted/20 pt-10">
      <h2 className="font-display text-xl font-bold text-foreground">
        Keep Reading
      </h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={post.permalink}
            className="group frame flex flex-col justify-between overflow-hidden border border-muted/10 bg-surface transition-colors hover:border-reef/50"
          >
            <CoverImage
              src={post.coverImage}
              alt={post.coverAlt ?? post.title}
              category={post.category}
              className="aspect-[16/9] w-full"
              sizes="(min-width: 640px) 33vw, 100vw"
            />
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <span
                  className={`inline-block px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest ${categoryStyle(
                    post.category,
                  )}`}
                >
                  {post.category}
                </span>
                <h3 className="mt-2 text-sm font-bold leading-snug text-foreground group-hover:text-reef">
                  {post.title}
                </h3>
              </div>
              <div className="mt-3 flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-widest text-reef">
                Read <ArrowUpRight className="h-3 w-3" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
