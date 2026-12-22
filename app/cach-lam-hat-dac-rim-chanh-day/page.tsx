import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleHeader from "@/components/content/ArticleHeader";
import ArticleCTA from "@/components/content/ArticleCTA";
import RelatedArticles from "@/components/content/RelatedArticles";
import { SITE_URL } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Cách Làm Hạt Đác Rim Chanh Dây Chua Ngọt, Thơm Lừng",
  description:
    "Hướng dẫn cách làm hạt đác rim chanh dây vàng óng, chua thanh dịu nhẹ, giữ trọn độ giòn sần sật tại nhà chỉ với 3 nguyên liệu quen thuộc.",
  alternates: { canonical: "/cach-lam-hat-dac-rim-chanh-day" },
  openGraph: {
    title: "Cách Làm Hạt Đác Rim Chanh Dây Chua Ngọt | Đác Tươi",
    description:
      "Công thức hạt đác rim chanh dây đơn giản, thơm mát, ăn cùng sữa chua hoặc trà trái cây cực hợp.",
    url: "/cach-lam-hat-dac-rim-chanh-day",
    type: "article",
    images: [
      {
        url: "/images/gallery/rim-chanh-day.jpg",
        width: 1152,
        height: 864,
        alt: "Hạt đác rim chanh dây vàng ươm",
      },
    ],
  },
};

const INGREDIENTS = [
  "500g hạt đác tươi (size trung thấm vị rất nhanh)",
  "4–5 quả chanh dây chín vàng (lọc lấy phần cốt và giữ lại ít hạt đen cho đẹp mắt)",
  "150g–180g đường phèn giã nhỏ hoặc đường cát vàng",
  "1/4 muỗng cà phê muối để vị chua ngọt dịu lại",
];

const STEPS = [
  {
    name: "Sơ chế và chần hạt đác",
    text: "Rửa sạch hạt đác với nước lạnh cho hết nhớt, chần sơ nước sôi 2 phút cùng nhúm muối nhỏ rồi vớt ra xả nước lạnh, để thật ráo.",
  },
  {
    name: "Lấy cốt chanh dây",
    text: "Bổ chanh dây, nạo ruột qua rây lọc lấy nước cốt vàng sánh. Có thể giữ lại khoảng 1 muỗng cà phê hạt chanh dây để thành phẩm nhìn bắt mắt và thơm hơn.",
  },
  {
    name: "Ướp đường với hạt đác",
    text: "Trộn hạt đác đã ráo với đường và một nửa nước cốt chanh dây, ướp khoảng 30 phút cho đường tan hết và thấm đều.",
  },
  {
    name: "Rim nhỏ lửa đến khi sánh bóng",
    text: "Cho hỗn hợp vào chảo đáy dày, đun sôi rồi hạ lửa nhỏ. Rim khoảng 12–15 phút đến khi nước sốt hơi sệt thì đổ nốt phần cốt chanh dây còn lại vào đảo thêm 2 phút rồi tắt bếp.",
  },
];

const recipeJsonLd = {
  "@context": "https://schema.org",
  "@type": "Recipe",
  name: "Hạt đác rim chanh dây",
  description:
    "Cách làm hạt đác rim chanh dây chua ngọt thanh mát, giữ trọn độ giòn tự nhiên tại nhà.",
  image: [`${SITE_URL}/images/gallery/rim-chanh-day.jpg`],
  author: { "@type": "Organization", name: "Đác Tươi" },
  datePublished: "2026-12-22",
  prepTime: "PT35M",
  cookTime: "PT15M",
  totalTime: "PT50M",
  recipeCuisine: "Vietnamese",
  recipeCategory: "Món tráng miệng",
  keywords: "hạt đác rim chanh dây, cách làm hạt đác rim chanh dây, topping sữa chua",
  recipeYield: "4–5 phần ăn",
  recipeIngredient: INGREDIENTS,
  recipeInstructions: STEPS.map((step) => ({
    "@type": "HowToStep",
    name: step.name,
    text: step.text,
  })),
};

export default function CachLamHatDacRimChanhDayPage() {
  return (
    <main className="paper-surface min-h-screen">
      <Navbar />
      <ArticleHeader
        kicker="Công thức"
        title="Cách làm hạt đác rim chanh dây chua ngọt, thơm lừng"
        intro="Nếu bạn thích vị chua thanh hơn rim dứa, hạt đác rim chanh dây là lựa chọn cực kỳ dễ ăn. Bí quyết là cho một nửa nước cốt chanh dây vào lúc cuối để giữ trọn hương thơm tươi."
        readTime="4 phút đọc"
        updatedAt="22/12/2026"
        breadcrumb={[
          { name: "Cách làm hạt đác rim chanh dây", href: "/cach-lam-hat-dac-rim-chanh-day" },
        ]}
      />

      <article className="py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-5 font-body text-forest-800 md:px-8">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-organic bg-ivory-200">
              <Image
                src="/images/gallery/rim-chanh-day.jpg"
                alt="Hạt đác rim chanh dây vàng sóng sánh trong chén gốm"
                fill
                priority
                sizes="(min-width: 768px) 720px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-forest-500">
              Cho nửa phần cốt chanh dây ở bước cuối giúp sốt giữ màu vàng tươi và mùi thơm rõ nhất.
            </figcaption>
          </figure>

          <section className="mt-12 border-t border-forest-900/12 pt-8">
            <h2 className="font-display text-2xl font-normal text-forest-900 md:text-3xl">
              Nguyên liệu
            </h2>
            <ul className="mt-4 space-y-2.5 leading-relaxed text-forest-700">
              {INGREDIENTS.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="text-wood-500">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12 border-t border-forest-900/12 pt-8">
            <h2 className="font-display text-2xl font-normal text-forest-900 md:text-3xl">
              Các bước thực hiện
            </h2>
            <ol className="mt-6 divide-y divide-forest-900/12 border-t border-b border-forest-900/12">
              {STEPS.map((step, i) => (
                <li key={step.name} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-4">
                  <div className="sm:col-span-4">
                    <span className="font-display text-sm italic text-wood-500">
                      Bước 0{i + 1}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-normal text-forest-900">
                      {step.name}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-forest-700 sm:col-span-8">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-12 border-l-2 border-wood-500 bg-ivory-100 p-6">
            <h2 className="font-display text-xl font-normal text-forest-900">
              Ăn kèm món gì ngon nhất?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-forest-700">
              Múc 2 muỗng hạt đác rim chanh dây lên hũ sữa chua không đường, pha cùng trà lài đá
              hoặc rưới lên đá bào mùa nắng. Để cất dùng cả tuần không bị chua, xem thêm{" "}
              <a
                href="/hat-dac-rim-de-duoc-bao-lau"
                className="editorial-link font-medium text-forest-900"
              >
                hạt đác rim để được bao lâu
              </a>
              .
            </p>
          </section>
        </div>
      </article>

      <RelatedArticles currentSlug="cach-lam-hat-dac-rim-chanh-day" />
      <ArticleCTA />
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeJsonLd) }}
      />
    </main>
  );
}
