import Breadcrumbs, { Crumb } from "./Breadcrumbs";

type ArticleHeaderProps = {
  kicker: string;
  title: string;
  intro: string;
  breadcrumb: Crumb[];
  readTime?: string;
  updatedAt?: string;
};

export default function ArticleHeader({
  kicker,
  title,
  intro,
  breadcrumb,
  readTime,
  updatedAt,
}: ArticleHeaderProps) {
  const hasHub = breadcrumb.some((c) => c.href === "/cam-nang");
  const trail = hasHub
    ? breadcrumb
    : [{ name: "Cẩm nang", href: "/cam-nang" }, ...breadcrumb];

  return (
    <header className="border-b border-forest-900/12 bg-ivory-100 pb-12 pt-28 md:pb-16 md:pt-36">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <Breadcrumbs items={trail} />
        <div className="mt-7 flex flex-wrap items-center gap-3 font-body text-[11px] font-medium uppercase tracking-[0.18em] text-wood-500">
          <span>{kicker}</span>
          {readTime && (
            <>
              <span aria-hidden="true" className="text-forest-300">
                ·
              </span>
              <span className="text-forest-600">{readTime}</span>
            </>
          )}
          {updatedAt && (
            <>
              <span aria-hidden="true" className="text-forest-300">
                ·
              </span>
              <span className="text-forest-600">Cập nhật {updatedAt}</span>
            </>
          )}
        </div>
        <h1 className="mt-4 font-display text-3xl font-normal leading-[1.18] text-forest-900 text-balance sm:text-4xl md:text-[2.75rem]">
          {title}
        </h1>
        <p className="mt-5 font-body text-base leading-relaxed text-forest-700 md:text-lg">
          {intro}
        </p>
      </div>
    </header>
  );
}
