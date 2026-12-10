// Newsroom and careers content. Newsroom headlines follow trackier.com/newsroom (shown as text only);
// job openings are sample roles for this project.

export const newsEvents = [
  { title: "Trackier and vCommission Webinar: Driving Festive Growth", date: "October 28, 2026", img: "/assets/news/vcommission-webinar.avif" },
  { title: "Trackier’s Spokesperson At ImageXX 2026", date: "June 8, 2026", img: "/assets/news/imagexx-2026.webp" },
  { title: "Trackier at ad:tech, New Delhi 2026: Powering the Future of Performance Marketing", date: "March 27, 2026", img: "/assets/news/adtech-2026.webp" },
  { title: "Trackier at India AI Impact Summit 2026: AI Innovation in Performance Marketing", date: "February 27, 2026", img: "/assets/news/ai-impact-summit.avif" },
  { title: "Trackier’s Global Events Lineup for 2026", date: "January 13, 2026", img: "/assets/news/events-2026.avif" },
  { title: "Team Trackier Exhibited at Affiliate World Asia 2025: A Great Experience in Bangkok", date: "December 10, 2025", img: "/assets/news/affiliate-world-asia.avif" },
  { title: "Trackier at the 12th Edition of the World Marketing Congress: A Celebration of Purpose-Driven Innovation", date: "November 25, 2025", img: "/assets/news/world-marketing-congress.avif" },
];

export const pressItems = [
  { kind: "Featured Article", title: "85% of Marketers Measure ROI, but Only 32% Track It Across Traditional and Digital Media", date: "Oct 22, 2026", logo: "/assets/press/ein.avif", outlet: "EIN News" },
  { kind: "News", title: "87% of Organizations Say Marketing Signals Are Unreliable or Inflated. Here’s What B2B Marketers Can Do About It", date: "Oct 12, 2026", logo: "/assets/press/presscenter.avif", outlet: "Press Center" },
  { kind: "News", title: "Trackier Expands Beyond Affiliate Tracking With Integrated Partner Payout and KYC Workflows", date: "Oct 8, 2026", logo: "/assets/press/issuewire.avif", outlet: "IssueWire" },
  { kind: "News", title: "Trackier Introduces MCP Integration to Bring Performance Marketing Workflows Into AI", date: "Sep 24, 2026", logo: null, outlet: "Press release" },
  { kind: "News", title: "Trackier Launches Flynq Integration to Measure Meta Comment-to-DM Campaign Performance", date: "Aug 24, 2026", logo: "/assets/press/openpr.svg", outlet: "openPR" },
  { kind: "News", title: "From Software Budgets to Intelligence Budgets: Why Businesses Need Better Cost Visibility", date: "Aug 12, 2026", logo: "/assets/press/digital-pulse.png", outlet: "CXO Digital Pulse" },
  { kind: "Featured Article", title: "AI-Ready Marketing Teams Will Need Better Data Discipline, Not Just Better Tools", date: "Aug 05, 2026", logo: "/assets/press/ai-journal.avif", outlet: "The AI Journal" },
  { kind: "News", title: "Friends First, Founders Next: How Friendship Built These Startups", date: "Aug 02, 2026", logo: "/assets/press/startuptalky.avif", outlet: "StartupTalky" },
  { kind: "News", title: "Agentic AI Will Reward Performance Marketing Teams With Stronger Data Foundations", date: "July 17, 2026", logo: "/assets/press/cxo.png", outlet: "CXO Today" },
  { kind: "News", title: "Branded Search Is Entering Its Accountability Era: Why Google Keyword Advertising Ruling Could Change Performance Marketing", date: "June 17, 2026", logo: "/assets/press/konexio.png", outlet: "Konexio" },
];

export const boilerplate =
  "Trackier helps marketers drive growth with powerful marketing analytics and automation. We’re your trusted partner for campaign management, providing the tools and insights you need to optimize performance and scale your efforts. Utilize flexible attribution models to understand the impact of each touchpoint, and benefit from real-time reporting to make informed decisions. Streamline your workflows with automated campaign creation and payout management. With Trackier, you’ll gain the control to improve marketing efficiency, increase conversions, and achieve your business objectives.";

