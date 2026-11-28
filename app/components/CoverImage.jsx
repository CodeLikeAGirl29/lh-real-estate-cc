// app/components/CoverImage.jsx
import Image from "next/image";
import { categoryGradient, categoryIcon } from "@/lib/categories";

/**
 * Renders a post's real photo when set in frontmatter; otherwise falls
 * back to a reef/steel gradient + category icon so a new post never
 * looks broken before you've added a cover photo. Drop images in
 * /public/images/posts/ and set coverImage in that post's frontmatter
 * to swap in the real thing.
 */
export default function CoverImage({
  src,
  alt,
  category,
  className = "",
  sizes = "100vw",
  priority = false,
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  const Icon = categoryIcon(category);

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-linear-to-br ${categoryGradient(
        category,
      )} ${className}`}
    >
      <Icon
        className="h-1/3 w-1/3 text-foreground/15"
        strokeWidth={1}
        aria-hidden="true"
      />
    </div>
  );
}
