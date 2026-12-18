const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MISTI AGENCY",
    url: APP_URL,
    logo: `${APP_URL}/brand/logo.png`,
    slogan: "We Build. We Innovate. We Grow.",
    description:
      "Full-service technology, software, game development, AI automation, and digital solutions agency serving India and worldwide.",
    areaServed: ["IN", "Worldwide"],
  };
}

export function buildArticleSchema(post: {
  title: string;
  description: string;
  slug: string;
  publishedAt?: string | null;
  coverImageUrl?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: post.coverImageUrl ? [post.coverImageUrl] : [`${APP_URL}/brand/logo.png`],
    datePublished: post.publishedAt ?? "2026-01-01T00:00:00.000Z",
    author: {
      "@type": "Organization",
      name: "MISTI AGENCY",
      url: APP_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "MISTI AGENCY",
      logo: {
        "@type": "ImageObject",
        url: `${APP_URL}/brand/logo.png`,
      },
    },
    mainEntityOfPage: `${APP_URL}/blog/${post.slug}`,
  };
}
