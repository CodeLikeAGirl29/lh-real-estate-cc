// app/components/TableOfContents.jsx
"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Contents for a long article. `items` comes from the server (see
 * getHeadings in BlogPostClient.jsx), so the list is in the first paint;
 * this component only tracks which heading is on screen. Desktop gets a
 * slim rail (the parent makes it sticky); phones and tablets get a
 * collapsible "In this article" box above the text.
 */
export default function TableOfContents({ items = [], containerId }) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    const headings = Array.from(container.querySelectorAll("h2[id], h3[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [containerId]);

  if (items.length < 2) return null;

  const list = (onPick) => (
    <ul className="space-y-0.5 border-l border-foreground/10">
      {items.map((item) => {
        const active = activeId === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={onPick}
              aria-current={active ? "location" : undefined}
              className={`-ml-px block border-l-2 py-1.5 pr-2 text-[0.9375rem] leading-snug transition-colors ${
                item.level === 3 ? "pl-7 text-sm" : "pl-4"
              } ${
                active
                  ? "border-coral font-semibold text-foreground"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {/* Phones and tablets */}
      <details className="group rounded-xl bg-surface lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
          In this article
          <ChevronDown
            className="h-4 w-4 text-muted transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <nav aria-label="In this article" className="px-4 pb-4">
          {list((e) => e.currentTarget.closest("details")?.removeAttribute("open"))}
        </nav>
      </details>

      {/* Desktop rail */}
      <nav aria-label="On this page" className="hidden lg:block">
        <p className="mb-3 text-sm font-semibold text-foreground">On this page</p>
        {list()}
      </nav>
    </>
  );
}
