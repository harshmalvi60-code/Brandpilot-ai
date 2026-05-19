"use client";

// A wordmark marquee for social proof. Names are illustrative — replace
// with real customer logos in /public/logos when available.

const BRANDS = [
  "Lumevera",
  "Northwild",
  "Atelier Skin",
  "Saachi & Co.",
  "Briar Coffee",
  "Forager Goods",
  "Stoneform",
  "Halcyon",
  "Maker House",
  "Westline",
  "Pebble & Bough",
  "Indigo Hill",
];

export function TrustedBy() {
  return (
    <section className="py-14 border-y border-ink-100 bg-ink-50/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center text-[11.5px] uppercase tracking-[0.16em] text-ink-400 font-semibold">
          Trusted by D2C founders shipping fast
        </div>
        <div className="mt-7 marquee">
          <div className="marquee-inner">
            {BRANDS.map((b) => (
              <span
                key={b}
                className="font-heading text-[20px] tracking-tight text-ink-400 hover:text-ink-700 transition"
              >
                {b}
              </span>
            ))}
          </div>
          <div className="marquee-inner" aria-hidden>
            {BRANDS.map((b) => (
              <span
                key={`${b}-2`}
                className="font-heading text-[20px] tracking-tight text-ink-400"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
