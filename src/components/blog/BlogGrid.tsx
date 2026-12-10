"use client";

import { useState } from "react";
import type { Post } from "@/data/blog";
import { BlogCard } from "./BlogParts";

/** "Blogs" heading with a working search box over the post grid. */
export function BlogGrid({ posts }: { posts: Post[] }) {
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const shown = needle
    ? posts.filter((p) => `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(needle))
    : posts;

  return (
    <>
      <div className="flex flex-col gap-4 border-b border-ink/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-4xl font-bold text-ink">Blogs</h1>
        <form role="search" onSubmit={(e) => e.preventDefault()} className="flex gap-2">
          <label htmlFor="blog-search" className="sr-only">
            Search blogs
          </label>
          <input
            id="blog-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search..."
            className="w-56 rounded-[3px] border border-ink/25 px-3 py-2 text-sm outline-none focus:border-[#f2446e]"
          />
          <button
            type="submit"
            className="rounded-[3px] border border-[#f2446e] px-4 py-2 text-sm text-[#f2446e] transition hover:bg-[#f2446e] hover:text-white"
          >
            Search
          </button>
        </form>
      </div>

      {shown.length ? (
        <ul className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <li key={p.slug}>
              <BlogCard post={p} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-16 text-center text-ink-soft" role="status">
          No posts match “{q}”.
        </p>
      )}
    </>
  );
}
