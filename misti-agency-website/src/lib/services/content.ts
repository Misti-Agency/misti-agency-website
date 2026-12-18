import { createPublicSupabaseClient } from "@/lib/supabase/public";

export type PortfolioCategory =
  | "website"
  | "software"
  | "mobile_app"
  | "game"
  | "ai"
  | "design";

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: PortfolioCategory;
  summary: string;
  case_study_md: string;
  technologies: string[];
  cover_image_url: string | null;
  gallery_urls: string[];
  live_demo_url: string | null;
  is_featured: boolean;
  created_at: string;
}

export interface PublishedTestimonial {
  id: string;
  author_name: string;
  author_role: string | null;
  company_name: string | null;
  quote: string;
  rating: number | null;
}

export interface BlogCategory {
  id: string;
  slug: string;
  name: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content_md: string;
  cover_image_url: string | null;
  meta_title: string | null;
  meta_description: string | null;
  canonical_url: string | null;
  published_at: string | null;
  created_at: string;
  category: BlogCategory | null;
}

export const PORTFOLIO_CATEGORIES: { value: PortfolioCategory; label: string }[] = [
  { value: "website", label: "Websites" },
  { value: "software", label: "Software" },
  { value: "mobile_app", label: "Mobile Apps" },
  { value: "game", label: "Games" },
  { value: "ai", label: "AI Projects" },
  { value: "design", label: "Design & UI/UX" },
];

export function getCategoryLabel(category: string): string {
  return (
    PORTFOLIO_CATEGORIES.find((c) => c.value === category)?.label ?? category
  );
}

export async function getPublishedPortfolioProjects(
  category?: string
): Promise<PortfolioProject[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return [];

  let query = supabase
    .from("portfolio_projects")
    .select(
      "id, slug, title, category, summary, case_study_md, technologies, cover_image_url, gallery_urls, live_demo_url, is_featured, created_at"
    )
    .eq("status", "published")
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (category && PORTFOLIO_CATEGORIES.some((c) => c.value === category)) {
    query = query.eq("category", category);
  }

  const { data, error } = await query;
  if (error || !data) return [];
  return data as PortfolioProject[];
}

export async function getFeaturedPortfolioProjects(): Promise<
  PortfolioProject[]
> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("portfolio_projects")
    .select(
      "id, slug, title, category, summary, case_study_md, technologies, cover_image_url, gallery_urls, live_demo_url, is_featured, created_at"
    )
    .eq("status", "published")
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(3);

  if (error || !data) return [];
  return data as PortfolioProject[];
}

export async function getPortfolioProjectBySlug(
  slug: string
): Promise<PortfolioProject | null> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("portfolio_projects")
    .select(
      "id, slug, title, category, summary, case_study_md, technologies, cover_image_url, gallery_urls, live_demo_url, is_featured, created_at"
    )
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error || !data) return null;
  return data as PortfolioProject;
}

export async function getPublishedTestimonials(): Promise<
  PublishedTestimonial[]
> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("testimonials")
    .select("id, author_name, author_role, company_name, quote, rating")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(6);

  if (error || !data) return [];
  return data as PublishedTestimonial[];
}

export async function getBlogCategories(): Promise<BlogCategory[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("blog_categories")
    .select("id, slug, name")
    .order("name", { ascending: true });

  if (error || !data) return [];
  return data as BlogCategory[];
}

export async function getPublishedBlogPosts(
  categorySlug?: string
): Promise<BlogPost[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("blog_posts")
    .select(
      "id, slug, title, excerpt, content_md, cover_image_url, meta_title, meta_description, canonical_url, published_at, created_at, category:blog_categories(id, slug, name)"
    )
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error || !data) return [];

  const normalized = data.map((row) => ({
    ...row,
    category: Array.isArray(row.category)
      ? (row.category[0] ?? null)
      : (row.category ?? null),
  })) as BlogPost[];

  if (categorySlug) {
    return normalized.filter((post) => post.category?.slug === categorySlug);
  }

  return normalized;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("blog_posts")
    .select(
      "id, slug, title, excerpt, content_md, cover_image_url, meta_title, meta_description, canonical_url, published_at, created_at, category:blog_categories(id, slug, name)"
    )
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error || !data) return null;

  return {
    ...data,
    category: Array.isArray(data.category)
      ? (data.category[0] ?? null)
      : (data.category ?? null),
  } as BlogPost;
}
