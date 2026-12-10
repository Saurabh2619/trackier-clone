/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/data/blog";
import { Container } from "@/components/ui";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { NewsletterPanel } from "@/components/blog/BlogParts";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Guides and insights on partner marketing, affiliate tracking, attribution and influencer programs.",
};

export default function BlogsPage() {
  const [featured] = posts;
  return (
    <>
      {/* Featured post */}
      <section className="bg-[#e8eefc] py-14 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <Link href={`/blogs/${featured.slug}`} className="block overflow-hidden rounded-md" tabIndex={-1} aria-hidden>
            <img src={featured.img} alt="" className="aspect-video w-full object-cover" />
          </Link>
          <div>
            <h2 className="text-3xl leading-tight font-bold text-[#182c6e] sm:text-[34px]">
              <Link href={`/blogs/${featured.slug}`} className="hover:text-brand-600">
                {featured.title}
              </Link>
            </h2>
            <time dateTime={featured.iso} className="mt-3 block text-sm text-ink/60">
              {featured.date}
            </time>
            <p className="mt-3 leading-relaxed text-ink-soft">{featured.excerpt}</p>
            <Link href={`/blogs/${featured.slug}`} className="mt-4 inline-block text-sm font-medium text-[#f2446e] hover:underline">
              Read More »
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <BlogGrid posts={posts} />
        </Container>
      </section>

      <NewsletterPanel />
    </>
  );
}
