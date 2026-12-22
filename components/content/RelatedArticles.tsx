import Image from "next/image";
import { getRelatedArticles } from "@/lib/articles";

export default function RelatedArticles({ currentSlug }: { currentSlug: string }) {
  const related = getRelatedArticles(currentSlug, 3);
  if (related.length === 0) return null;

  return (
    <section className="border-t border-forest-900/12 bg-ivory-100 py-14 md:py-16">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="flex items-baseline justify-between gap-4 border-b border-forest-900/12 pb-4">
          <h2 className="font-display text-2xl font-normal text-forest-900">
            Bài viết liên quan
          </h2>
          <a href="/cam-nang" className="editorial-link font-body text-xs font-medium text-forest-800">
            Tất cả bài viết →
          </a>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {related.map((article) => (
            <article key={article.slug} className="group flex flex-col">
              <a href={article.href} className="block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-organic bg-ivory-200">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(min-width: 768px) 320px, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </a>
              <p className="mt-3 font-body text-[11px] uppercase tracking-[0.14em] text-wood-500">
                {article.category}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-normal leading-snug text-forest-900">
                <a href={article.href} className="transition-colors hover:text-wood-500">
                  {article.shortTitle}
                </a>
              </h3>
              <p className="mt-1.5 font-body text-xs leading-relaxed text-forest-700">
                {article.excerpt}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
