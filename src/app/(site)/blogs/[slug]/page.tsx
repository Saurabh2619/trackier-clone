/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Clock } from "lucide-react";
import { getPost, posts, type Block } from "@/data/blog";
import { ButtonLink, Container } from "@/components/ui";
import { BlogCard, NewsletterPanel } from "@/components/blog/BlogParts";
import { ReadingProgress } from "@/components/enhance/ReadingProgress";
import { ShareButtons } from "@/components/enhance/ShareButtons";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post
    ? { title: post.title, description: post.excerpt, openGraph: { images: [post.img], type: "article" } }
    : {};
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 text-[17px] leading-relaxed text-ink-soft">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <h2 key={i} id={slugify(b.text)} className="scroll-mt-28 pt-4 text-2xl font-bold text-ink">
                {b.text}
              </h2>
            );
          case "ul":
            return (
              <ul key={i} className="list-disc space-y-2 pl-6 marker:text-[#f2446e]">
                {b.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote key={i} className="rounded-r-md border-l-4 border-mint bg-mint-50 px-5 py-4 text-lg font-medium text-ink">
                {b.text}
              </blockquote>
            );
          default:
            return <p key={i}>{b.text}</p>;
        }
      })}
    </div>
  );
}

export default async function BlogPostPage({ params }: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const toc = post.body.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <ReadingProgress target="article" />
      <section className="bg-[#e8eefc] pt-10 pb-14">
        <Container className="max-w-[1100px]!">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-ink/60">
            <Link href="/" className="hover:text-ink">Home</Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <Link href="/blogs" className="hover:text-ink">Blogs</Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <span aria-current="page" className="line-clamp-1 text-ink">{post.title}</span>
          </nav>
          <p className="mt-6 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold tracking-wide text-[#f2446e] uppercase">
            {post.category}
          </p>
          <h1 className="mt-4 text-3xl leading-tight font-bold text-[#182c6e] sm:text-[42px]">{post.title}</h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink/60">
            <span>By Team Trackier</span>
            <time dateTime={post.iso}>{post.date}</time>
            <span className="flex items-center gap-1">
              <Clock className="size-4" aria-hidden /> {post.readMinutes} min read
            </span>
          </p>
          <div className="mt-5">
            <ShareButtons title={post.title} />
          </div>
        </Container>
      </section>

      <Container className="max-w-[1100px]!">
        <img src={post.img} alt={post.title} className="-mt-6 aspect-video w-full rounded-xl object-cover shadow-lg" />

        <div className="grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article id="article">
            <p className="mb-6 text-xl leading-relaxed text-ink">{post.excerpt}</p>
            <Body blocks={post.body} />
            <div className="mt-10 border-t border-ink/10 pt-6">
              <p className="mb-3 font-semibold text-ink">Found this useful? Pass it on.</p>
              <ShareButtons title={post.title} />
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            {toc.length > 0 && (
              <nav aria-label="On this page" className="rounded-xl bg-[#f6f7fb] p-5">
                <p className="mb-3 text-sm font-bold tracking-wide text-ink uppercase">On this page</p>
                <ul className="space-y-2 text-sm">
                  {toc.map((h) => (
                    <li key={h.text}>
                      <a href={`#${slugify(h.text)}`} className="text-ink-soft hover:text-brand-600">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <div className="rounded-xl bg-navy p-5 text-white">
              <p className="text-lg font-bold">See Trackier in action</p>
              <p className="mt-1 text-sm text-white/70">Track, automate and protect your partner programs in one place.</p>
              <ButtonLink href="/request-demo" variant="mint" className="mt-4 w-full justify-center text-base!">
                Request Demo <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
          </aside>
        </div>
      </Container>

      <section className="bg-[#f6f7fb] py-14">
        <Container>
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="text-3xl font-bold text-ink">Related posts</h2>
            <Link href="/blogs" className="text-sm font-semibold text-[#f2446e] hover:underline">
              View all blogs »
            </Link>
          </div>
          <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <div className="pt-16">
        <NewsletterPanel />
      </div>
    </>
  );
}
