// app/components/ShareButtons.jsx
"use client";

import { useState } from "react";
import { Check, Link2, Mail } from "lucide-react";

const pillClass =
  "inline-flex items-center gap-1.5 border border-muted/20 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-muted transition-colors hover:border-reef/50 hover:text-reef";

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
      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
        Share
      </span>
      <button type="button" onClick={handleCopy} className={pillClass}>
        {copied ? (
          <Check className="h-3.5 w-3.5" />
        ) : (
          <Link2 className="h-3.5 w-3.5" />
        )}
        {copied ? "Copied" : "Copy Link"}
      </button>
      <a href={xHref} target="_blank" rel="noopener noreferrer" className={pillClass}>
        Share on X
      </a>
      <a href={fbHref} target="_blank" rel="noopener noreferrer" className={pillClass}>
        Facebook
      </a>
      <a href={mailHref} className={pillClass}>
        <Mail className="h-3.5 w-3.5" />
        Email
      </a>
    </div>
  );
}
