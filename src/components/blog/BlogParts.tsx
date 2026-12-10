/* eslint-disable @next/next/no-img-element -- static banners served as-is */
import Link from "next/link";
import type { Post } from "@/data/blog";
import { NewsletterForm } from "@/components/LeadForm";

export function BlogCard({ post }: { post: Post }) {
  return (
    <article className="group flex h-full flex-col rounded-xl bg-white p-4 shadow-[0_4px_24px_rgb(5_10_44/0.08)] ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgb(5_10_44/0.12)]">
      <Link href={`/blogs/${post.slug}`} className="block overflow-hidden rounded-md" tabIndex={-1} aria-hidden>
        <img src={post.img} alt="" loading="lazy" className="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.02]" />
      </Link>
      <h3 className="mt-4 text-lg leading-snug font-semibold text-ink">
        <Link href={`/blogs/${post.slug}`} className="hover:text-brand-600">
          {post.title}
        </Link>
      </h3>
      <time dateTime={post.iso} className="mt-1.5 text-sm text-ink/55">
        {post.date}
      </time>
      <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
    </article>
  );
}

export function NewsletterPanel() {
  return (
    <section className="px-3 pb-16 sm:px-[60px]">
      <div className="mx-auto flex max-w-[1320px] flex-col items-start gap-6 rounded-xl bg-[#e8eefc] px-6 py-10 sm:px-12 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">Real results, real strategies, and insights you can use!</h2>
          <p className="mt-2 text-ink-soft">Get our latest partner-marketing guides in your inbox. No spam, unsubscribe anytime.</p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}
