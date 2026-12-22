import { ARTICLES } from "@/lib/articles";

const NAV_LINKS = [
  { label: "Trang chủ", href: "/" },
  { label: "Bảng giá & sản phẩm", href: "/#san-pham" },
  { label: "Câu chuyện hạt đác", href: "/#thien-nhien" },
  { label: "Gợi ý cách dùng", href: "/#cach-dung" },
  { label: "Cẩm nang", href: "/cam-nang" },
  { label: "Chính sách giao hàng", href: "/#chinh-sach-giao-hang" },
  { label: "Đặt hàng", href: "/#dat-hang" },
];

const CONTACT_LINKS = [
  { label: "0378 259 987", href: "tel:0378259987" },
  { label: "zalo.me/0378259987", href: "https://zalo.me/0378259987" },
  { label: "t.me/dactuoi", href: "https://t.me/dactuoi" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ivory-50/10 bg-forest-900 py-16 text-ivory-50 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <a href="/" className="font-display text-2xl font-normal text-ivory-50">
            Đác Tươi
          </a>
          <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-ivory-100/75">
            Hạt đác tươi nguyên chất, giòn dai tự nhiên, sơ chế mộc trong ngày tại TP. Hồ Chí Minh.
          </p>
          <a
            href="/#dat-hang"
            className="mt-6 inline-block rounded-organic-sm bg-gold-400 px-5 py-2.5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-forest-900 transition-colors hover:bg-gold-300"
          >
            Đặt hạt đác hôm nay
          </a>
        </div>

        <div className="md:col-span-2">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
            Điều hướng
          </p>
          <ul className="mt-4 space-y-2.5 font-body text-sm text-ivory-100/80">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-ivory-50">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
            Cẩm nang nổi bật
          </p>
          <ul className="mt-4 space-y-2.5 font-body text-sm text-ivory-100/80">
            {ARTICLES.slice(0, 7).map((article) => (
              <li key={article.slug}>
                <a href={article.href} className="transition-colors hover:text-ivory-50">
                  {article.shortTitle}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
            Liên hệ nhanh
          </p>
          <ul className="mt-4 space-y-2.5 font-body text-sm text-ivory-100/80">
            {CONTACT_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-ivory-50">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 font-body text-xs leading-relaxed text-ivory-100/60">
            Công viên phần mềm Quang Trung (QTSC), Phường Trung Mỹ Tây, TP.HCM
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-ivory-50/10 px-5 pt-6 md:px-8">
        <div className="flex flex-col gap-3 font-body text-xs text-ivory-100/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Đác Tươi (dactuoi.shop). Đã đăng ký bản quyền.</p>
          <a href="/sitemap.xml" className="hover:text-ivory-50">
            Sitemap
          </a>
        </div>
      </div>
    </footer>
  );
}
