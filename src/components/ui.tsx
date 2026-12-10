import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1510px] px-5 sm:px-8 xl:px-[70px] ${className}`}>{children}</div>;
}

/** Look of an item that has no page: light grey text, normal cursor. */
export const INACTIVE = "cursor-default text-ink/40";

/** Drops hover effects and text colours, so an inactive item can't look clickable. */
function stripLinkStyles(className = "") {
  return className
    .split(" ")
    .filter((c) => !c.includes("hover:") && !/^text-(ink|white|black|navy|heading|brand|\[#)/.test(c))
    .join(" ");
}

/** Link that opens external URLs in a new tab and uses next/link for internal ones.
 *  Without an href it renders plain, unclickable text (hover styles dropped). */
export function SmartLink({ href, external, children, ...rest }: Omit<ComponentProps<"a">, "href"> & { href?: string; external?: boolean }) {
  if (!href) {
    const { className, "aria-label": label } = rest;
    return (
      <span
        className={`${stripLinkStyles(className)} ${INACTIVE}`}
        {...(label ? { role: "img", "aria-label": label } : {})}
      >
        {children}
      </span>
    );
  }
  const isExternal = external ?? /^https?:\/\//.test(href);
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

const variants = {
  primary: "bg-navy-btn text-white hover:bg-ink",
  secondary: "bg-white text-ink ring-[1.5px] ring-ink hover:bg-ink hover:text-white",
  slate: "bg-slate-btn text-white hover:bg-navy-btn",
  outlineLight: "text-white ring-[1.5px] ring-white hover:bg-white hover:text-navy",
  mint: "bg-mint text-ink hover:bg-[#1fc583]",
  light: "bg-white text-ink ring-1 ring-ink/10 shadow-sm hover:ring-ink/30",
  ghost: "text-white ring-1 ring-white/40 hover:bg-white/10",
};

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof variants;
  className?: string;
  children: ReactNode;
}) {
  return (
    <SmartLink
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-[5px] px-5 py-2.5 text-lg font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${variants[variant]} ${className}`}
    >
      {children}
    </SmartLink>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 ring-1 ring-brand-100 ${className}`}>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "center" | "left";
}) {
  const a = align === "center" ? "mx-auto text-center items-center" : "items-start";
  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${a}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">{title}</h2>
      {text && <p className="text-lg leading-relaxed text-ink-soft">{text}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-hero border-b border-ink/5">
      <Container className="flex flex-col items-center gap-6 py-20 text-center sm:py-24">
        {eyebrow && <Eyebrow className="animate-fade-up">{eyebrow}</Eyebrow>}
        <h1 className="animate-fade-up max-w-4xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">{title}</h1>
        {text && <p className="animate-fade-up max-w-2xl text-lg leading-relaxed text-ink-soft">{text}</p>}
        {children}
      </Container>
    </section>
  );
}
