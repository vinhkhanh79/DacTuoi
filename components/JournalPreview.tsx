import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import { ARTICLES } from "@/lib/articles";

const FEATURED_SLUGS = [
  "cach-lam-hat-dac-rim-dua",
  "cach-nau-che-hat-dac",
  "hat-dac-tuoi-si-cho-quan",
];

export default function JournalPreview() {
  const featured = FEATURED_SLUGS.map((slug) => ARTICLES.find((a) => a.slug === slug)).filter(
    (a): a is NonNullable<typeof a> => Boolean(a)
  );

  return (
    <section className="paper-surface border-t border-forest-900/10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-4 border-b border-forest-900/12 pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-wood-500">
              Cẩm nang &amp; công thức
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal text-forest-900 md:text-4xl">
              Bài viết mới được quan tâm
            </h2>
          </div>
          <a
            href="/cam-nang"
            className="editorial-link shrink-0 font-body text-sm font-medium text-forest-900"
          >
            Xem tất cả {ARTICLES.length} bài viết →
          </a>
        </ScrollReveal>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {featured.map((article, i) => (
            <ScrollReveal key={article.slug} delay={0.07 * i}>
              <article className="group flex h-full flex-col">
                <a href={article.href} className="block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-organic bg-ivory-200">
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(min-width: 768px) 360px, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </a>
                <div className="mt-4 flex items-center gap-3 font-body text-[11px] uppercase tracking-[0.14em] text-wood-500">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-forest-500">{article.readTime}</span>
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
                  Đọc tiếp
                </a>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
