"use client";

import { Check, Link2, Share2 } from "lucide-react";
import { useEffect, useState } from "react";

/** Copy-link plus LinkedIn / X share links, and the phone's own share sheet where available. */
export function ShareButtons({ title }: { title: string }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [native, setNative] = useState(false);

  useEffect(() => {
    // Read the real address after mount so it works on localhost and on Vercel alike.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUrl(window.location.href.split("#")[0]);
    setNative(typeof navigator.share === "function");
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const t = Object.assign(document.createElement("textarea"), { value: url });
      document.body.append(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const btn =
    "inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 bg-white px-4 text-sm font-semibold text-ink transition hover:border-brand-500 hover:text-brand-600";
  const enc = encodeURIComponent;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold text-ink-soft">Share:</span>
      <button type="button" onClick={copy} className={btn}>
        {copied ? <Check className="size-4 text-forest" aria-hidden /> : <Link2 className="size-4" aria-hidden />}
        {copied ? "Copied!" : "Copy link"}
      </button>
      <a
        className={btn}
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>
      <a
        className={btn}
        href={`https://x.com/intent/post?text=${enc(title)}&url=${enc(url)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        X
      </a>
      {native && (
        <button type="button" onClick={() => navigator.share({ title, url }).catch(() => {})} className={btn}>
          <Share2 className="size-4" aria-hidden /> More
        </button>
      )}
      <span role="status" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
