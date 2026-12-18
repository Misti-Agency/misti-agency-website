import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import {
  getPortfolioProjectBySlug,
  getCategoryLabel,
} from "@/lib/services/content";
import { MarkdownContent } from "@/components/ui/MarkdownContent";
import { ButtonLink } from "@/components/ui/Button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPortfolioProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: project.cover_image_url ? [project.cover_image_url] : [],
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getPortfolioProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] hover:text-[#009DFF]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>

          <div className="mt-6">
            <span className="inline-block rounded-md bg-[#009DFF]/10 px-3 py-1 text-xs font-semibold text-[#0C85D0]">
              {getCategoryLabel(project.category)}
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-bold text-[#111111] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-8 text-[#4B5563]">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.live_demo_url && (
              <a
                href={project.live_demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#009DFF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0C85D0]"
              >
                View Live Demo
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <ButtonLink href="/quote" variant="outline" size="md">
              Build Something Similar
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <article className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          {project.cover_image_url && (
            <div className="mb-12 overflow-hidden rounded-[12px] border border-[#D9D9D9] bg-[#F5F7FA]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.cover_image_url}
                alt={project.title}
                className="w-full object-cover"
              />
            </div>
          )}

          {project.technologies.length > 0 && (
            <div className="mb-10 rounded-[12px] border border-[#D9D9D9] bg-[#F5F7FA] p-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                Technologies Used
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#D9D9D9] bg-white px-3 py-1 text-xs font-semibold text-[#111111]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          <MarkdownContent content={project.case_study_md} />

          {project.gallery_urls.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-bold text-[#111111]">
                Project Screenshots
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {project.gallery_urls.map((url, idx) => (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-[10px] border border-[#D9D9D9] bg-[#F5F7FA]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={url}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      className="w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
