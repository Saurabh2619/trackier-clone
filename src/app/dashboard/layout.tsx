import type { Metadata } from "next";
import { Suspense } from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { UserChip } from "@/components/dashboard/UserName";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | Trackier Dashboard" },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell min-h-screen bg-[#eef2fa] lg:flex">
      <Sidebar
        user={
          <Suspense fallback={<span className="size-9 animate-pulse rounded-full bg-brand-50" />}>
            <UserChip />
          </Suspense>
        }
      />
      <main id="main" className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
