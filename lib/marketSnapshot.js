// lib/marketSnapshot.js
//
// Manually updated — see the README section on the Live Market Snapshot
// for the recommended monthly cadence. Edit the stats below and bump
// `updatedAt` (first business day of the month); the Hero card displays
// "Updated <Month Year>" automatically so the freshness is always honest
// even between updates.
export const marketSnapshot = {
  updatedAt: "2026-09-01", // ISO date — ideally the 1st of the month
  stats: [
    { label: "Median Price", value: "$440,000" },
    { label: "Avg Days on Market", value: "32 Days" },
    { label: "Market Activity", value: "High Demand" },
  ],
};
