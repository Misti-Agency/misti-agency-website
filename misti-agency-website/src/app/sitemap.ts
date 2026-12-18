import type { MetadataRoute } from "next";
import { SERVICE_PILLARS } from "@/lib/data/services";
import {
  getPublishedBlogPosts,
  getPublishedPortfolioProjects,
} from "@/lib/services/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/pricing",
    "/contact",
    "/quote",
    "/blog",
    "/faq",
    "/careers",
    "/privacy-policy",
    "/terms-and-conditions",
    "/refund-policy",
    "/cookie-policy",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = SERVICE_PILLARS.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const [projects, posts] = await Promise.all([
    getPublishedPortfolioProjects(),
    getPublishedBlogPosts(),
  ]);

  const portfolioRoutes = projects.map((project) => ({
    url: `${baseUrl}/portfolio/${project.slug}`,
    lastModified: new Date(project.created_at),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const blogRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.published_at || post.created_at),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...portfolioRoutes, ...blogRoutes];
}
