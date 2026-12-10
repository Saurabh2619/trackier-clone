"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  BarChart3,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { logout } from "@/app/auth-actions";

const groups = [
  { title: "Overview", links: [{ href: "/dashboard", label: "Dashboard", Icon: LayoutDashboard }] },
  {
    title: "Performance",
    links: [
      { href: "/dashboard/campaigns", label: "Campaigns", Icon: Megaphone },
      { href: "/dashboard/affiliates", label: "Affiliates", Icon: Users },
      { href: "/dashboard/reports", label: "Reports", Icon: BarChart3 },
    ],
  },
  { title: "Finance", links: [{ href: "/dashboard/payments", label: "Payments", Icon: Wallet }] },
];

function Nav({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  return (
    <nav aria-label="Dashboard" className="flex-1 space-y-6 overflow-y-auto">
      {groups.map((g) => (
        <div key={g.title}>
          <p className="mb-2 px-3 text-xs font-semibold tracking-wider text-ink/40 uppercase">{g.title}</p>
          <ul className="space-y-1">
            {g.links.map(({ href, label, Icon }) => {
              const active = href === "/dashboard" ? pathname === href : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-[15px] font-medium transition ${
                      active ? "bg-brand-600 text-white shadow-sm" : "text-ink-soft hover:bg-brand-50 hover:text-ink"
                    }`}
                  >
                    <Icon className="size-4.5" aria-hidden />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function Sidebar({ user }: { user: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const footer = (
    <div className="mt-4 space-y-3 border-t border-ink/10 pt-4">
      <div className="flex items-center gap-3 px-3">{user}</div>
      <form action={logout}>
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-[15px] font-medium text-ink-soft transition hover:bg-red-50 hover:text-red-700"
        >
          <LogOut className="size-4.5" aria-hidden />
          Log Out
        </button>
      </form>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between bg-white px-4 py-3 shadow-sm lg:hidden">
        <Logo className="h-[22px]" />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="grid size-10 place-items-center rounded-md text-ink hover:bg-brand-50"
        >
          <Menu className="size-5" />
        </button>
      </div>

      {open && <div className="fixed inset-0 z-40 bg-ink/40 lg:hidden" onClick={() => setOpen(false)} aria-hidden />}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-white p-4 shadow-xl transition-transform lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:translate-x-0 lg:shadow-none ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between px-3 pt-2">
          <Logo className="h-[22px]" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid size-9 place-items-center rounded-md text-ink hover:bg-brand-50 lg:hidden"
          >
            <X className="size-5" />
          </button>
        </div>
        <Nav pathname={pathname} onNavigate={() => setOpen(false)} />
        {footer}
      </aside>
    </>
  );
}
