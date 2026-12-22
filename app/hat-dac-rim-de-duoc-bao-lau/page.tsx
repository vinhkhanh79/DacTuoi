import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleHeader from "@/components/content/ArticleHeader";
import ArticleCTA from "@/components/content/ArticleCTA";
import RelatedArticles from "@/components/content/RelatedArticles";
import ArticleSchema from "@/components/content/ArticleSchema";

export const metadata: Metadata = {
  title: "Hạt Đác Rim Để Được Bao Lâu? Mẹo Giữ Không Bị Chua",
  description:
    "Giải đáp hạt đác rim dứa, rim đường phèn, rim chanh dây để được bao lâu trong ngăn mát và ngăn đông, cách bảo quản để không bị chua hay nhớt.",
  alternates: { canonical: "/hat-dac-rim-de-duoc-bao-lau" },
  openGraph: {
    title: "Hạt Đác Rim Để Được Bao Lâu? | Đác Tươi",
    description:
      "Thời gian bảo quản hạt đác rim theo từng cách cất và mẹo giữ trọn độ giòn, thơm ngon.",
    url: "/hat-dac-rim-de-duoc-bao-lau",
    type: "article",
    images: [
      {
        url: "/images/gallery/cach-lam-hat-dac-rim-duong.webp",
        width: 1200,
        height: 800,
        alt: "Hạt đác rim bảo quản đúng cách",
      },
    ],
  },
};

const FAQ_SHELF = [
  {
    q: "Hạt đác rim để ngăn mát được bao lâu?",
    a: "Nếu rim đủ độ ngọt, để nguội hẳn trước khi đậy kín và luôn dùng muỗng khô khi múc, hạt đác rim giữ ngon trong ngăn mát từ 5–7 ngày (rim đường phèn đặc hơn có thể tới 10 ngày).",
  },
  {
    q: "Có thể cấp đông hạt đác rim không?",
    a: "Có. Chia vào hộp nhỏ theo khẩu phần rồi để ngăn đông, bảo quản được khoảng 1 tháng. Khi ăn chuyển xuống ngăn mát trước vài giờ để hạt rã đông từ từ, hạn chế bở.",
  },
  {
    q: "Hạt đác rim bị sủi bọt hoặc có mùi men thì sao?",
    a: "Đó là dấu hiệu hạt đã lên men chua do dính nước lã, hũ chưa kín hoặc để ngoài nhiệt độ phòng quá lâu. Bạn không nên tiếp tục sử dụng.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_SHELF.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function HatDacRimDeDuocBaoLauPage() {
  return (
    <main className="paper-surface min-h-screen">
      <Navbar />
      <ArticleHeader
        kicker="Chọn & bảo quản"
        title="Hạt đác rim để được bao lâu?"
        intro="Rất nhiều bạn làm một mẻ hạt đác rim dứa hoặc rim chanh dây ăn dần cả tuần nhưng bị chua sớm. Thời gian bảo quản phụ thuộc chủ yếu vào cách rim, hũ đựng và thói quen khi múc ăn."
        readTime="4 phút đọc"
        updatedAt="22/12/2026"
        breadcrumb={[
          { name: "Hạt đác rim để được bao lâu?", href: "/hat-dac-rim-de-duoc-bao-lau" },
        ]}
      />

      <article className="py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-5 font-body text-forest-800 md:px-8">
          <div className="relative aspect-[16/10] overflow-hidden rounded-organic bg-ivory-200">
            <Image
              src="/images/gallery/cach-lam-hat-dac-rim-duong.webp"
              alt="Hũ hạt đác rim bảo quản ngăn mát"
              fill
              priority
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover"
            />
          </div>

          <section className="mt-12 border-t border-forest-900/12 pt-8">
            <h2 className="font-display text-2xl font-normal text-forest-900 md:text-3xl">
              Thời gian bảo quản tham khảo
            </h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-forest-900/20 font-display text-forest-900">
                    <th className="py-3 pr-4 font-normal">Cách bảo quản</th>
                    <th className="py-3 pr-4 font-normal">Thời gian</th>
                    <th className="py-3 font-normal">Lưu ý</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest-900/10 text-forest-700">
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-forest-900">Nhiệt độ phòng</td>
                    <td className="py-3.5 pr-4">Trong ngày (tối đa 1 ngày)</td>
                    <td className="py-3.5">Trời nóng Sài Gòn rất dễ lên men chua.</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-forest-900">Ngăn mát tủ lạnh</td>
                    <td className="py-3.5 pr-4">5–7 ngày</td>
                    <td className="py-3.5">Hũ thủy tinh sạch, đậy kín, dùng muỗng khô.</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-forest-900">Ngăn đông</td>
                    <td className="py-3.5 pr-4">Tối đa 1 tháng</td>
                    <td className="py-3.5">Chia sẵn từng hộp nhỏ, rã đông ở ngăn mát.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-12 border-t border-forest-900/12 pt-8">
            <h2 className="font-display text-2xl font-normal text-forest-900 md:text-3xl">
              Câu hỏi thường gặp
            </h2>
            <dl className="mt-6 divide-y divide-forest-900/12 border-t border-b border-forest-900/12">
              {FAQ_SHELF.map((item) => (
                <div key={item.q} className="py-5">
                  <dt className="font-display text-lg font-normal text-forest-900">{item.q}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-forest-700">{item.a}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-forest-600">
              Xem thêm:{" "}
              <a
                href="/cach-bao-quan-hat-dac-tuoi"
                className="editorial-link font-medium text-forest-900"
              >
                cách bảo quản hạt đác tươi chưa rim
              </a>
              .
            </p>
          </section>
        </div>
      </article>

      <RelatedArticles currentSlug="hat-dac-rim-de-duoc-bao-lau" />
      <ArticleCTA />
      <ArticleSchema slug="hat-dac-rim-de-duoc-bao-lau" />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </main>
  );
}
