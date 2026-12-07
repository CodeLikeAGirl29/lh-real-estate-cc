// app/components/ShareButtons.jsx
"use client";

import { useState } from "react";
import { Check, Link2, Mail } from "lucide-react";
import { FaFacebook, FaXTwitter } from "react-icons/fa6";

const pillClass =
  "inline-flex min-h-10 items-center gap-2 rounded-full border border-foreground/15 px-4 text-sm font-medium text-foreground transition-colors hover:border-reef hover:text-reef";

export default function ShareButtons({ url, title }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — fail quietly.
    }
  };

  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    title,
  )}&url=${encodeURIComponent(url)}`;
  const fbHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    url,
  )}`;
  const mailHref = `mailto:?subject=${encodeURIComponent(
    title,
  )}&body=${encodeURIComponent(url)}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold text-muted">Share this guide</span>
      <button type="button" onClick={handleCopy} className={pillClass}>
        {copied ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Link2 className="h-4 w-4" aria-hidden="true" />
        )}
        <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
      </button>
      <a href={fbHref} target="_blank" rel="noopener noreferrer" className={pillClass}>
        <FaFacebook className="h-4 w-4" aria-hidden="true" />
        Facebook
      </a>
      <a href={xHref} target="_blank" rel="noopener noreferrer" className={pillClass}>
        <FaXTwitter className="h-3.5 w-3.5" aria-hidden="true" />
        Post on X
      </a>
      <a href={mailHref} className={pillClass}>
        <Mail className="h-4 w-4" aria-hidden="true" />
        Email
      </a>
    </div>
  );
}
