import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleHeader from "@/components/content/ArticleHeader";
import ArticleCTA from "@/components/content/ArticleCTA";
import RelatedArticles from "@/components/content/RelatedArticles";
import { SITE_URL } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Nguồn Sỉ Hạt Đác Tươi Cho Quán Chè, Trà Sữa Tại TP.HCM",
  description:
    "Kinh nghiệm nhập sỉ hạt đác tươi sạch, đều size cho quán chè, sữa chua, trà trái cây tại TP.HCM. Tư vấn chọn size trung/lớn và bảo quản số lượng nhiều.",
  alternates: { canonical: "/hat-dac-tuoi-si-cho-quan" },
  openGraph: {
    title: "Nguồn Sỉ Hạt Đác Tươi Cho Quán Chè, Trà Sữa | Đác Tươi",
    description:
      "Cung cấp hạt đác tươi sơ chế mộc trong ngày, đều size cho quán nước và quán chè tại TP.HCM.",
    url: "/hat-dac-tuoi-si-cho-quan",
    type: "article",
    images: [{ url: "/images/nature/cay-dac-buong-ngang.jpg", width: 1200, height: 800, alt: "Nguồn sỉ hạt đác tươi cho quán" }],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Nguồn sỉ hạt đác tươi cho quán chè, trà sữa tại TP.HCM",
  description:
    "Tư vấn chọn size hạt đác, bảo quản số lượng lớn và đặt lịch giao định kỳ cho quán chè, trà trái cây và sữa chua.",
  image: [`${SITE_URL}/images/nature/cay-dac-buong-ngang.jpg`],
  author: { "@type": "Organization", name: "Đác Tươi" },
  publisher: { "@type": "Organization", name: "Đác Tươi", url: SITE_URL },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  mainEntityOfPage: `${SITE_URL}/hat-dac-tuoi-si-cho-quan`,
};

export default function HatDacTuoiSiChoQuanPage() {
  return (
    <main className="paper-surface min-h-screen">
      <Navbar />
      <ArticleHeader
        kicker="Mua sỉ & đối tác quán"
        title="Nguồn sỉ hạt đác tươi cho quán chè, trà sữa tại TP.HCM"
        intro="Với các quán chè, trà trái cây hoặc sữa chua trân châu, chất lượng topping ổn định mỗi mẻ là yếu tố giữ chân khách. Dưới đây là những lưu ý thực tế khi chọn nguồn hạt đác tươi cho quán."
        readTime="5 phút đọc"
        updatedAt="22/12/2026"
        breadcrumb={[{ name: "Sỉ hạt đác tươi cho quán", href: "/hat-dac-tuoi-si-cho-quan" }]}
      />

      <article className="py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-5 font-body text-forest-800 md:px-8">
          <div className="relative aspect-[16/10] overflow-hidden rounded-organic bg-ivory-200">
            <Image
              src="/images/nature/cay-dac-buong-ngang.jpg"
              alt="Buồng trái đác tự nhiên cung cấp sỉ"
              fill
              priority
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover"
            />
          </div>

          <section className="mt-12 border-t border-forest-900/12 pt-8">
            <h2 className="font-display text-2xl font-normal text-forest-900 md:text-3xl">
              Nên chọn size trung hay size lớn cho quán?
            </h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-forest-900/20 font-display text-forest-900">
                    <th className="py-3 pr-4 font-normal">Loại hạt</th>
                    <th className="py-3 pr-4 font-normal">Giá lẻ tham khảo</th>
                    <th className="py-3 font-normal">Hợp với món nào tại quán</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest-900/10 text-forest-700">
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-forest-900">Size trung</td>
                    <td className="py-3.5 pr-4 tabular-nums">50.000đ / kg</td>
                    <td className="py-3.5">
                      Hạt đác rim dứa, rim chanh dây, topping sữa chua ly nhỏ, trà trái cây.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-forest-900">Size lớn</td>
                    <td className="py-3.5 pr-4 tabular-nums">55.000đ / kg</td>
                    <td className="py-3.5">
                      Chè thập cẩm, chè mít đác, tô trái cây dầm, hũ rim bán lẻ mang về.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-forest-600">
              Giá sỉ sẽ được báo riêng tùy số lượng lấy mỗi chuyến và tần suất đặt định kỳ hằng
              tuần. Liên hệ trực tiếp qua{" "}
              <a href="tel:0378259987" className="editorial-link font-medium text-forest-900">
                0378 259 987
              </a>{" "}
              hoặc{" "}
              <a
                href="https://zalo.me/0378259987"
                className="editorial-link font-medium text-forest-900"
              >
                Zalo
              </a>{" "}
              để nhận báo giá mới nhất.
            </p>
          </section>

          <section className="mt-12 border-t border-forest-900/12 pt-8">
            <h2 className="font-display text-2xl font-normal text-forest-900 md:text-3xl">
              Ba tiêu chí quan trọng khi nhập số lượng lớn
            </h2>
            <ul className="mt-4 space-y-4 text-sm leading-relaxed text-forest-700">
              <li>
                <strong className="text-forest-900">1. Không mùi hóa chất tẩy trắng:</strong> Hạt
                đác bị tẩy sẽ trắng bóng bất thường và nhanh nhũn khi rim với trái cây chua như dứa,
                chanh dây.
              </li>
              <li>
                <strong className="text-forest-900">2. Hạt đều size trong cùng một mẻ:</strong> Giúp
                thời gian chần và rim đồng nhất, tránh tình trạng hạt nhỏ bị nát trong khi hạt to
                chưa thấm đường.
              </li>
              <li>
                <strong className="text-forest-900">3. Chia túi dễ bảo quản:</strong> Nên chia theo
                định lượng mỗi mẻ nấu (ví dụ 1–2 kg/túi) để lấy dùng dần, tránh rã đông nhiều lần.
                Xem thêm{" "}
                <a
                  href="/cach-bao-quan-hat-dac-tuoi"
                  className="editorial-link font-medium text-forest-900"
                >
                  cách bảo quản hạt đác tươi giữ độ giòn
                </a>
                .
              </li>
            </ul>
          </section>
        </div>
      </article>

      <RelatedArticles currentSlug="hat-dac-tuoi-si-cho-quan" />
      <ArticleCTA />
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </main>
  );
}
