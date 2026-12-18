import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar } from "lucide-react";
import { getBlogCategories, getPublishedBlogPosts } from "@/lib/services/content";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog & Engineering Insights",
  description:
    "Technical articles, architecture guides, AI automation insights, and product strategy from MISTI AGENCY.",
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [categories, posts] = await Promise.all([
    getBlogCategories(),
    getPublishedBlogPosts(category),
  ]);

  return (
    <>
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
            Insights &amp; Articles
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold text-[#111111] sm:text-5xl">
            Blog &amp; Technical Insights
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#4B5563]">
            Practical engineering notes, digital growth playbooks, and software
            architecture perspectives for founders and teams.
          </p>

          {categories.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              <Link
                href="/blog"
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                  !category
                    ? "border-[#111111] bg-[#111111] text-white"
                    : "border-[#D9D9D9] bg-white text-[#4B5563] hover:border-[#009DFF]"
                )}
              >
                All Articles
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/blog?category=${cat.slug}`}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                    category === cat.slug
                      ? "border-[#009DFF] bg-[#009DFF] text-white"
                      : "border-[#D9D9D9] bg-white text-[#4B5563] hover:border-[#009DFF]"
                  )}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <div className="rounded-[12px] border border-dashed border-[#D9D9D9] bg-[#F5F7FA] p-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D9D9D9] bg-white text-[#009DFF]">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#111111]">
                Articles Publish Directly From the Blog CMS
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#4B5563]">
                Published articles with full Open Graph metadata, canonical URLs,
                and JSON-LD structured data will appear here automatically.
              </p>
              <div className="mt-6">
                <ButtonLink href="/services" variant="outline" size="sm">
                  Explore Our Services
                </ButtonLink>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col overflow-hidden rounded-[12px] border border-[#D9D9D9] bg-white transition-all hover:border-[#009DFF]"
                >
                  {post.cover_image_url && (
                    <div className="aspect-[16/9] overflow-hidden border-b border-[#D9D9D9] bg-[#F5F7FA]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.cover_image_url}
                        alt={post.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-3 text-xs text-[#4B5563]">
                        {post.category && (
                          <span className="rounded bg-[#009DFF]/10 px-2 py-0.5 font-semibold text-[#0C85D0]">
                            {post.category.name}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {new Date(
                            post.published_at || post.created_at
                          ).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                      <h2 className="mt-3 text-xl font-bold text-[#111111]">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="hover:text-[#009DFF]"
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-[#4B5563]">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#D9D9D9]">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0C85D0] hover:text-[#009DFF]"
                      >
                        Read Article
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
