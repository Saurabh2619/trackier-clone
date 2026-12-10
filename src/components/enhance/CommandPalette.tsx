"use client";

import { ArrowRight, CornerDownLeft, FileText, LayoutGrid, Newspaper, Search, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { SearchItem } from "@/data/search";

export const OPEN_SEARCH_EVENT = "open-search";
export const openSearch = () => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT));

const groupIcon = { Pages: FileText, Platform: LayoutGrid, Solutions: Sparkles, Blog: Newspaper } as Record<string, typeof FileText>;

/** Every word typed must appear somewhere in the title, hint or group. Title matches rank first. */
function filter(items: SearchItem[], q: string) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return items;
  return items
    .map((it) => {
      const title = it.title.toLowerCase();
      const all = `${title} ${it.hint ?? ""} ${it.group}`.toLowerCase();
      if (!words.every((w) => all.includes(w))) return null;
      const score = (title.startsWith(words[0]) ? 0 : 2) + (words.every((w) => title.includes(w)) ? 0 : 1);
      return { it, score };
    })
    .filter((x): x is { it: SearchItem; score: number } => x !== null)
    .sort((a, b) => a.score - b.score)
    .map((x) => x.it);
}

/** Site search (Ctrl+K / Cmd+K or "/"), built on the native <dialog> for focus handling and Esc to close. */
export function CommandPalette({ items }: { items: SearchItem[] }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const id = useId();

  const results = useMemo(() => filter(items, q), [items, q]);

  useEffect(() => {
    const open = () => {
      const d = dialog.current;
      if (!d || d.open) return;
      setQ("");
      setActive(0);
      d.showModal();
      input.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest?.("input, textarea, select, [contenteditable]");
      if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH_EVENT, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SEARCH_EVENT, open);
    };
  }, []);

  const go = (item: SearchItem | undefined) => {
    if (!item) return;
    dialog.current?.close();
    router.push(item.href);
  };

  const move = (delta: number) => {
    if (!results.length) return;
    const next = (active + delta + results.length) % results.length;
    setActive(next);
    list.current?.querySelector(`[data-index="${next}"]`)?.scrollIntoView({ block: "nearest" });
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Search the site"
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      className="m-auto mt-[12vh] w-[min(640px,calc(100vw-2rem))] max-w-none overflow-hidden rounded-2xl bg-white p-0 text-ink shadow-2xl ring-1 ring-ink/10 backdrop:bg-navy/50 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center gap-3 border-b border-ink/10 px-4">
        <Search className="size-5 shrink-0 text-ink/40" aria-hidden />
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
            if (step) {
              e.preventDefault();
              move(step);
            } else if (e.key === "Enter") {
              e.preventDefault();
              go(results[active]);
            }
          }}
          placeholder="Search pages, platform features, blog posts…"
          role="combobox"
          aria-expanded="true"
          aria-controls={`${id}-list`}
          aria-activedescendant={results[active] ? `${id}-${active}` : undefined}
          aria-autocomplete="list"
          className="h-14 w-full bg-transparent text-base outline-none placeholder:text-ink/40"
        />
        <kbd className="hidden rounded border border-ink/15 px-1.5 py-0.5 text-xs text-ink/50 sm:block">Esc</kbd>
      </div>

      <ul ref={list} id={`${id}-list`} role="listbox" aria-label="Results" className="max-h-[55vh] overflow-y-auto p-2">
        {results.map((item, i) => {
          const header = item.group !== results[i - 1]?.group ? item.group : null;
          const Icon = groupIcon[item.group] ?? FileText;
          const selected = i === active;
          return (
            <li key={item.href} role="presentation">
              {header && (
                <p className="px-3 pt-3 pb-1.5 text-xs font-bold tracking-wider text-ink-soft uppercase" aria-hidden>
                  {header}
                </p>
              )}
              <div
                id={`${id}-${i}`}
                data-index={i}
                role="option"
                aria-selected={selected}
                onMouseMove={() => setActive(i)}
                onClick={() => go(item)}
                className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 ${selected ? "bg-brand-50" : ""}`}
              >
                <span className={`grid size-8 shrink-0 place-items-center rounded-md ${selected ? "bg-brand-500 text-white" : "bg-[#eef2fa] text-ink/60"}`}>
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{item.title}</span>
                  {item.hint && <span className="block truncate text-sm text-ink/50">{item.hint}</span>}
                </span>
                {selected ? <CornerDownLeft className="size-4 text-brand-500" aria-hidden /> : <ArrowRight className="size-4 text-ink/20" aria-hidden />}
              </div>
            </li>
          );
        })}
        {results.length === 0 && <li className="px-3 py-10 text-center text-ink/50">No results for “{q}”.</li>}
      </ul>

      <div className="flex items-center gap-4 border-t border-ink/10 bg-[#f7f9fd] px-4 py-2.5 text-xs text-ink/50">
        <span><kbd className="font-sans font-semibold">↑ ↓</kbd> to move</span>
        <span><kbd className="font-sans font-semibold">Enter</kbd> to open</span>
        <span className="ml-auto">{results.length} results</span>
      </div>
    </dialog>
  );
}
