import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleHeader from "@/components/content/ArticleHeader";
import ArticleCTA from "@/components/content/ArticleCTA";
import RelatedArticles from "@/components/content/RelatedArticles";
import { SITE_URL } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Cách Nấu Chè Hạt Đác Thanh Mát Tại Nhà (Mix Mít, Nhãn)",
  description:
    "Hướng dẫn cách nấu chè hạt đác giòn ngon, thanh mát cho ngày nắng nóng — kết hợp mít tươi, nhãn nhục, lá dứa và nước đường phèn dịu nhẹ.",
  alternates: { canonical: "/cach-nau-che-hat-dac" },
  openGraph: {
    title: "Cách Nấu Chè Hạt Đác Thanh Mát Tại Nhà | Đác Tươi",
    description:
      "Công thức chè hạt đác thanh mát dễ làm với mít tươi, nhãn nhục và nước đường phèn.",
    url: "/cach-nau-che-hat-dac",
    type: "article",
    images: [{ url: "/images/gallery/che-hat-dac.jpg", width: 1200, height: 800, alt: "Chè hạt đác thanh mát" }],
  },
};

const INGREDIENTS = [
  "500g hạt đác tươi (size lớn ăn giòn và đẹp mắt)",
  "150g mít chín tách múi, xé sợi vừa ăn",
  "100g nhãn nhục khô hoặc long nhãn tươi",
  "200g đường phèn và 1 bó nhỏ lá dứa (lá nếp)",
  "1 lít nước lọc và ít đá viên",
  "Tùy chọn: thạch rau câu lá dứa, nước cốt dừa loãng",
];

const STEPS = [
  {
    name: "Sơ chế hạt đác và nguyên liệu",
    text: "Rửa sạch hạt đác với nước lạnh, chần sơ nước sôi 2 phút rồi xả lại nước nguội cho ráo. Nhãn nhục khô ngâm nước ấm 10 phút cho nở đều.",
  },
  {
    name: "Nấu nước đường phèn lá dứa",
    text: "Đun sôi 1 lít nước cùng lá dứa buộc gọn và đường phèn. Khi đường tan hết, vớt lá dứa ra để nước trong và thơm dịu.",
  },
  {
    name: "Thêm hạt đác và nhãn nhục",
    text: "Cho hạt đác đã ráo vào nồi nước đường nấu nhỏ lửa khoảng 5–7 phút cho hạt thấm vị ngọt thanh. Sau đó cho nhãn nhục vào nấu thêm 3 phút rồi tắt bếp.",
  },
  {
    name: "Để nguội và bày cùng mít",
    text: "Chờ chè nguội bớt mới cho mít xé sợi vào để mít giữ mùi thơm và không bị mềm. Khi dùng múc ra ly, thêm đá viên và ít nước cốt dừa nếu thích vị béo nhẹ.",
  },
];

const recipeJsonLd = {
  "@context": "https://schema.org",
  "@type": "Recipe",
  name: "Chè hạt đác thanh mát",
  description:
    "Cách nấu chè hạt đác đơn giản tại nhà cùng mít tươi, nhãn nhục và nước đường phèn lá dứa.",
  image: [`${SITE_URL}/images/gallery/che-hat-dac.jpg`],
  author: { "@type": "Organization", name: "Đác Tươi" },
  datePublished: "2026-12-22",
  prepTime: "PT20M",
  cookTime: "PT15M",
  totalTime: "PT35M",
  recipeCuisine: "Vietnamese",
  recipeCategory: "Chè & tráng miệng",
  keywords: "chè hạt đác, cách nấu chè hạt đác, chè mít đác",
  recipeYield: "5–6 ly chè",
  recipeIngredient: INGREDIENTS,
  recipeInstructions: STEPS.map((step) => ({
    "@type": "HowToStep",
    name: step.name,
    text: step.text,
  })),
};

export default function CachNauCheHatDacPage() {
  return (
    <main className="paper-surface min-h-screen">
      <Navbar />
      <ArticleHeader
        kicker="Công thức"
        title="Cách nấu chè hạt đác thanh mát tại nhà"
        intro="Một ly chè hạt đác mát lạnh với vị ngọt dịu của đường phèn, giòn dai của hạt đác mới và hương thơm đặc trưng của mít chín luôn là món giải nhiệt dễ nấu cho cả gia đình."
        readTime="5 phút đọc"
        updatedAt="22/12/2026"
        breadcrumb={[{ name: "Cách nấu chè hạt đác", href: "/cach-nau-che-hat-dac" }]}
      />

      <article className="py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-5 font-body text-forest-800 md:px-8">
          <figure>
            <div className="relative aspect-[16/10] overflow-hidden rounded-organic bg-ivory-200">
              <Image
                src="/images/gallery/che-hat-dac.jpg"
                alt="Ly chè hạt đác thanh mát với topping tự nhiên"
                fill
                priority
                sizes="(min-width: 768px) 720px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-forest-500">
              Nên dùng hạt đác size lớn để chè nhìn đầy đặn và giòn sần sật rõ hơn.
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
              Cách nấu từng bước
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

          <section className="mt-12 border-t border-forest-900/12 pt-8">
            <h2 className="font-display text-2xl font-normal text-forest-900 md:text-3xl">
              Biến tấu ngon miệng khác
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-forest-700">
              Nếu bạn thích vị chua ngọt đậm đà hơn, có thể cho 1–2 muỗng{" "}
              <a
                href="/cach-lam-hat-dac-rim-dua"
                className="editorial-link font-medium text-forest-900"
              >
                hạt đác rim dứa
              </a>{" "}
              lên trên sữa chua hoặc đá bào. Xem thêm{" "}
              <a
                href="/hat-dac-tuoi-an-voi-gi"
                className="editorial-link font-medium text-forest-900"
              >
                hạt đác tươi ăn với gì ngon
              </a>{" "}
              để đổi món mỗi tuần.
            </p>
          </section>
        </div>
      </article>

      <RelatedArticles currentSlug="cach-nau-che-hat-dac" />
      <ArticleCTA />
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeJsonLd) }}
      />
    </main>
  );
}
