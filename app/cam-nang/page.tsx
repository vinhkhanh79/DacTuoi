import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import ArticleCTA from "@/components/content/ArticleCTA";
import { ARTICLES, ArticleCategory, SITE_URL } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Cẩm Nang Hạt Đác Tươi — Công Thức, Chọn Hạt & Bảo Quản",
  description:
    "Tổng hợp kinh nghiệm chọn hạt đác tươi không tẩy trắng, cách bảo quản giòn lâu, công thức rim dứa, rim đường phèn, nấu chè và bảng giá mới nhất.",
  alternates: { canonical: "/cam-nang" },
  openGraph: {
    title: "Cẩm Nang Hạt Đác Tươi | Đác Tươi",
    description:
      "Tổng hợp công thức rim dứa, rim đường phèn, nấu chè, cách chọn và bảo quản hạt đác tươi tại nhà.",
    url: "/cam-nang",
    type: "website",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "Cẩm nang hạt đác tươi" }],
  },
};

const CATEGORIES: ArticleCategory[] = [
  "Công thức",
  "Mua hàng & giao nhận",
  "Chọn & bảo quản",
  "Kiến thức",
];

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Cẩm nang hạt đác tươi",
  description:
    "Tổng hợp bài viết về công thức chế biến, cách chọn, bảo quản và bảng giá hạt đác tươi.",
  url: `${SITE_URL}/cam-nang`,
  inLanguage: "vi-VN",
  hasPart: ARTICLES.map((article) => ({
    "@type": "Article",
    headline: article.title,
    url: `${SITE_URL}${article.href}`,
    image: `${SITE_URL}${article.image}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
  })),
};

export default function CamNangPage() {
  return (
    <main className="paper-surface min-h-screen">
      <Navbar />

      <header className="border-b border-forest-900/12 bg-ivory-100 pb-14 pt-28 md:pb-20 md:pt-36">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Breadcrumbs items={[{ name: "Cẩm nang", href: "/cam-nang" }]} />
          <p className="mt-7 font-body text-xs font-medium uppercase tracking-[0.2em] text-wood-500">
            Thư viện Đác Tươi · {ARTICLES.length} bài viết
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-normal leading-tight text-forest-900 md:text-5xl">
            Cẩm nang hạt đác tươi
          </h1>
          <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-forest-700 md:text-lg">
            Tất cả những điều bạn cần biết để chọn đúng hạt đác tươi tự nhiên, bảo quản giòn lâu
            và làm các món rim, chè thanh mát ngay tại bếp nhà.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        {CATEGORIES.map((category) => {
          const items = ARTICLES.filter((a) => a.category === category);
          if (items.length === 0) return null;

          return (
            <section key={category} className="mb-16 last:mb-0">
              <div className="flex items-baseline justify-between border-b border-forest-900/12 pb-3">
                <h2 className="font-display text-2xl font-normal text-forest-900 md:text-3xl">
                  {category}
                </h2>
                <span className="font-body text-xs text-forest-500">
                  {items.length} bài
                </span>
              </div>

              <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((article) => (
                  <article key={article.slug} className="group flex h-full flex-col">
                    <a href={article.href} className="block">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-organic bg-ivory-200">
                        <Image
                          src={article.image}
                          alt={article.imageAlt}
                          fill
                          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </a>
                    <div className="mt-4 flex items-center gap-2 font-body text-[11px] uppercase tracking-[0.14em] text-forest-500">
                      <span>{article.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>Cập nhật {article.updatedAt}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-normal leading-snug text-forest-900">
                      <a href={article.href} className="transition-colors hover:text-wood-500">
                        {article.title}
                      </a>
                    </h3>
                    <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-forest-700">
                      {article.excerpt}
                    </p>
                    <a
                      href={article.href}
                      className="editorial-link mt-4 w-fit font-body text-xs font-medium text-forest-900"
                    >
                      Đọc bài viết
                    </a>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <ArticleCTA />
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
    </main>
  );
}
