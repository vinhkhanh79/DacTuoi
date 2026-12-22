import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleHeader from "@/components/content/ArticleHeader";
import ArticleCTA from "@/components/content/ArticleCTA";
import RelatedArticles from "@/components/content/RelatedArticles";
import ArticleSchema from "@/components/content/ArticleSchema";

export const metadata: Metadata = {
  title: "Mua Hạt Đác Tươi Gần QTSC, Quận 12 Cũ & Gò Vấp",
  description:
    "Đặt mua hạt đác tươi nguyên chất ngay khu vực Công viên phần mềm Quang Trung (QTSC), phường Trung Mỹ Tây, giao nhanh sang Gò Vấp, Tân Bình, Hóc Môn.",
  alternates: { canonical: "/mua-hat-dac-tuoi-quan-12-go-vap" },
  openGraph: {
    title: "Mua Hạt Đác Tươi Gần QTSC, Quận 12 Cũ & Gò Vấp | Đác Tươi",
    description:
      "Hạt đác tươi sơ chế trong ngày, giá gốc 50.000đ–55.000đ/kg, giao nhanh từ Trung Mỹ Tây sang Gò Vấp và lân cận.",
    url: "/mua-hat-dac-tuoi-quan-12-go-vap",
    type: "article",
    images: [
      {
        url: "/images/product/hat-dac-tren-tay.jpg",
        width: 1200,
        height: 900,
        alt: "Hạt đác tươi giao nhanh tại Quận 12 và Gò Vấp",
      },
    ],
  },
};

export default function MuaHatDacTuoiQuan12GoVapPage() {
  return (
    <main className="paper-surface min-h-screen">
      <Navbar />
      <ArticleHeader
        kicker="Mua hàng địa phương"
        title="Mua hạt đác tươi gần QTSC, Trung Mỹ Tây & Gò Vấp"
        intro="Nếu bạn ở khu vực Công viên phần mềm Quang Trung (QTSC), phường Trung Mỹ Tây (Quận 12 cũ) hoặc Gò Vấp, phí giao hàng rất nhẹ và có thể nhận hạt tươi sơ chế mới ngay trong ngày."
        readTime="3 phút đọc"
        updatedAt="22/12/2026"
        breadcrumb={[
          {
            name: "Hạt đác tươi Quận 12 & Gò Vấp",
            href: "/mua-hat-dac-tuoi-quan-12-go-vap",
          },
        ]}
      />

      <article className="py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-5 font-body text-forest-800 md:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-organic bg-ivory-200">
            <Image
              src="/images/product/hat-dac-tren-tay.jpg"
              alt="Hạt đác tươi giao nhanh khu vực Trung Mỹ Tây và Gò Vấp"
              fill
              priority
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover"
            />
          </div>

          <section className="mt-12 border-t border-forest-900/12 pt-8">
            <h2 className="font-display text-2xl font-normal text-forest-900 md:text-3xl">
              Khu vực giao nhanh thuận tiện
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-forest-700">
              <li>
                <strong className="text-forest-900">Điểm lấy hàng:</strong> Công viên phần mềm
                Quang Trung (QTSC), Phường Trung Mỹ Tây, TP. Hồ Chí Minh.
              </li>
              <li>
                <strong className="text-forest-900">Khu vực giao nhanh:</strong> Trung Mỹ Tây, Tân
                Chánh Hiệp, Đông Hưng Thuận (Quận 12 cũ), Gò Vấp, Hóc Môn, Tân Bình và toàn TP.HCM.
              </li>
              <li>
                <strong className="text-forest-900">Giá bán lẻ hiện tại:</strong> Size trung{" "}
                <strong>50.000đ/kg</strong> · Size lớn <strong>55.000đ/kg</strong> (khách lấy sỉ cho
                quán chè, trà sữa nhắn Zalo để nhận báo giá riêng).
              </li>
            </ul>
          </section>

          <section className="mt-12 border-l-2 border-wood-500 bg-ivory-100 p-6">
            <h2 className="font-display text-xl font-normal text-forest-900">
              Đặt trước để giữ mẻ mới
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-forest-700">
              Gọi trực tiếp{" "}
              <a href="tel:0378259987" className="editorial-link font-medium text-forest-900">
                0378 259 987
              </a>{" "}
              hoặc nhắn{" "}
              <a
                href="https://zalo.me/0378259987"
                className="editorial-link font-medium text-forest-900"
              >
                Zalo 0378 259 987
              </a>{" "}
              để hỏi lượng hàng còn trong ngày và phí ship cụ thể tới địa chỉ của bạn.
            </p>
          </section>
        </div>
      </article>

      <RelatedArticles currentSlug="mua-hat-dac-tuoi-quan-12-go-vap" />
      <ArticleCTA />
      <ArticleSchema slug="mua-hat-dac-tuoi-quan-12-go-vap" />
      <Footer />
    </main>
  );
}
