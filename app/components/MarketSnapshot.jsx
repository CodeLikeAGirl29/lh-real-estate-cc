import { marketSnapshot } from "@/lib/marketSnapshot";

// Server component: reads lib/marketSnapshot.js, which is updated by hand
// monthly. The "Updated Month Year" stamp comes from `updatedAt`, so the
// card is always honest about how fresh the numbers are.
export default function MarketSnapshot() {
  const updated = new Date(`${marketSnapshot.updatedAt}T12:00:00`).toLocaleDateString(
    "en-US",
    { month: "long", year: "numeric" },
  );

  return (
    <section className="paper-section pt-20 pb-4" id="market-snapshot">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="corner-marks border border-ink/10 p-6 sm:p-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between mb-6">
            <h2 className="font-display text-2xl font-bold text-ink">
              Okaloosa County Market Snapshot
            </h2>
            <span className="font-mono text-xs uppercase tracking-widest text-ink/50">
              Updated {updated}
            </span>
          </div>
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {marketSnapshot.stats.map((s) => (
              <div key={s.label} className="border-l-2 border-gulf pl-4">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-ink/50">
                  {s.label}
                </dt>
                <dd className="mt-1 font-display text-3xl font-bold text-ink">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
