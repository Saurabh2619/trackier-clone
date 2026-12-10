import {
  BarChart3,
  Banknote,
  Building2,
  Cloud,
  Coins,
  CreditCard,
  FileText,
  Layers,
  Megaphone,
  Network,
  Plane,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type NavLink = {
  label: string;
  /** Leave out to show the item as plain, unclickable text. */
  href?: string;
  description?: string;
  icon?: LucideIcon;
};

/* ------------------------------------------------------------------ */
/* Platform features (Essential Suite) -> /platform/[slug]             */
/* ------------------------------------------------------------------ */

export type Feature = {
  slug: string;
  name: string;
  icon: LucideIcon;
  short: string;
  headline: string;
  intro: string;
  points: { title: string; text: string }[];
};

export const features: Feature[] = [
  {
    slug: "marketing-analytics",
    name: "Marketing Analytics",
    icon: BarChart3,
    short: "Real-time insight into every partner, click and conversion.",
    headline: "See what every partner is really worth",
    intro:
      "Get real-time insight into partner performance: KPIs, historical trends and audience data in one place, so you can decide where the next dollar goes.",
    points: [
      { title: "Real-Time Tracking", text: "Build dashboards around the parameters you care about: customer segment, location, device and more." },
      { title: "Flexible Reporting", text: "Cohort analysis, global goal tracking and caps, shaped to the way your business reports." },
      { title: "QR & Coupon Code Tracking", text: "Generate unique coupons and smart-link powered QR codes for secure partner campaigns." },
      { title: "Hourly Reports", text: "Watch ROI and spend move hour by hour instead of waiting for the end of the day." },
    ],
  },
  {
    slug: "automated-invoicing",
    name: "Automated Invoicing",
    icon: FileText,
    short: "Payout rules, invoices and multi-currency payments on autopilot.",
    headline: "Pay partners on time, every time",
    intro:
      "Set payout rules once and let Trackier generate invoices, apply commissions and process payments through your preferred providers.",
    points: [
      { title: "Cost ETL", text: "Spot the touchpoints that drain the most budget and tune them for better outcomes." },
      { title: "Scaling Payouts", text: "Reward top-performing publishers with payout models that grow with their results." },
      { title: "Delegated Payment Processing", text: "Stay tax compliant, avoid delays and hand off payments safely." },
      { title: "Multi-Currency Payouts", text: "Pay affiliates worldwide while handling localization and compliance automatically." },
    ],
  },
  {
    slug: "campaign-management",
    name: "Campaign Management",
    icon: Megaphone,
    short: "Launch, target and optimize campaigns from one place.",
    headline: "Launch campaigns in minutes, not sprints",
    intro:
      "Manage, analyze and optimize every campaign from a central workspace with templates, bulk actions and CSV-based targeting.",
    points: [
      { title: "Campaign Wizards", text: "Guided setup and pre-built templates get a new campaign live without a developer." },
      { title: "Allowed Traffic Channels", text: "Decide exactly which traffic sources can run each offer." },
      { title: "Bulk Targeting", text: "Apply changes across many campaigns at once and save hours of manual work." },
      { title: "Caps & Pacing", text: "Control budgets and conversion caps per partner, per offer or per geo." },
    ],
  },
  {
    slug: "marketing-automation",
    name: "Marketing Automation",
    icon: Workflow,
    short: "Workflows, smart links and link testing that run themselves.",
    headline: "An automation for everything",
    intro:
      "Connect your tools, route traffic intelligently and let rules handle the repetitive work: thresholds, payout schedules and alerts.",
    points: [
      { title: "Automated Workflows", text: "Chain conditions and actions, and schedule them for the right moment." },
      { title: "Smart Links & Deep Links", text: "Send each user to the best offer for their device, geo and OS." },
      { title: "Offer Checker & Link Test", text: "Validate offers and test links before a broken redirect costs you money." },
      { title: "Partner Alerts", text: "Notify partners automatically about new offers, payout changes and caps." },
    ],
  },
  {
    slug: "fraud-prevention",
    name: "Fraud Prevention",
    icon: ShieldCheck,
    short: "Block bots, fake leads and invalid traffic before you pay for them.",
    headline: "Protect your budget from fraud",
    intro:
      "End-to-end protection across the funnel: detect click fraud, geo fraud and invalid traffic in real time, and keep only the conversions that are real.",
    points: [
      { title: "Protect Your Budget", text: "Filter invalid clicks, bot traffic and fraudulent sources as they happen." },
      { title: "Validate Your Traffic", text: "Set fraud rules per campaign and per partner." },
      { title: "Click-Level Reports", text: "Trace every suspicious conversion back to its source, IP and device." },
      { title: "Industry-Leading Protection", text: "Detection technology trusted by brands and networks worldwide." },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Industries (Built for You) -> /solutions/[slug]                     */
/* ------------------------------------------------------------------ */

export type Industry = {
  slug: string;
  name: string;
  icon: LucideIcon;
  card: string;
  headline: string;
  intro: string;
  challenges: string[];
  benefits: { title: string; text: string }[];
};

export const industries: Industry[] = [
  {
    slug: "ecommerce",
    name: "E-Commerce",
    icon: ShoppingBag,
    card: "700+ seamless integrations with media networks, traffic sources and partner platforms to grow your affiliate reach.",
    headline: "Affiliate marketing software for e-commerce brands",
    intro: "Turn coupon sites, cashback apps, influencers and content partners into a measurable sales channel.",
    challenges: ["Coupon leakage and last-click disputes", "Hundreds of partners with different payout terms", "Returns and cancellations that skew commissions"],
    benefits: [
      { title: "Coupon code attribution", text: "Credit sales to the right partner even without a click." },
      { title: "Order-level validation", text: "Approve or reject conversions after returns are known." },
      { title: "Plug-and-play stores", text: "Connect Shopify, WooCommerce, Magento and more in minutes." },
    ],
  },
  {
    slug: "fintech",
    name: "Fintech",
    icon: CreditCard,
    card: "Secure your affiliate campaigns from fraud by finding the right channels, publishers and geos with click-level reports.",
    headline: "Partner marketing for fintech, built for compliance",
    intro: "Acquire verified users for wallets, lending, trading and insurance products without paying for fake sign-ups.",
    challenges: ["High fraud pressure on sign-up and KYC events", "Multi-step funnels (install, register, KYC, deposit)", "Strict data and compliance rules"],
    benefits: [
      { title: "Multi-event payouts", text: "Pay on KYC, first deposit or any funnel event you define." },
      { title: "Fraud shields", text: "Block duplicate devices, proxies and suspicious IPs automatically." },
      { title: "Secure by design", text: "Role-based access and audit trails for regulated teams." },
    ],
  },
  {
    slug: "banking",
    name: "Banking",
    icon: Building2,
    card: "Real-time reporting and custom dashboards to promote banking services to your highest-converting audiences.",
    headline: "Grow card, loan and account sign-ups through partners",
    intro: "Run partner programs for credit cards, loans and savings accounts with clean attribution and real-time reporting.",
    challenges: ["Long approval cycles before a lead is billable", "Many DSAs, aggregators and affiliates", "Need for transparent, auditable payouts"],
    benefits: [
      { title: "Lead-to-approval tracking", text: "Follow each lead through to approval and pay only on outcomes." },
      { title: "Custom dashboards", text: "Give product, risk and marketing teams the view they need." },
      { title: "Partner portal", text: "A branded portal where partners see offers, links and earnings." },
    ],
  },
  {
    slug: "travel",
    name: "Travel",
    icon: Plane,
    card: "Increase bookings with easy campaign creation, fraud prevention, flexible payouts and coupon codes.",
    headline: "Fill more seats and rooms with partner marketing",
    intro: "Work with travel blogs, metasearch, loyalty and cashback partners, and pay only for completed bookings.",
    challenges: ["Cancellations long after the click", "Seasonal demand and changing commissions", "Bookings spread across web and app"],
    benefits: [
      { title: "Booking validation", text: "Adjust commissions automatically for cancellations and changes." },
      { title: "Seasonal payouts", text: "Schedule payout boosts for peak seasons and flash sales." },
      { title: "Cross-device journeys", text: "Connect research on mobile with bookings on desktop." },
    ],
  },
  {
    slug: "media-and-networks",
    name: "Media & Networks",
    icon: Network,
    card: "Create and manage campaigns, and onboard affiliates, partners and publishers easily.",
    headline: "Performance marketing software for ad networks",
    intro: "Run advertisers and publishers on one platform with smart routing, caps and automated billing on both sides.",
    challenges: ["Thousands of offers and publishers to match", "Margin control between advertiser and publisher payouts", "Fast-moving traffic quality issues"],
    benefits: [
      { title: "Smart link routing", text: "Send every click to the offer most likely to convert." },
      { title: "Two-sided billing", text: "Invoice advertisers and pay publishers from the same data." },
      { title: "White-label platform", text: "Your brand, your domain, your partner experience." },
    ],
  },
  {
    slug: "saas",
    name: "SaaS",
    icon: Cloud,
    card: "Streamline subscription acquisition with campaign tracking, flexible commissions and performance reporting.",
    headline: "Affiliate and referral programs for SaaS",
    intro: "Reward partners for trials, paid plans and renewals, with commission models that match subscription revenue.",
    challenges: ["Recurring revenue needs recurring commissions", "Long trial-to-paid journeys", "Resellers, affiliates and customer referrals in one program"],
    benefits: [
      { title: "Recurring commissions", text: "Pay a share of every renewal, or cap it after N months." },
      { title: "Trial-to-paid tracking", text: "Attribute upgrades to the partner who brought the trial." },
      { title: "API-first", text: "Post conversions from your billing system through the API." },
    ],
  },
];

export const products: NavLink[] = [
  { label: "Performance Marketing Software", href: "/performance-marketing-software", icon: Sparkles, description: "Run, scale and automate performance campaigns." },
  { label: "Affiliate Tracking Software", icon: Layers, description: "Accurate, cookieless affiliate tracking." },
  { label: "Partner Ecosystem", icon: Coins, description: "Integrations and partners around Trackier." },
];

export const resources: NavLink[] = [
  { label: "Blog", href: "/blogs" },
  { label: "Glossary" },
  { label: "Case Studies" },
  { label: "E-Books and Guides" },
  { label: "Industry Reports" },
  { label: "Product Updates" },
  { label: "Knowledge Base" },
];

export const company: NavLink[] = [
  { label: "Who We Are", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Request a Demo", href: "/request-demo" },
  { label: "Careers", href: "/career" },
  { label: "Newsroom", href: "/newsroom" },
];

/* ------------------------------------------------------------------ */
/* Home page                                                           */
/* ------------------------------------------------------------------ */

/** Customer logos taken from trackier.com (public/assets/logos). */
export const clientLogos = [
  ["01.png", "Arata"], ["02.png", "Daily Objects"], ["03.png", "Exmox"], ["04.png", "Pepperfry"], ["05.png", "Shriram Finance"],
  ["06.png", "StarzPlay"], ["07.png", "vCommission"], ["08.png", "Exness"], ["09.avif", "OLX"], ["10.avif", "Zee Media"],
  ["11.webp", "RBL Bank"], ["12.webp", "Unstop"], ["13.webp", "Delta Exchange"], ["14.webp", "Bigtrunk"], ["15.webp", "Freakins"],
  ["16.webp", "Medilab"], ["17.webp", "Krishna's Herbal & Ayurveda"], ["18.webp", "Bacca Bucci"], ["19.webp", "Swiss Beauty"],
  ["20.webp", "Digital Rocket"], ["21.webp", "Herody"], ["22.png", "Neeman's"], ["23.png", "Revlinker"], ["24.png", "Happy Easy Go"],
].map(([file, name]) => ({ src: `/assets/logos/${file}`, name }));

export const featureTabs = [
  {
    id: "campaigns",
    img: "/assets/home/tab-campaign.svg",
    label: "Campaign Management",
    text: "Campaign management lets you manage, analyze and optimize every campaign from one central platform. Use pre-built templates, bulk actions and CSV-based targeting to launch faster and spend less time on setup.",
    items: features[2].points.slice(0, 3),
  },
  {
    id: "analytics",
    img: "/assets/home/tab-analytics.svg",
    label: "Marketing Analytics",
    text: "Get real-time insight into partner performance. Track the KPIs that matter, compare against historical data and refine your targeting with reports built around your business.",
    items: features[0].points.slice(0, 3),
  },
  {
    id: "payouts",
    img: "/assets/home/tab-payout.svg",
    label: "Automated Payout",
    text: "Streamline your payout process with automated invoicing. Define payout rules, connect your payment providers and manage every partner payment from a single dashboard.",
    items: features[1].points.slice(0, 3),
  },
  {
    id: "automation",
    img: "/assets/home/tab-automation.svg",
    label: "Easy Automation",
    text: "Streamline your marketing operations with integrations that connect all your essential tools in one place, from smart traffic routing to automated billing.",
    items: features[3].points.slice(0, 3),
  },
  {
    id: "fraud",
    img: "/assets/home/tab-fraud.svg",
    label: "Fraud Detection",
    text: "Gain end-to-end protection across the entire marketing funnel. AI-based detection catches click fraud, geo fraud and invalid traffic before it eats into your budget.",
    items: [features[4].points[0], features[4].points[1], features[4].points[3]],
  },
];

/** Testimonials as published on trackier.com. `avatar` exists for the six used on product pages. */
export type Testimonial = { quote: string; name: string; title: string; avatar?: string };
export const testimonials: Testimonial[] = [
  { quote: "I am very much satisfied. The CSM goes above and beyond. We work with many other networks that use Trackier, and the support we receive is exceptional. I would give Trackier a 10 on 10.", name: "Rachit Chugh", title: "Senior Operations Manager, Cuelinks", avatar: "Rachit-Chugh" },
  { quote: "I would rate Trackier a solid 10. The primary reasons for my strong recommendation include its robust features, excellent support from the team, and the measurable impact it has had on our marketing efforts.", name: "Vijay Tiwari", title: "Business Head, JioCoupons", avatar: "Vijay-Tiwari" },
  { quote: "The only constant about our Industry is that it changes every day, & that brings new challenges with new days. You expect your tech stack to be ready for changes demanded in every day’s operations, and here Trackier never fails to amaze.", name: "Rohit Arora", title: "VP – Mobile, Xapads Media", avatar: "Rohit-Arora" },
  { quote: "It was a wise decision for us when we chose Trackier for our tracking solutions because in the last year they have been a wonderful solution for us with very nice support, and very much helpful in additional support requests.", name: "Surendra Tiwari", title: "Founder & CEO, Refpay Media", avatar: "refpay" },
  { quote: "Tracking user-journey became a breeze for Wakefit ever since they started using Trackier. Trackier’s multiple pixel options allowed them to choose the right one for different campaigns.", name: "Pradeep Sadu", title: "Head of Growth, Wakefit", avatar: "wakefit" },
  { quote: "The best part is that Trackier’s single platform meets every GrabOn need from maintaining campaign-related documentation, including purchase, request, and insertion orders, to memorandums of understanding.", name: "Sahil Singhani", title: "VP Affiliate Marketing, GrabOn", avatar: "grabon" },
  { quote: "Trackier enabled Exness to streamline affiliate tracking across traffic sources with flexible macros, seamless integration, and improved partner support.", name: "Yana Ivanova", title: "Affiliate Marketing Lead, Exness" },
  { quote: "In performance marketing, speed and precision decide who scales. Trackier’s automation and real-time optimization doubled our ROAS and saved hours of manual work so we could focus on growth.", name: "Siddharth Sehra", title: "Founder & CEO, Performance Launchpad" },
  { quote: "When running cross continent campaigns, visibility and speed are everything. Trackier gave us centralized tracking, automated onboarding, and real-time reporting to manage 1000+ campaigns with twice the efficiency.", name: "Ajay Choudhary", title: "Founder & CEO, Nomadz Digital & Innovation" },
  { quote: "If you want marketing efficiency and scale, Trackier delivers. With real-time tracking, accurate attribution, and faster optimization, we’ve seen over 25% growth in conversions.", name: "Himanshi Arora", title: "BD & Operations Manager, Affilsoft Pvt. Ltd." },
  { quote: "Trackier made managing multiple campaigns seamless with accurate tracking and smooth integrations. We achieved 2x revenue growth and tracked 238,000+ clicks without added complexity.", name: "Ankit Agnihotri", title: "Sr. Delivery Executive, Optiminastic" },
  { quote: "No other platform matches Trackier’s innovation. Real-time attribution, fraud detection, and smooth integrations helped us reach milestones like 98% profit growth and over 1M conversions in a quarter.", name: "Ashok Nain", title: "Founder & CEO, ADZ Junction Media" },
  { quote: "With automated workflows, real-time optimization, and fraud prevention, Trackier helped us scale faster while improving traffic quality, boosting conversions by 35% in a week without extra spend.", name: "Anurag Srivastava", title: "Chief Business Officer, Affnads" },
  { quote: "Switching to Trackier gave us real-time tracking, automation, and seamless integrations, cutting manual work by half and improving efficiency and campaign performance.", name: "Sravya Rasamsetty", title: "Manager – Delivery Operations, Profuse Services" },
  { quote: "Trackier gave us the control and scalability to handle complex campaigns. Real-time tracking, fraud filters, and payout automation made us faster, more reliable, and ready for growth.", name: "Rohit Jain", title: "Co-Founder & Director, AdzCircle Media" },
  { quote: "Trackier brought clarity across campaigns, cut fraud, and improved advertiser relationships. We now run more campaigns with fewer errors and stronger results.", name: "Mohd Shafer Khan", title: "Founder, Neticor Media" },
];

export const ratings = [
  { score: "4.7", outOf: "5", site: "G2" },
  { score: "4.3", outOf: "5", site: "Capterra" },
  { score: "8", outOf: "10", site: "TrustRadius" },
];

export const g2Badges = [
  { src: "/assets/badges/g2-easiest-setup.webp", name: "Easiest Setup" },
  { src: "/assets/badges/g2-best-roi.webp", name: "Best Est. ROI" },
  { src: "/assets/badges/g2-fastest-implementation.webp", name: "Fastest Implementation" },
  { src: "/assets/badges/g2-high-performer.webp", name: "High Performer Asia Pacific" },
];

export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  { q: "What is a performance marketing platform?", a: "Compared to traditional advertising, performance marketing facilitates the measuring of results, efficiently. This enables advertisers to know the real value that they get from their ad spend. With a performance marketing platform, advertisers can target specific audience segments and monitor their campaigns in real time." },
  { q: "What are some examples of performance marketing?", a: "Performance marketing is where users pay based on the performance of a campaign. For instance, users might get charged each time a consumer clicks on a particular ad (which is referred to as pay-per-click) or each time they make a sale. In a nutshell, performance marketing is the complete reverse of the conventional style of marketing and much more cost-effective as well, especially when managed through a partnership marketing platform." },
  { q: "How does Trackier help improve campaign performance?", a: "Trackier offers a sophisticated attribution model to provide our users with the real picture on the effectiveness of the marketing channel they are using. Trackier’s platform enables users to identify which touchpoints are the major ones and will help them effectively decide how to allocate available funds and, thus, achieve the highest possible ROI." },
  { q: "How does Trackier help manage affiliate marketing programs?", a: "Trackier offers better and advanced affiliate management solutions, such as real-time tracking, automated payouts, and top-of-the-line anti-fraud software. As a comprehensive partnership marketing platform, our solution also assists users in managing their affiliate programs and optimizing their sales revenue." },
  { q: "Can Trackier help with cross-device tracking?", a: "Trackier uses more sophisticated tracking methods that enable you to track user behaviors across multiple devices and geos. As a robust partnership marketing platform, this enables you to gain a comprehensive view of the overall customer journey." },
];

/* ------------------------------------------------------------------ */
/* Performance marketing software page                                 */
/* ------------------------------------------------------------------ */

export const pmsBlocks = [
  { title: "Nurture the Relationship With Your Partners", img: "/assets/pms/tab-1.png", icon: Megaphone, text: "Send out targeted alerts about campaign metrics and payout rates using a performance marketing platform. Encourage referrals to keep your network growing. Share branded creatives with your affiliates as and when they ask for them, powered by intelligent tracking software and automation built for performance marketing." },
  { title: "Fire up the grid with automations", img: "/assets/pms/tab-2.png", icon: Workflow, text: "Once your campaign is up and running, another set of challenges might come your way: how to set a threshold for conversion rate, clear monthly or weekly payouts without hassling with calculators, track KPIs and monitor campaign metrics in real time. But you needn’t worry! Trackier has an automation for everything!" },
  { title: "Become data powered", img: "/assets/pms/tab-3.avif", icon: BarChart3, text: "If time is money, then data is the mint. Use performance marketing automation and customizable reporting features to draw real-time traffic records as per key parameters, e.g., customer segments, location, device, etc. Get an overview of campaign performance in each digital marketing channel to find out what’s working (and what isn’t)." },
  { title: "Protect your interests with Fraud Shields", img: "/assets/pms/tab-4.avif", icon: ShieldCheck, text: "Trackier’s fraud prevention tool sifts through the traffic/conversions brought by your partners to separate the usual suspects from the organic audience. Enrich your fraud shields with as many features as you need, receive real-time feedback, and let us handle all the rest." },
  { title: "Improve your Customer Retention rate", img: "/assets/pms/tab-5.png", icon: Banknote, text: "Try different sets of integrations, onboard new affiliates, or schedule hundreds of custom campaigns as part of seamless campaign management. Take help from Trackier’s dedicated client success manager to explore all the possibilities at your fingertips." },
];

export const pmsCards = [
  { title: "Robust API & Integrations", text: "Connect seamlessly with CRMs, ad networks, and analytics tools.", img: "/assets/pms/card-api.avif" },
  { title: "Multi Touch Attribution", text: "Track the full customer journey and assign credit where it’s due.", img: "/assets/pms/card-mta.gif" },
  { title: "Coupon Code Engine", text: "Launch, manage, and track promo codes with ease.", img: "/assets/pms/card-coupon.avif" },
  { title: "Smart Link Routing", text: "Auto-redirect users to top-performing offers based on device, GEO & OS.", img: "/assets/pms/card-smartlink.avif" },
  { title: "Multi-Currency Payouts", text: "Automate affiliate payments globally, manage compliance and localization with ease.", img: "/assets/pms/card-currency.avif" },
  { title: "Pixel & Postback Management", text: "Ensure precise event tracking across all digital channels and platforms using a performance marketing platform.", img: "/assets/pms/card-pixel.avif" },
];

export const pmsSlides = [
  { title: "Automate solutions and have a transparent process", text: "Get complete and transparent statistics and develop a thriving partnership marketing channel. With Trackier, you can automate the transfer of order data, data analytics, payouts and more using robust tracking software for performance marketing.", img: "/assets/pms/slide-automate.svg" },
  { title: "Reach your audience", text: "Harness every digital channel. Clients are everywhere, and they are definitely on the partner sites, which include personal travel blogs, Instagram accounts, YouTube channels and more. Limit automation to the channels you choose.", img: "/assets/pms/slide-reach.svg" },
  { title: "Protect yourself against fraud and fraudsters", text: "Trackier’s progressive anti-fraud system automatically detects violations of various levels, so that brands don’t worry about their reputation while operating through partners.", img: "/assets/pms/slide-fraud.svg" },
  { title: "Pay for marketing that works", text: "We follow the CPA model to get you the best ROI so you only pay for results. Drive your affiliates to get results by making commissions result-oriented, powered by reliable performance tracking.", img: "/assets/pms/slide-pay.svg" },
];

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */

export const pricingFeatures = [
  { title: "Improved Conversions & Smarter Tracking", text: "Trackier’s affiliate tracking software ensures every click and conversion is attributed correctly, giving full visibility into campaign performance and boosting ROI." },
  { title: "Real-time Analysis, Hourly Reports", text: "Get hourly reports with insights on ROI and spend. Perfect for high-volume campaigns on performance marketing software." },
  { title: "Easy Campaign Setup", text: "Create, start, and run campaigns in minutes with no dev help. Trackier simplifies workflows for fast-moving affiliate marketing management." },
  { title: "Tools That Partners Will Love", text: "Give affiliates custom payout, real-time stats, and a branded portal. Our affiliate management software helps you build strong, performance-driven relationships." },
  { title: "Plug & Play Integrations", text: "Link with analytics tools, eComm platforms, CRMs, and ad networks. It’s the most integration-friendly affiliate marketing software for your stack." },
  { title: "Time-Saving Automation", text: "Set guidelines for traffic routing, fraud filters, payouts, and caps. Trackier operates during the time you sleep." },
  { title: "Advanced Fraud Prevention", text: "Secure your ad spend automatically by preventing fake leads, blocking suspicious IPs, and flagging bots. All from one affiliate tracking tool." },
  { title: "Measurable Marketing Analytics", text: "Segment data by partner, device, campaign, or geo. Use actual performance insights to support your strategies." },
  { title: "Invoice Automation", text: "Handle global payouts in multiple currencies. Our affiliate marketing software automates invoices, commissions, and due dates for error-free finance ops." },
  { title: "Detailed User Control", text: "Control user roles and permissions with enterprise-grade access. Perfect for agencies using affiliate tracking software across multiple clients or verticals." },
  { title: "Modules Tailored to Your Requirements", text: "Trackier grows with you with tools for multi-vertical setups, influencer tracking, and mobile attribution." },
  { title: "White-Label & Custom Branding", text: "Offer affiliates an easy brand experience. With Trackier’s white-label features, your affiliate marketing platform looks entirely like your own." },
];

export const pricingFaqs: Faq[] = [
  { q: "Is Trackier suitable for agencies managing multiple clients?", a: "Definitely. Trackier’s Agency and Enterprise plans have features such as multi-client support, user roles, white-label portals, and campaign grouping. It’s the perfect affiliate marketing software for agencies managing several brands." },
  { q: "Can I switch plans at any time?", a: "Yes, you can upgrade or downgrade your affiliate tracking software plan anytime as your performance marketing needs evolve." },
  { q: "Is there a free trial?", a: "Absolutely. Start with a free trial of our affiliate marketing software to explore all features before you commit." },
  { q: "What integrations are available?", a: "Trackier integrates with over 100+ ad networks, CRMs, analytics platforms, and more, making it one of the most flexible affiliate tracking tools in the industry." },
  { q: "How does the multi-touch attribution model work?", a: "Trackier’s performance marketing tool uses a multi-touch attribution model to credit every valuable touchpoint across the user journey, giving smarter, data-backed insights." },
];

export const trialFaqs: Faq[] = [
  { q: "What features are included in the Trackier free trial?", a: "Our free trial gives you full access to Trackier’s performance marketing software, including affiliate tracking, real-time reporting, fraud prevention and your complete partner marketing setup." },
  { q: "Do I need a credit card to start my free trial?", a: "No, you don’t! Our free trial comes with no credit card required, so you can explore the platform risk-free. Simply sign up, and you’ll be onboarded quickly with full access to all core features." },
  { q: "How long is the Trackier free trial valid for?", a: "The free trial lasts for 30 days, giving you ample time to experience the full power of our affiliate and performance marketing software. You’ll be able to test key functions like campaign tracking, payouts and reporting." },
  { q: "Can I get help during the trial period?", a: "Absolutely, our dedicated customer support team is available to assist you throughout the trial. You’ll also have access to onboarding resources and tutorials to ensure a smooth start." },
  { q: "What happens after the free trial ends?", a: "When your trial ends you can pick the plan that fits your program. Your campaigns, partners and data stay in place, so you continue exactly where you left off." },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const leaders = [
  { name: "Faizan Ayubi", role: "Co-Founder & CEO", photo: "/assets/about/faizan.png", quote: "At Trackier, data ethics and privacy are at the core of our DNA. We are committed to ensuring that our technology upholds the highest security and compliance standards." },
  { name: "Udit Verma", role: "Co-Founder & CMO", photo: "/assets/about/udit.png", quote: "Understanding the customer is our priority. We focus on their needs rather than competitors’ moves, ensuring we build an AdTech platform that truly delivers." },
  { name: "Mukul Kaushik", role: "Chief Revenue Officer", photo: "/assets/about/mukul.png", quote: "Trackier is not just about selling software—we are dedicated to enabling affiliate marketing success. Our mission has always been to simplify complex processes for our customers." },
  { name: "Abhay Chauhan", role: "Chief Technology Officer", photo: "/assets/about/abhay.avif", quote: "At Trackier, technology is built with purpose. We focus on creating systems that are secure, stable, and easy to use, so our customers can scale with confidence." },
];

export const aboutNumbers = [
  { value: "100+", label: "Employees" },
  { value: "500+", label: "Partners" },
  { value: "1500+", label: "Customers" },
  { value: "10 Billion Clicks", label: "Processed Daily" },
  { value: "300+", label: "API Integrations" },
  { value: "20+", label: "Countries" },
];

export const growingTabs = [
  { title: "Careers at Trackier", text: "We foster a culture of innovation and collaboration, where every team member has the opportunity to grow, take on new challenges, and contribute to meaningful projects. We encourage learning and professional development, ensuring that each individual thrives in an environment that values expertise and dedication." },
  { title: "Social Responsibility", text: "We actively engage in initiatives that have a positive impact on the communities around us. Our focus extends beyond business success—we contribute to causes that align with our values, supporting education, sustainability, and social welfare programs." },
  { title: "Leadership Summit", text: "Each year, our leadership team gathers to strategize and strengthen collaboration. The Summit acts as a platform to enhance leadership skills, foster a culture of continuous learning, and reinforce our commitment to teamwork and excellence." },
];

export const whyChoose = [
  "A customer-first approach to innovation and success",
  "End-to-end attribution tracking with real-time insights",
  "Secure and privacy-compliant infrastructure",
  "Seamless API integrations for a connected ecosystem",
  "Smart marketing solutions designed for performance",
];

export const milestones = [
  { year: "2016", icon: "2016", title: "2016: The Vision – Trackier is Born", text: "Three college friends founded Trackier to bridge the gap between marketers and data-driven decision-making, setting the foundation for a cutting-edge partner marketing solution." },
  { year: "2017", icon: "2017", title: "2017: The Beginning – Our First Customer", text: "Trackier’s journey began with our first customer, validating our vision and driving our mission to create solutions that empower marketers with precision and efficiency." },
  { year: "2018", icon: "2018", title: "2018: Taking the Stage – Entering Global Markets", text: "We participated in AdTech, our first international industry event, expanding our network and establishing Trackier as a trusted name in performance marketing technology." },
  { year: "2019", icon: "2019", title: "2019: The $1M ARR Breakthrough", text: "Reaching $1M ARR proved our platform’s value, reinforcing our commitment to innovation, growth, and delivering impactful solutions to marketers worldwide." },
  { year: "2020-21", icon: "2021", title: "2020-21: Strengthening Our Core – Product Innovation", text: "We enhanced our platform with new features, automation tools, and smarter tracking, empowering marketers with better insights and improved campaign performance." },
  { year: "2022", icon: "2022", title: "2022: Going Global – Expanding to the US & Singapore", text: "To support our growing international customer base, we made our first global hire and established entities in the United States and Singapore." },
  { year: "2023", icon: "2023", title: "2023: Building for the Future – Dubai Expansion & Apptrove Launch", text: "We launched an entity in Dubai and introduced Apptrove, a mobile marketing platform designed to streamline app performance tracking." },
  { year: "2024", icon: "2024", title: "2024: Innovation & Growth – Launching Affnook & Scaling to $5.5M ARR", text: "We launched Affnook, our iGaming platform, and surpassed $5.5M ARR, strengthening our leadership in performance marketing technology." },
  { year: "2025", icon: "2025", title: "2025: Aiming Higher – The Road to $9M ARR", text: "With a projected $9M ARR, we continue innovating and developing smart solutions that empower marketers worldwide." },
];

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contact = {
  phone: "080 6218 0910",
  email: "support@trackier.com",
  offices: [
    { label: "Registered office", address: "B1/H3 Ground Floor, Mathura Road, Badarpur, New Delhi 110044, India" },
    { label: "Noida office", address: "9th Floor, Add India Tower, Sector 125, Noida 201303, India" },
    { label: "USA", address: "8 The Green, Ste 6848, Dover, Delaware 19901, USA" },
  ],
  socials: [
    { label: "LinkedIn" },
    { label: "X" },
    { label: "Instagram" },
    { label: "YouTube" },
    { label: "Facebook" },
  ],
};
