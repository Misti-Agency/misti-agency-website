import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, FolderKanban } from "lucide-react";
import {
  getPublishedPortfolioProjects,
  PORTFOLIO_CATEGORIES,
  getCategoryLabel,
} from "@/lib/services/content";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Explore verified websites, custom software, mobile apps, games, and AI solutions built by MISTI AGENCY.",
};

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const projects = await getPublishedPortfolioProjects(category);

  return (
    <>
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
            Our Work
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold text-[#111111] sm:text-5xl">
            Portfolio &amp; Case Studies
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#4B5563]">
            Genuine projects engineered across web, software, mobile, game
            development, AI automation, and UI/UX systems.
          </p>

          {/* Category Filters */}
          <div className="mt-8 flex flex-wrap gap-2">
            <Link
              href="/portfolio"
              className={cn(
                "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                !category
                  ? "border-[#111111] bg-[#111111] text-white"
                  : "border-[#D9D9D9] bg-white text-[#4B5563] hover:border-[#009DFF] hover:text-[#111111]"
              )}
            >
              All Projects
            </Link>
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <Link
                key={cat.value}
                href={`/portfolio?category=${cat.value}`}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                  category === cat.value
                    ? "border-[#009DFF] bg-[#009DFF] text-white"
                    : "border-[#D9D9D9] bg-white text-[#4B5563] hover:border-[#009DFF] hover:text-[#111111]"
                )}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          {projects.length === 0 ? (
            <div className="rounded-[12px] border border-dashed border-[#D9D9D9] bg-[#F5F7FA] p-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D9D9D9] bg-white text-[#009DFF]">
                <FolderKanban className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#111111]">
                {category
                  ? `No published ${getCategoryLabel(category).toLowerCase()} yet`
                  : "Portfolio Projects Publish Directly From Our Admin CMS"}
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#4B5563]">
                We never populate our portfolio with fake client names or stock
                projects. As soon as projects are published in the Admin
                Dashboard, they appear here automatically with screenshots,
                technologies, and case studies.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {category && (
                  <ButtonLink href="/portfolio" variant="outline" size="sm">
                    View All Categories
                  </ButtonLink>
                )}
                <ButtonLink href="/quote" variant="primary" size="sm">
                  Start Your Project
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col overflow-hidden rounded-[12px] border border-[#D9D9D9] bg-white transition-all hover:border-[#009DFF] hover:shadow-sm"
                >
                  {project.cover_image_url ? (
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#D9D9D9] bg-[#F5F7FA]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.cover_image_url}
                        alt={project.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] items-center justify-center border-b border-[#D9D9D9] bg-[#F5F7FA] text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                      {getCategoryLabel(project.category)}
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="inline-block rounded-md bg-[#009DFF]/10 px-2.5 py-1 text-xs font-semibold text-[#0C85D0]">
                        {getCategoryLabel(project.category)}
                      </span>
                      <h2 className="mt-3 text-xl font-bold text-[#111111]">
                        <Link
                          href={`/portfolio/${project.slug}`}
                          className="hover:text-[#009DFF]"
                        >
                          {project.title}
                        </Link>
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-[#4B5563]">
                        {project.summary}
                      </p>
                      {project.technologies.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#D9D9D9] bg-[#F5F7FA] px-2 py-0.5 text-xs text-[#4B5563]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#D9D9D9] pt-4">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0C85D0] hover:text-[#009DFF]"
                      >
                        Case Study
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      {project.live_demo_url && (
                        <a
                          href={project.live_demo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#4B5563] hover:text-[#111111]"
                        >
                          Live Demo
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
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
