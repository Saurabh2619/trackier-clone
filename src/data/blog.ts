// Blog posts. Titles and banners follow trackier.com/blog; the article text is written for this project.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  date: string; // display date
  iso: string; // machine date for <time>
  img: string;
  category: string;
  readMinutes: number;
  excerpt: string;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "challenges-of-marketing-attribution",
    title: "Challenges of Marketing Attribution: 8 Problems Skewing Your ROI (and How to Fix Them)",
    date: "December 4, 2026",
    iso: "2026-12-04",
    img: "/assets/blog/marketing-attribution.avif",
    category: "Attribution",
    readMinutes: 7,
    excerpt:
      "A buyer rarely takes a straight path to purchase. They watch a creator review, tap a coupon link on mobile and finally buy on a laptop after a reminder email. Every channel claims the sale. Here is why attribution breaks, and how to fix it.",
    body: [
      { type: "p", text: "Modern journeys cross devices, apps and partners. When every platform reports the same conversion as its own, your dashboards add up to more sales than you actually made, and budget follows the loudest report instead of the real driver." },
      { type: "h2", text: "1. Cross-device journeys" },
      { type: "p", text: "A click on a phone and a purchase on a laptop look like two different people unless you stitch them together. Use first-party identifiers (logged-in IDs, hashed emails) and server-side postbacks so a single user is counted once." },
      { type: "h2", text: "2. Duplicate claims across partners" },
      { type: "p", text: "Coupon sites, cashback apps and influencers often touch the same order. Without a de-duplication rule, you pay commission two or three times. Decide up front which touchpoint wins, and enforce it in your tracking platform rather than in a spreadsheet after the fact." },
      { type: "h2", text: "3. Cookie loss and privacy changes" },
      { type: "p", text: "Browser restrictions shorten cookie life and block third-party cookies entirely. Cookieless tracking with S2S (server-to-server) postbacks keeps measurement working without relying on the browser." },
      { type: "h2", text: "4. Siloed, incomplete data" },
      { type: "p", text: "Ad networks, affiliate platforms and your CRM each hold one piece of the story. Pipe conversions back into one source of truth so every partner is judged on the same numbers." },
      { type: "h2", text: "5–8. The quieter problems" },
      { type: "ul", items: [
        "Last-click bias that ignores the partners who started the journey.",
        "Delayed conversions (subscriptions, loans) that land after the attribution window closes.",
        "Fraudulent clicks and installs that inflate partner performance.",
        "Inconsistent naming of campaigns and sources, which makes reports impossible to compare.",
      ] },
      { type: "h2", text: "How to fix it" },
      { type: "p", text: "Start with clean data: consistent UTM and sub-ID conventions, server-side tracking and automated fraud checks. Then pick an attribution model that matches your sales cycle (first touch for awareness partners, last touch for closers, or a weighted model in between) and review it every quarter." },
      { type: "quote", text: "Attribution is not about crowning one channel. It is about paying every partner fairly for the value they really created." },
    ],
  },
  {
    slug: "influencer-contract",
    title: "9 Clauses Every Brand Needs In An Influencer Contract",
    date: "December 1, 2026",
    iso: "2026-12-01",
    img: "/assets/blog/influencer-contract.avif",
    category: "Influencer Marketing",
    readMinutes: 6,
    excerpt:
      "Find a creator, agree a fee, ship the product, wait for the post. Simple, until the content is late, off-brand or deleted. A clear contract protects both sides. These are the nine clauses we would never skip.",
    body: [
      { type: "p", text: "Influencer partnerships move fast, which is exactly why the paperwork matters. A short, clear agreement prevents most disputes before they start." },
      { type: "h2", text: "The nine clauses" },
      { type: "ul", items: [
        "Scope of work: number of posts, formats, platforms and posting dates.",
        "Approval process: who reviews drafts and how many revision rounds are included.",
        "Payment terms: flat fee, CPA commission or a hybrid, plus when each part is paid.",
        "Tracking: the unique link or promo code the creator must use, so results are measurable.",
        "Usage rights: whether the brand can reuse the content in ads, and for how long.",
        "Exclusivity: competitor brands the creator agrees not to promote during the campaign.",
        "Disclosure: clear #ad or paid-partnership labels to meet advertising rules.",
        "Performance clauses: bonuses for hitting targets, or remedies if content is removed early.",
        "Termination: how either side can exit, and what happens to unpublished content.",
      ] },
      { type: "h2", text: "Make results measurable" },
      { type: "p", text: "Give every creator their own tracking link and code. When clicks, conversions and payouts are recorded automatically, performance bonuses become a formula instead of a negotiation." },
    ],
  },
  {
    slug: "cpc-partner-marketing",
    title: "CPC Partner Marketing: A Smarter Approach to Driving Profitable Partner Growth",
    date: "November 23, 2026",
    iso: "2026-11-23",
    img: "/assets/blog/cpc-partner-marketing.avif",
    category: "Partner Marketing",
    readMinutes: 5,
    excerpt:
      "In CPC partner marketing you pay partners for every eligible click they send. It gives partners predictable earnings and gives you a fast way to test new traffic. The catch: clicks are only valuable if they are real.",
    body: [
      { type: "p", text: "Cost per click (CPC) is one of the oldest payout models, and it is having a comeback in partner programs that want to reward reach as well as sales." },
      { type: "h2", text: "When CPC makes sense" },
      { type: "ul", items: [
        "Launching a new offer and you need traffic quickly to learn what converts.",
        "Working with content partners whose audiences research before they buy.",
        "Running brand-awareness pushes where the sale happens much later.",
      ] },
      { type: "h2", text: "Protecting your budget" },
      { type: "p", text: "Because you pay before a sale, click quality is everything. Cap daily clicks per partner, filter bots and duplicate IPs in real time, and compare each partner's conversion rate against the program average." },
      { type: "h2", text: "Blend models as partners prove themselves" },
      { type: "p", text: "Many programs start new partners on CPC, then move the best performers to CPA or revenue share. Partners earn more as quality improves, and you pay for outcomes once you have the data to trust them." },
    ],
  },
  {
    slug: "influencer-tracking-platforms",
    title: "Influencer Tracking Platforms: How to Monitor Creators, Detect Fraud and Measure ROI",
    date: "November 6, 2026",
    iso: "2026-11-06",
    img: "/assets/blog/influencer-tracking.avif",
    category: "Influencer Marketing",
    readMinutes: 6,
    excerpt:
      "Likes and views are not revenue. Influencer tracking platforms connect creator activity to clicks, conversions and payouts, flag suspicious traffic, and show which partnerships deserve a bigger budget.",
    body: [
      { type: "p", text: "As creator budgets grow, finance teams want the same proof they get from paid media. A tracking platform turns influencer marketing from a gut-feel channel into a measurable one." },
      { type: "h2", text: "What to track" },
      { type: "ul", items: [
        "Clicks and unique visitors from each creator link.",
        "Conversions and revenue, including sales that happen days later.",
        "Promo-code redemptions, for audiences that never click.",
        "Cost per acquisition against the creator's fee.",
      ] },
      { type: "h2", text: "Spotting fake engagement" },
      { type: "p", text: "Sudden spikes of clicks from one region, very short sessions, or conversions with identical device fingerprints are warning signs. Automated rules can hold payouts until traffic is reviewed." },
      { type: "h2", text: "Turning data into decisions" },
      { type: "p", text: "Rank creators by profit, not reach. Renew and scale the ones who drive sales efficiently, and renegotiate or pause the rest." },
    ],
  },
  {
    slug: "customer-lifecycle-journey",
    title: "Customer Lifecycle Journey: How to Map It and Improve Conversions",
    date: "October 30, 2026",
    iso: "2026-10-30",
    img: "/assets/blog/customer-journey.avif",
    category: "Growth",
    readMinutes: 5,
    excerpt:
      "Customers discover, compare and buy across many sessions and channels. Mapping the lifecycle shows where they stall, and which partners help them move forward.",
    body: [
      { type: "p", text: "A lifecycle map is a simple picture of the stages a customer passes through, from first hearing about you to becoming a repeat buyer and advocate." },
      { type: "h2", text: "The five stages" },
      { type: "ul", items: [
        "Awareness: content creators, display and social partners introduce the brand.",
        "Consideration: reviews, comparison sites and webinars answer questions.",
        "Conversion: coupons, cashback and retargeting close the sale.",
        "Retention: onboarding emails and loyalty offers bring customers back.",
        "Advocacy: referral programs reward happy customers for sharing.",
      ] },
      { type: "h2", text: "Find the leaks" },
      { type: "p", text: "Look at drop-off between each stage. A high click rate but a low sign-up rate points to a landing-page problem, not a partner problem. Fix the stage, then scale the traffic." },
    ],
  },
  {
    slug: "direct-channel",
    title: "Direct Channel 2026: Examples, Advantages, and Disadvantages",
    date: "October 23, 2026",
    iso: "2026-10-23",
    img: "/assets/blog/direct-channel.avif",
    category: "Strategy",
    readMinutes: 4,
    excerpt:
      "Direct channels let brands sell straight to customers, without intermediaries. They offer control and margin, but they also mean owning every part of the experience.",
    body: [
      { type: "p", text: "A direct channel is any route where the brand sells to the customer itself: its own website, app, stores or sales team." },
      { type: "h2", text: "Examples" },
      { type: "ul", items: [
        "D2C websites and mobile apps.",
        "Brand-owned retail stores.",
        "Inside sales teams and subscription programs.",
      ] },
      { type: "h2", text: "Advantages" },
      { type: "ul", items: [
        "Higher margins with no reseller cut.",
        "Full ownership of customer data and the relationship.",
        "Faster feedback on products and pricing.",
      ] },
      { type: "h2", text: "Disadvantages" },
      { type: "ul", items: [
        "You pay to acquire every customer yourself.",
        "Logistics, support and returns are all on you.",
        "Reach is limited compared with established marketplaces.",
      ] },
      { type: "p", text: "Most brands combine both: direct channels for margin and data, partners and affiliates for reach. Tracking both in one place shows what each really contributes." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
