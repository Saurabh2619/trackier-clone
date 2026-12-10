/* eslint-disable @next/next/no-img-element */
import { Logo } from "@/components/Logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-navy p-12 text-white lg:flex">
        <Logo className="h-[26px] brightness-0 invert" />
        <div>
          <h2 className="max-w-lg text-5xl font-bold leading-tight text-sky">
            Your partner programs, <span className="text-mint">one dashboard.</span>
          </h2>
          <p className="mt-4 max-w-md text-lg text-white/70">
            Track clicks, conversions and payouts for every campaign and affiliate in real time.
          </p>
        </div>
        <img
          src="/assets/home/hero-fox-dashboard.avif"
          alt=""
          className="pointer-events-none -mb-12 w-full max-w-xl self-end"
        />
      </aside>
      <main id="main" className="flex items-center justify-center bg-[#f7f8fc] px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo className="h-[24px]" />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