export const careerValues = [
  { name: "Faizan Ayubi", role: "Co-Founder & CEO", photo: "/assets/careers/leader-faizan.avif", text: "A supportive team is the foundation of a successful company. At Trackier, we foster an environment where respect, collaboration, and growth come naturally." },
  { name: "Udit Verma", role: "Co-Founder & CMO", photo: "/assets/careers/leader-udit.avif", text: "Understanding ‘why’ before taking action helps us serve our customers better. We strive to anticipate their needs and deliver solutions that exceed expectations." },
  { name: "Mukul Kaushik", role: "Chief Revenue Officer", photo: "/assets/careers/leader-mukul.avif", text: "A growth mindset is essential in today’s fast paced world. We encourage our team to keep learning, adapting, and striving for excellence." },
  { name: "Abhay Chauhan", role: "Chief Technology Officer", photo: "/assets/careers/leader-abhay.avif", text: "Technology should make work easier, not complicated. At Trackier, we focus on building reliable systems that help teams work faster and smarter." },
];

export const perks = [
  { icon: "/assets/careers/perk-1.svg", text: "Hybrid work model with flexible hours" },
  { icon: "/assets/careers/perk-2.svg", text: "Culture of recognition and innovation" },
  { icon: "/assets/careers/perk-3.svg", text: "Professional development opportunities" },
  { icon: "/assets/careers/perk-4.svg", text: "Competitive compensation & benefits" },
  { icon: "/assets/careers/perk-5.svg", text: "Additional leave benefits and wellness initiatives" },
  { icon: "/assets/careers/perk-6.svg", text: "Inclusive and collaborative team structure" },
];

export const cultureText = [
  "At Trackier, we believe in the continuous growth of our employees, both professionally and personally, which is why we organize yearly Leadership Summits.",
  "Last year, our management team came together at a Leadership Summit to reflect, learn, and share insights on becoming better leaders, colleagues, and team members.",
  "The summit was a chance to discuss what it takes to lead with empathy, communicate effectively, and create an environment where everyone can thrive, and to turn those ideas into practical ways of supporting one another.",
  "At Trackier, leadership is about inspiring those around you to succeed. Together, we aim to build a future where every individual is empowered to contribute their best.",
];

export type Job = {
  id: string;
  title: string;
  team: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
  points: string[];
};

export const jobs: Job[] = [
  {
    id: "frontend-engineer",
    title: "Senior Frontend Engineer (React / Next.js)",
    team: "Engineering",
    location: "Noida · Hybrid",
    type: "Full-time",
    experience: "4–7 years",
    summary: "Build the dashboards thousands of marketers use every day to track campaigns, partners and payouts.",
    points: ["Own features end to end in React and TypeScript", "Turn complex reporting data into clear, fast UIs", "Work with design on a shared component system"],
  },
  {
    id: "backend-engineer",
    title: "Backend Engineer (Go)",
    team: "Engineering",
    location: "Noida · Hybrid",
    type: "Full-time",
    experience: "3–6 years",
    summary: "Scale the tracking pipeline that processes billions of clicks and conversions each month.",
    points: ["Design high-throughput, low-latency services", "Improve fraud-detection and attribution logic", "Own reliability, monitoring and on-call for your services"],
  },
  {
    id: "customer-success-manager",
    title: "Customer Success Manager",
    team: "Customer Success",
    location: "Noida · Hybrid",
    type: "Full-time",
    experience: "2–5 years",
    summary: "Help brands, agencies and networks get the most out of Trackier, from onboarding to renewal.",
    points: ["Onboard new accounts and set up their tracking", "Run regular performance reviews with clients", "Feed customer insight back to product teams"],
  },
  {
    id: "account-executive",
    title: "Account Executive, International Sales",
    team: "Sales",
    location: "Remote (UAE / Europe time zones)",
    type: "Full-time",
    experience: "3–6 years",
    summary: "Win new performance-marketing customers across global markets.",
    points: ["Run discovery calls and product demos", "Manage a pipeline from first meeting to signature", "Represent Trackier at industry events"],
  },
  {
    id: "content-marketer",
    title: "Content Marketing Specialist",
    team: "Marketing",
    location: "Noida · Hybrid",
    type: "Full-time",
    experience: "1–3 years",
    summary: "Write guides, blogs and case studies that help marketers run better partner programs.",
    points: ["Research and write long-form, SEO-friendly content", "Interview customers for case studies", "Repurpose content for social and email"],
  },
  {
    id: "qa-engineer",
    title: "Software Development Engineer in Test",
    team: "Engineering",
    location: "Noida · Hybrid",
    type: "Full-time",
    experience: "2–4 years",
    summary: "Keep releases fast and safe with automated testing across web, API and tracking flows.",
    points: ["Build and maintain automated test suites", "Test tracking and postback flows end to end", "Champion quality in every sprint"],
  },
];
