// Mock AI output for the demo brand. When wiring the real AI:
//   1. Replace getMockAnalysis() with an API call that returns the same shape.
//   2. The dashboard components consume this shape directly — no other changes needed.

export type AnalysisPayload = ReturnType<typeof getMockAnalysis>;

export function getMockAnalysis(url: string = "lumevera.co") {
  const cleanUrl = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  // The fake brand we're "analyzing" — designed to feel like a real D2C skincare brand
  return {
    meta: {
      url: cleanUrl,
      brandName: deriveBrandName(cleanUrl),
      category: "Skincare · Clean Beauty",
      scannedAt: new Date().toISOString(),
      pages: 14,
      products: 23,
      ageMonths: 18,
    },
    scores: {
      brand: 72,
      opportunity: 86,
      conversion: 58,
      trust: 64,
      retention: 49,
      content: 67,
    },
    headlineInsight: {
      title: "Your hero section is selling the product, not the transformation.",
      detail:
        "Visitors land on a feature-list (\"hyaluronic acid · vegan · cruelty-free\") instead of an outcome. We project a 22–34% lift in homepage CTR by re-anchoring the H1 around the visible result your customer wants in 14 days.",
      impact: "+22–34% homepage CTR",
      effort: "Low · 1 day",
    },
    headlineImprovement: {
      title: "Add a 14-day before/after slider above the fold.",
      detail:
        "Skincare conversion at your AOV (₹1,499) is gated by proof. A real-customer slider in the hero converts at 2.1× the rate of static product imagery in your category benchmark set.",
      tag: "Quick win",
    },

    // ───────────────────────── Full report (locked in teaser) ─────────────────────────

    websiteAudit: {
      summary:
        "Site loads cleanly but leaks intent at three critical junctions. Mobile experience trails desktop by a wide margin — and 71% of your traffic is mobile.",
      checks: [
        { label: "Mobile speed (LCP)", status: "warn", value: "3.4s", target: "< 2.5s" },
        { label: "Desktop speed (LCP)", status: "ok", value: "1.9s", target: "< 2.5s" },
        { label: "Trust signals above fold", status: "warn", value: "Missing reviews + UGC", target: "≥ 2 visible" },
        { label: "Sticky add-to-cart (mobile)", status: "fail", value: "Not present", target: "Present" },
        { label: "Product schema / rich results", status: "ok", value: "Implemented", target: "Implemented" },
        { label: "Cart abandonment recovery", status: "fail", value: "No flow detected", target: "≥ 3-step flow" },
        { label: "Checkout fields", status: "warn", value: "11 fields", target: "≤ 7 fields" },
        { label: "Returning visitor personalization", status: "fail", value: "None", target: "Hero/PDP variant" },
      ],
    },

    conversionAudit: {
      heroFunnel: [
        { stage: "Landing", value: 10000, dropPct: 0 },
        { stage: "Product view", value: 4200, dropPct: 58 },
        { stage: "Add to cart", value: 690, dropPct: 84 },
        { stage: "Checkout start", value: 380, dropPct: 45 },
        { stage: "Purchase", value: 142, dropPct: 63 },
      ],
      friction: [
        {
          where: "Product page",
          issue: "Variants live below the fold on mobile",
          fix: "Promote size/shade selector into the hero block — eliminates the most common scroll-and-bounce pattern.",
          impact: "+9% PDP → ATC",
        },
        {
          where: "Checkout",
          issue: "Coupon field invites comparison shopping",
          fix: "Hide coupon behind 'Have a code?' link. Auto-apply incoming campaign codes via URL.",
          impact: "+6% checkout completion",
        },
        {
          where: "Cart",
          issue: "No urgency or social proof",
          fix: "Add live 'X people bought in last hour' + 30-min reservation timer.",
          impact: "+4% cart → checkout",
        },
        {
          where: "Mobile nav",
          issue: "Search is buried under a hamburger",
          fix: "Surface a persistent search bar — 38% of mobile sessions start with search intent.",
          impact: "+11% engaged sessions",
        },
      ],
    },

    positioning: {
      currentPositioning: "Affordable clean-ingredient skincare for everyone.",
      problem:
        "'Affordable' + 'for everyone' is the most crowded white-space in Indian D2C beauty. You're competing with mama earth, Plum, and Minimalist on a pricing-and-trust axis you cannot win.",
      recommendedPositioning:
        "The 14-day visible-result skincare line for women in their late 20s navigating their first signs of stress-aging.",
      why: [
        "Specific outcome (visible result in 14 days) beats ingredient-list marketing 3:1 in performance creative.",
        "Demographic narrowing (late-20s, stress-aging) gives ad accounts an audience your competitors haven't claimed.",
        "Premium pricing becomes defensible — you're not the cheap option, you're the targeted one.",
      ],
      pillars: [
        { title: "Result-led", desc: "Every page leads with the visible change, not the formula." },
        { title: "Routine, not products", desc: "Sell the 14-day system, upsell individual SKUs." },
        { title: "Proof-heavy", desc: "Before/after, dermatologist credentials, real-customer footage everywhere." },
      ],
    },

    competitorIntel: [
      {
        name: "Minimalist",
        strength: "Owns ingredient-percentage transparency.",
        gap: "Cold and clinical — no emotional hook.",
        steal: "Borrow their 'Active %' badge format. Reframe it around outcomes instead of chemistry.",
        threat: 78,
      },
      {
        name: "Plum",
        strength: "Wide product range and offline distribution.",
        gap: "Brand identity is diffuse — no clear hero customer.",
        steal: "Their bundle architecture (kit + refill). Apply to your 14-day system.",
        threat: 64,
      },
      {
        name: "Foxtale",
        strength: "Trend-aware content + creator-led growth.",
        gap: "Thin on clinical credibility.",
        steal: "Their creator brief structure. Pair it with a dermatologist co-sign you have and they don't.",
        threat: 71,
      },
      {
        name: "Dot & Key",
        strength: "Aesthetic packaging + Gen-Z appeal.",
        gap: "Heavy discounting trains customers to wait.",
        steal: "Their texture-led product photography. Avoid their discounting trap entirely.",
        threat: 58,
      },
    ],

    brandVoice: {
      currentTone:
        "Slightly clinical, ingredient-forward, occasionally veers into ad-copy clichés ('glow', 'radiance').",
      recommendedTone: "Warm-clinical. Confident like a dermatologist friend. No fluff, no jargon.",
      do: [
        "Use specific numbers (14 days, 3 actives, 92% saw results)",
        "Speak in second person ('your skin', not 'the skin')",
        "Acknowledge the frustration before pitching the solution",
        "Use 'we' to introduce credentials, 'you' to describe outcomes",
      ],
      dont: [
        "Don't say 'glow' or 'radiance' — overused, meaningless",
        "Don't lead with ingredient lists — lead with the visible change",
        "Don't use 'we believe' — show with evidence",
        "Don't apologize ('finally', 'at last', 'we hope') — be direct",
      ],
      examples: [
        {
          before: "Glow naturally with our radiance-boosting vitamin C serum.",
          after:
            "Dull from late nights and city air? 12% L-ascorbic acid, visible in 14 days. Photographed, not Photoshopped.",
        },
        {
          before: "Discover our latest collection of clean beauty essentials.",
          after: "Three products. One routine. Built for skin in its late twenties.",
        },
        {
          before: "We believe in the power of nature.",
          after:
            "Our actives are sourced from labs, not folklore. Because your skin barrier doesn't care where the molecule grew.",
        },
      ],
    },

    adAngles: [
      {
        angle: "The 14-day photo proof",
        hook: "I photographed my face every day for 14 days. The serum from day 9 onward.",
        format: "UGC video, vertical, 28s",
        platform: "Meta + IG Reels",
        targets: "Stress-aging, women 26–34",
        score: 92,
      },
      {
        angle: "Versus the ₹4,000 imported version",
        hook: "I tested the ₹4,000 imported serum and ours side-by-side for 30 days.",
        format: "Split-screen comparison",
        platform: "Meta · YouTube Shorts",
        targets: "Premium-curious, 28–40",
        score: 88,
      },
      {
        angle: "Dermatologist explainer",
        hook: "Dr. ___ on why your 9-step routine is wrecking your skin barrier.",
        format: "Talking head, captioned",
        platform: "IG Reels · YouTube",
        targets: "Cold awareness, 25–45",
        score: 85,
      },
      {
        angle: "The morning-after-flight test",
        hook: "Red-eye flight. No sleep. One product. Here's hour 0 vs hour 24.",
        format: "Travel-style UGC",
        platform: "Meta · TikTok",
        targets: "Working professionals, 28–38",
        score: 81,
      },
      {
        angle: "The 'I don't usually post this' angle",
        hook: "I never show my bare face. But this is week 2 vs week 0.",
        format: "Confessional UGC",
        platform: "IG Reels",
        targets: "Female, 27–35, lurkers",
        score: 87,
      },
      {
        angle: "The pharmacist's verdict",
        hook: "I'm a pharmacist. Here's what I actually look for on a serum label.",
        format: "Authority POV",
        platform: "Meta · YouTube Shorts",
        targets: "Skeptical, 30+",
        score: 79,
      },
    ],

    contentIdeas: [
      {
        title: "POV: You finally throw out the 9 products and use 3",
        format: "Trending audio reel · 18s",
        viralityScore: 88,
        why: "Plays into the 'skinimalism' wave that's still rising on IG India.",
      },
      {
        title: "Things my dermatologist sister yelled at me for using",
        format: "Listicle reel · 32s",
        viralityScore: 91,
        why: "Shame-loop format. Negative POV gets 2.4× shares vs positive in beauty.",
      },
      {
        title: "I tried the routine of [tier-1 influencer]. 7 days later:",
        format: "Mimic-and-test · 45s",
        viralityScore: 84,
        why: "Tap an existing search wave without paying the influencer.",
      },
      {
        title: "Why your skincare stopped working after 25",
        format: "Educational explainer · 60s",
        viralityScore: 86,
        why: "Anchors the 'late-twenties skin shift' narrative your positioning needs.",
      },
      {
        title: "Skincare price-per-day comparison",
        format: "Spreadsheet-style reel · 24s",
        viralityScore: 79,
        why: "Justifies premium pricing visually. Saves and shares well.",
      },
      {
        title: "Reading your skincare labels with you (uncomfortable edition)",
        format: "Reaction-format · 38s",
        viralityScore: 82,
        why: "Plays into transparency trend. Strong save-rate signal.",
      },
    ],

    offers: {
      current: "Flat 20% off on first order. Free shipping above ₹999.",
      problem:
        "Generic discount trains your customer to expect 20% off — kills AOV and margins on repeats.",
      recommended: [
        {
          name: "The 14-day starter ritual",
          desc: "Bundle 3 SKUs at ₹1,799 (vs ₹2,397 individually). Sold as a system, not a discount.",
          impact: "+38% AOV on first order",
        },
        {
          name: "Free skin diagnosis on cart > ₹1,500",
          desc: "1-minute quiz emailed as a PDF report. Captures email + raises perceived value.",
          impact: "+12% AOV, 4× email opt-in",
        },
        {
          name: "Refill-and-save subscribe block",
          desc: "Auto-ship refills at 15% off. Anchor on 'never run out' not 'save 15%'.",
          impact: "+24% repeat purchase rate",
        },
      ],
    },

    upsells: [
      {
        trigger: "On product page (serum)",
        suggestion: "Pair this with our barrier-repair moisturizer",
        rationale: "78% of customers buying serum return within 21 days for a moisturizer. Capture intent in-session.",
        type: "Cross-sell",
      },
      {
        trigger: "On cart with 1 item",
        suggestion: "Make it a 14-day ritual — add 2 items, save ₹598",
        rationale: "Frames discount as system-completion, not price-cut.",
        type: "Bundle nudge",
      },
      {
        trigger: "Post-purchase thank-you page",
        suggestion: "Add 7-day starter strips at ₹199 (one-tap upsell)",
        rationale: "Highest-converting upsell window. Low-priced impulse complement.",
        type: "1-click upsell",
      },
      {
        trigger: "Email 14 days after first order",
        suggestion: "Time to refill — your starter is half-empty",
        rationale: "Calendar-aware. Frames refill as inevitable, not optional.",
        type: "Lifecycle upsell",
      },
    ],

    flows: [
      {
        name: "Welcome series",
        channel: "Email · 5 emails over 9 days",
        purpose: "Build credibility before second product purchase.",
        steps: [
          "Day 0 — The 14-day promise (founder note + how-to-use)",
          "Day 2 — Why your skin shifted in your late 20s (science explainer)",
          "Day 4 — Real customer journey (UGC carousel)",
          "Day 6 — The dermatologist behind the formula",
          "Day 9 — Your next ritual (curated cross-sell)",
        ],
        kpi: "≥ 38% open, ≥ 6% second-order rate",
      },
      {
        name: "Abandoned cart",
        channel: "Email + SMS · 3 touches",
        purpose: "Recover 18–24% of carts (industry: 8–11%).",
        steps: [
          "Hour 1 — Soft reminder, no discount, focus on outcome",
          "Hour 24 — Customer testimonial (UGC video)",
          "Hour 72 — Limited-time bundle upgrade (not discount)",
        ],
        kpi: "≥ 18% cart recovery rate",
      },
      {
        name: "Post-purchase",
        channel: "Email · 4 emails over 30 days",
        purpose: "Convert one-time buyers into 3+ order customers.",
        steps: [
          "Day 1 — Order confirmed + ritual instructions",
          "Day 5 — How to use (video) + skin journal template",
          "Day 14 — 'Take your day 14 photo' nudge → UGC ask",
          "Day 28 — Refill reminder + complementary product",
        ],
        kpi: "≥ 32% 60-day repeat rate",
      },
      {
        name: "Winback",
        channel: "Email + SMS · 2 touches",
        purpose: "Re-activate 60–90 day lapsed customers.",
        steps: [
          "Day 60 — 'We noticed you skipped a refill' (no discount)",
          "Day 75 — New product reveal + early access offer",
        ],
        kpi: "≥ 9% reactivation rate",
      },
    ],

    landingImprovements: [
      {
        section: "Hero",
        issue: "Generic 'clean beauty for everyone' headline",
        fix: "Lead with the 14-day visible-result promise + before/after slider",
        impact: "+22% homepage CTR",
        priority: "Critical",
      },
      {
        section: "Above-the-fold trust",
        issue: "No reviews, no press, no proof visible without scrolling",
        fix: "Add review count + average rating + 2 press logos in hero band",
        impact: "+8% engaged sessions",
        priority: "High",
      },
      {
        section: "Product cards",
        issue: "Show only product image — no outcome preview",
        fix: "Add 'visible in X days' badge + 1-line outcome under each card",
        impact: "+14% category → PDP",
        priority: "High",
      },
      {
        section: "PDP gallery",
        issue: "Only product-only photography, no customer use",
        fix: "Lead with UGC, follow with product shot. Reverse the current order.",
        impact: "+11% PDP → ATC",
        priority: "Medium",
      },
      {
        section: "PDP ingredient panel",
        issue: "Wall of text — customer skims and leaves",
        fix: "Re-design as collapsible cards with 'what it does for you' on top",
        impact: "+6% time-on-PDP",
        priority: "Medium",
      },
    ],

    trustBuilders: [
      {
        item: "Visible review count in hero ('Trusted by 8,400 customers')",
        status: "missing",
        why: "Single highest-leverage trust signal for sub-₹2K AOV beauty.",
      },
      {
        item: "Dermatologist co-sign with photo + credentials",
        status: "partial",
        why: "Currently buried in About page. Move to homepage and every PDP.",
      },
      {
        item: "Real-customer before/after gallery",
        status: "missing",
        why: "Category-defining proof. Even 6 verified cases will outperform 60 testimonials.",
      },
      {
        item: "Press logos / featured-in row",
        status: "missing",
        why: "Borrowed credibility — even regional press carries weight at this stage.",
      },
      {
        item: "Money-back / results guarantee",
        status: "missing",
        why: "Removes the last objection. Industry data: 1.4% claim rate, 18% conversion lift.",
      },
      {
        item: "Manufacturing transparency (where + how)",
        status: "missing",
        why: "Indian D2C beauty customers index high on this in 2024–25 surveys.",
      },
      {
        item: "Detailed FAQ on every PDP",
        status: "ok",
        why: "Well-executed already. Maintain.",
      },
    ],

    retention: [
      {
        play: "30-day 'ritual report' email",
        desc: "Auto-generate a personalized skin journal at day 30 using their order data. Triggers refill + cross-sell.",
        expectedLift: "+18% 90-day LTV",
      },
      {
        play: "Refill subscription with skip-not-cancel UX",
        desc: "Subscription with 1-tap pause replaces hard cancel. Industry data shows 47% lower churn.",
        expectedLift: "+24% repeat rate",
      },
      {
        play: "VIP tier at 3rd purchase",
        desc: "Auto-unlock early access + free annual skin consult at order #3. Creates a target to reach.",
        expectedLift: "+11% AOV in VIP cohort",
      },
      {
        play: "WhatsApp re-engagement",
        desc: "After day 21, opt-in customers get a personal WA check-in from your team (template-driven).",
        expectedLift: "+9% reactivation",
      },
      {
        play: "Referral with double-sided ritual",
        desc: "Refer-a-friend gives both sides a free travel-size, not a discount. Aligns with positioning.",
        expectedLift: "+6% acquisition at zero CAC",
      },
    ],

    roadmap: [
      {
        week: "Week 1",
        title: "Stop the bleed",
        items: [
          "Rewrite homepage H1 around the 14-day outcome",
          "Add review count + dermatologist co-sign to hero band",
          "Install sticky add-to-cart on mobile PDP",
          "Hide coupon field behind 'Have a code?' link",
        ],
      },
      {
        week: "Week 2",
        title: "Proof up",
        items: [
          "Shoot before/after slider with 6 existing customers",
          "Replace product-only PDP imagery with UGC-first",
          "Launch first 2 ad angles from the playbook",
          "Activate abandoned cart 3-step flow",
        ],
      },
      {
        week: "Week 3",
        title: "Bundle and lift",
        items: [
          "Launch the 14-day starter ritual bundle",
          "Add 1-click upsell on thank-you page",
          "Ship welcome series (5 emails)",
          "Run 2 viral content pieces from the content board",
        ],
      },
      {
        week: "Week 4",
        title: "Retention engine",
        items: [
          "Activate refill subscription flow with skip-UX",
          "Launch 30-day ritual report automation",
          "Set up VIP tier on third order",
          "Audit and report — measure each change against baseline",
        ],
      },
    ],
  };
}

function deriveBrandName(url: string) {
  const stem = url.split(".")[0] || "Your Brand";
  return stem.charAt(0).toUpperCase() + stem.slice(1);
}
