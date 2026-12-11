import Link from "next/link";

export function Logo({ className = "h-[30px]" }: { className?: string }) {
  return (
    <Link href="/" className="flex min-w-0 items-center" aria-label="Trackier home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/common/trackier-logo.avif" alt="Trackier" width={300} height={37} className={`${className} w-auto`} />
    </Link>
  );
}
