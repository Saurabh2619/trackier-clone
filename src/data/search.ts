import { posts } from "./blog";
import { features, industries } from "./site";

export type SearchItem = { title: string; href: string; group: string; hint?: string };

/** Everything the Ctrl+K search can jump to. Built on the server; only this small list reaches the browser. */
export const searchIndex: SearchItem[] = [
  ...[
    ["Home", "/", "Partner marketing platform"],
    ["Pricing", "/pricing", "Plans and FAQs"],
    ["Performance Marketing Software", "/performance-marketing-software", "Run and scale campaigns"],
    ["About Us", "/about-us", "Who we are, leadership, numbers"],
    ["Contact Us", "/contact-us", "Offices and contact form"],
    ["Request a Demo", "/request-demo", "Book a walkthrough"],
    ["Free Trial", "/free-trial", "Start for free"],
    ["Careers", "/career", "Open positions and perks"],
    ["Newsroom", "/newsroom", "Events and press coverage"],
    ["Blog", "/blogs", "Articles and guides"],
    ["Login", "/login", "Log in to your dashboard"],
    ["Sign up", "/signup", "Create an account"],
    ["Dashboard", "/dashboard", "Campaigns, affiliates, reports"],
  ].map(([title, href, hint]) => ({ title, href, hint, group: "Pages" })),
  ...features.map((f) => ({ title: f.name, href: `/platform/${f.slug}`, hint: f.short, group: "Platform" })),
  ...industries.map((i) => ({ title: i.name, href: `/solutions/${i.slug}`, hint: "Solution", group: "Solutions" })),
  ...posts.map((p) => ({ title: p.title, href: `/blogs/${p.slug}`, hint: p.category, group: "Blog" })),
];
