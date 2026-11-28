// app/components/TableOfContents.jsx
"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";

export default function TableOfContents({ containerId }) {
  const [items, setItems] = useState([]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    const headings = Array.from(container.querySelectorAll("h2, h3"));

    setItems(
      headings.map((heading) => ({
        id: heading.id,
        text: heading.textContent ?? "",
        level: heading.tagName === "H2" ? 2 : 3,
      })),
    );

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

  return (
    <nav
      aria-label="Table of contents"
      className="corner-marks border border-muted/20 bg-surface p-6"
    >
      <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
        <List className="h-3.5 w-3.5" />
        On This Page
      </div>
      <ul className="mt-4 space-y-1 border-l border-muted/20">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`block border-l-2 py-1 text-sm transition-colors ${
                item.level === 3 ? "pl-8 text-[13px]" : "pl-4"
              } ${
                activeId === item.id
                  ? "border-reef font-semibold text-reef"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
