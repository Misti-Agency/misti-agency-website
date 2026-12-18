import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { getBlogPostBySlug } from "@/lib/services/content";
import { buildArticleSchema } from "@/lib/seo/jsonld";
import { MarkdownContent } from "@/components/ui/MarkdownContent";
import { ButtonLink } from "@/components/ui/Button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  const title = post.meta_title || post.title;
  const description = post.meta_description || post.excerpt;

  return {
    title,
    description,
    alternates: post.canonical_url
      ? { canonical: post.canonical_url }
      : { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      publishedTime: post.published_at || post.created_at,
      images: post.cover_image_url ? [post.cover_image_url] : [],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const jsonLd = buildArticleSchema({
    title: post.title,
    description: post.meta_description || post.excerpt,
    slug: post.slug,
    publishedAt: post.published_at || post.created_at,
    coverImageUrl: post.cover_image_url,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="bg-white">
        <header className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
          <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] hover:text-[#009DFF]"
            >
              <ArrowLeft className="h-4 w-4" />
              All Articles
            </Link>

            <div className="mt-6 flex items-center gap-3 text-xs text-[#4B5563]">
              {post.category && (
                <span className="rounded bg-[#009DFF]/10 px-2.5 py-1 font-semibold text-[#0C85D0]">
                  {post.category.name}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(
                  post.published_at || post.created_at
                ).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold text-[#111111] sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-7 text-[#4B5563]">
              {post.excerpt}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          {post.cover_image_url && (
            <div className="mb-10 overflow-hidden rounded-[12px] border border-[#D9D9D9] bg-[#F5F7FA]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.cover_image_url}
                alt={post.title}
                className="w-full object-cover"
              />
            </div>
          )}

          <MarkdownContent content={post.content_md} />

          <div className="mt-14 rounded-[12px] border border-[#D9D9D9] bg-[#F5F7FA] p-8">
            <h2 className="text-lg font-bold text-[#111111]">
              Need engineering or digital strategy help?
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Explore how MISTI AGENCY can build, automate, or scale your next
              product.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href="/quote" variant="primary" size="sm">
                Request a Quote
              </ButtonLink>
              <ButtonLink href="/services" variant="outline" size="sm">
                Explore Services
              </ButtonLink>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
