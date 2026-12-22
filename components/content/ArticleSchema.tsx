import { getArticleBySlug, SITE_URL } from "@/lib/articles";

export default function ArticleSchema({ slug }: { slug: string }) {
  const article = getArticleBySlug(slug);
  if (!article) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: [`${SITE_URL}${article.image}`],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "vi-VN",
    author: {
      "@type": "Organization",
      name: "Đác Tươi",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Đác Tươi",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon-96.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}${article.href}`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
