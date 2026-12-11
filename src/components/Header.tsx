"use client";

import { ChevronDown, Menu, Search, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { company, features, industries, products, resources, type NavLink } from "@/data/site";
import { openSearch } from "./enhance/CommandPalette";
import { Logo } from "./Logo";
import { ButtonLink, Container, SmartLink } from "./ui";

type MenuId = "platform" | "resources" | "company";

const platformColumns: { title: string; links: NavLink[] }[] = [
  { title: "Essential Suite", links: features.map((f) => ({ label: f.name, href: `/platform/${f.slug}`, icon: f.icon, description: f.short })) },
  { title: "Built for You", links: industries.map((i) => ({ label: i.name, href: `/solutions/${i.slug}`, icon: i.icon })) },
  { title: "Best in Class", links: products },
];

function MenuLink({ link, onNavigate }: { link: NavLink; onNavigate: () => void }) {
  const Icon = link.icon;
  const live = Boolean(link.href);
  return (
    <SmartLink
      href={link.href}
      onClick={onNavigate}
      className="group flex items-start gap-3 rounded-lg p-2 transition hover:bg-brand-50"
    >
      {Icon && (
        <span
          className={`grid size-8 shrink-0 place-items-center rounded-lg ring-1 ${
            live ? "bg-brand-50 text-brand-600 ring-brand-100 group-hover:bg-white" : "bg-ink/5 text-ink/30 ring-ink/10"
          }`}
        >
          <Icon className="size-4" aria-hidden />
        </span>
      )}
      <span>
        <span
          className={`flex items-center gap-1 text-sm font-semibold ${live ? "text-ink group-hover:text-brand-700" : "text-ink/40"}`}
        >
          {link.label}
        </span>
        {link.description && <span className={`mt-0.5 block text-xs leading-snug ${live ? "text-ink-soft" : "text-ink/35"}`}>{link.description}</span>}
      </span>
    </SmartLink>
  );
}

export function Header() {
  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  // The home page has a dark header that blends into the navy hero, like trackier.com.
  const dark = pathname === "/";
  const navText = dark ? "text-white" : "text-ink";

  const close = () => {
    setOpen(null);
    setMobileOpen(false);
  };

  // Hover to open (mouse only); a short delay lets the pointer cross the gap into the panel.
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPointer = useRef("");
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const hoverOpen = (id: MenuId | null, e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    cancelClose();
    setOpen(id);
  };
  const hoverLeave = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(null), 180);
  };

  // Close menus on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(null), setMobileOpen(false));
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    // Lock page scroll on <html>, not <body>: html has overflow-x: clip, so overflow on body would turn
    // body into its own scroll box and the sticky header would jump back to the top of the page.
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const trigger = (id: MenuId, label: string) => (
    <button
      type="button"
      aria-expanded={open === id}
      aria-controls={`menu-${id}`}
      onPointerDown={(e) => (lastPointer.current = e.pointerType)}
      onClick={() => {
        // A mouse user already opened it by hovering, so a click keeps it open; touch and keyboard toggle.
        setOpen(lastPointer.current === "mouse" ? id : open === id ? null : id);
        lastPointer.current = "";
      }}
      className={`flex items-center gap-1 px-4 py-2 text-lg font-medium transition hover:text-brand-600 ${open === id ? "text-brand-500" : navText}`}
    >
      {label}
      <ChevronDown className={`size-4 stroke-[3] transition ${open === id ? "rotate-180" : ""}`} aria-hidden />
    </button>
  );

  return (
    <header className={`sticky top-0 z-50 transition-shadow ${dark ? "bg-navy" : "bg-white"} ${scrolled ? "shadow-md shadow-ink/10" : ""}`}>
      <Container className="flex h-[83px] items-center justify-between gap-3 sm:gap-6">
        <Logo className={`h-[24px] ${dark ? "brightness-0 invert" : ""}`} />

        <nav
          ref={navRef}
          aria-label="Main"
          className="relative hidden lg:block"
          onPointerEnter={(e) => e.pointerType === "mouse" && cancelClose()}
          onPointerLeave={hoverLeave}
        >
          <ul className="flex items-center gap-2">
            <li onPointerEnter={(e) => hoverOpen("platform", e)}>{trigger("platform", "Platform")}</li>
            <li onPointerEnter={(e) => hoverOpen(null, e)}>
              <SmartLink href="/pricing" className={`px-4 py-2 text-lg font-medium hover:text-brand-500 ${navText}`}>
                Pricing
              </SmartLink>
            </li>
            <li className="relative" onPointerEnter={(e) => hoverOpen("resources", e)}>
              {trigger("resources", "Resources")}
              {open === "resources" && (
                <div id="menu-resources" className="absolute left-0 top-12 w-64 rounded-2xl bg-white p-3 shadow-xl ring-1 ring-ink/10">
                  {resources.map((l) => <MenuLink key={l.label} link={l} onNavigate={close} />)}
                </div>
              )}
            </li>
            <li className="relative" onPointerEnter={(e) => hoverOpen("company", e)}>
              {trigger("company", "Why Trackier")}
              {open === "company" && (
                <div id="menu-company" className="absolute left-0 top-12 w-64 rounded-2xl bg-white p-3 shadow-xl ring-1 ring-ink/10">
                  {company.map((l) => <MenuLink key={l.label} link={l} onNavigate={close} />)}
                </div>
              )}
            </li>
          </ul>

          {open === "platform" && (
            <div
              id="menu-platform"
              className="absolute left-1/2 top-12 grid w-[56rem] -translate-x-1/2 grid-cols-[1.3fr_1fr_1.1fr] gap-6 rounded-2xl bg-white p-6 shadow-xl ring-1 ring-ink/10"
            >
              {platformColumns.map((col) => (
                <div key={col.title}>
                  <p className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-ink-soft">{col.title}</p>
                  <div className="space-y-1">
                    {col.links.map((l) => <MenuLink key={l.label} link={l} onNavigate={close} />)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search the site (Ctrl+K)"
            title="Search (Ctrl+K)"
            className={`mr-2 flex items-center gap-2 rounded-full px-3 py-2 ring-1 transition ${
              dark ? "text-white ring-white/30 hover:bg-white/10" : "text-ink/70 ring-ink/15 hover:text-ink hover:ring-ink/30"
            }`}
          >
            <Search className="size-4" aria-hidden />
            <kbd className="hidden font-sans text-xs font-semibold xl:block">Ctrl K</kbd>
          </button>
          <SmartLink href="/login" className={`mr-3 text-lg font-semibold hover:underline ${navText}`}>
            Login
          </SmartLink>
          <ButtonLink href="/request-demo" className="px-3! py-2!">
            Request Demo
          </ButtonLink>
          <ButtonLink href="/free-trial" variant={dark ? "outlineLight" : "secondary"} className="ml-3 px-3! py-2!">
            Free Trial
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={openSearch}
          aria-label="Search the site"
          className={`ml-auto grid size-10 shrink-0 place-items-center rounded-lg ring-1 lg:hidden ${dark ? "text-white ring-white/30" : "ring-ink/10"}`}
        >
          <Search className="size-5" aria-hidden />
        </button>
        <button
          type="button"
          className={`grid size-10 shrink-0 place-items-center rounded-lg ring-1 lg:hidden ${dark ? "text-white ring-white/30" : "ring-ink/10"}`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[83px] overflow-y-auto border-t border-ink/10 bg-white lg:hidden">
          <Container className="space-y-6 py-6">
            {platformColumns.map((col) => (
              <details key={col.title} className="group" open={col.title === "Essential Suite"}>
                <summary className="flex cursor-pointer items-center justify-between py-2 text-base font-bold [&::-webkit-details-marker]:hidden">
                  {col.title}
                  <ChevronDown className="size-4 transition group-open:rotate-180" aria-hidden />
                </summary>
                <div className="mt-2 space-y-1">
                  {col.links.map((l) => <MenuLink key={l.label} link={l} onNavigate={close} />)}
                </div>
              </details>
            ))}
            <SmartLink href="/pricing" onClick={close} className="block py-2 text-base font-bold">
              Pricing
            </SmartLink>
            {[
              { title: "Resources", links: resources },
              { title: "Why Trackier", links: company },
            ].map((col) => (
              <details key={col.title} className="group">
                <summary className="flex cursor-pointer items-center justify-between py-2 text-base font-bold [&::-webkit-details-marker]:hidden">
                  {col.title}
                  <ChevronDown className="size-4 transition group-open:rotate-180" aria-hidden />
                </summary>
                <div className="mt-2 space-y-1">
                  {col.links.map((l) => <MenuLink key={l.label} link={l} onNavigate={close} />)}
                </div>
              </details>
            ))}
            <SmartLink href="/login" onClick={close} className="block py-2 text-base font-bold">
              Login
            </SmartLink>
            <div className="grid gap-3 border-t border-ink/10 pt-6 sm:grid-cols-2">
              <ButtonLink href="/free-trial" variant="secondary">Free Trial</ButtonLink>
              <ButtonLink href="/request-demo">Request Demo</ButtonLink>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
