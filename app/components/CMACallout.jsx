"use client";
// app/components/CMACallout.jsx
// Embedded inline in blog posts. Two paths: try the interactive estimator on
// the homepage, or ask for a verified CMA, which tags the lead with the
// article it came from and drops the visitor into the Contact form.
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { prefillLead } from "@/lib/leadPrefill";

export default function CMACallout() {
  const pathname = usePathname();
  const router = useRouter();

  const requestCma = () => {
    prefillLead({
      subject: "Free CMA request (from blog)",
      source: "blog-cta",
      message: `I read ${pathname || "your blog"} and would like a free, verified CMA.\n\nProperty address: `,
    });
    router.push("/#contact");
  };

  return (
    <div className="corner-marks not-prose my-10 border border-muted/20 bg-surface p-8 text-center">
      <h3 className="font-display text-xl font-bold text-foreground mb-2">
        What&apos;s Your Home Actually Worth?
      </h3>
      <p className="text-muted text-sm mb-6">
        Run a real comparative market analysis using recent neighborhood
        sales — not a generic algorithm.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={requestCma}
          className="inline-flex items-center gap-2 px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-background bg-reef hover:opacity-90 transition-opacity"
        >
          Get My Free CMA
        </button>
        <Link
          href="/#cma"
          className="inline-flex items-center gap-2 px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-foreground border border-muted/30 hover:border-reef transition-colors"
        >
          Try the Estimator
        </Link>
      </div>
    </div>
  );
}
