import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleHeader from "@/components/content/ArticleHeader";
import ArticleCTA from "@/components/content/ArticleCTA";
import RelatedArticles from "@/components/content/RelatedArticles";
import { SITE_URL } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Cách Làm Hạt Đác Rim Dứa (Thơm) Giòn Dai, Vàng Óng",
  description:
    "Hướng dẫn cách làm hạt đác rim dứa chuẩn vị miền Trung tại nhà: tỷ lệ đường vừa ăn, mẹo sơ chế hết nhớt, rim dứa vàng óng giòn sần sật không bị nát.",
  alternates: { canonical: "/cach-lam-hat-dac-rim-dua" },
  openGraph: {
    title: "Cách Làm Hạt Đác Rim Dứa Giòn Dai, Vàng Óng | Đác Tươi",
    description:
      "Công thức hạt đác rim dứa (thơm) chua ngọt thanh mát, giữ trọn độ giòn dai tự nhiên.",
    url: "/cach-lam-hat-dac-rim-dua",
    type: "article",
    images: [{ url: "/images/gallery/rim-dua.jpg", width: 1200, height: 800, alt: "Hạt đác rim dứa vàng óng" }],
  },
};

const INGREDIENTS = [
  "1 kg hạt đác tươi (size trung thấm sốt đều, size lớn ăn đã miệng)",
  "1/2 trái dứa chín vừa (thơm mật), gọt mắt sạch",
  "200g – 250g đường phèn hoặc đường cát vàng (gia giảm theo khẩu vị)",
  "1/2 muỗng cà phê muối hạt để rửa và cân bằng vị",
  "1 ít gừng tươi đập dập (tùy chọn, giúp thơm ấm)",
];

const STEPS = [
  {
    name: "Rửa sạch và chần sơ hạt đác",
    text: "Rửa hạt đác tươi 2–3 lần với nước sạch cho hết nhớt. Đun sôi nồi nước với một nhúm muối, cho hạt đác vào chần khoảng 2 phút rồi vớt ra xả nước lạnh, để thật ráo. Bước này giúp hạt sạch mùi và giòn hơn khi rim.",
  },
  {
    name: "Chuẩn bị phần dứa (thơm)",
    text: "Chia dứa làm hai phần: một nửa xay nhuyễn để tạo màu vàng óng và nước sốt thơm, nửa còn lại cắt hạt lựu hoặc lát mỏng để khi ăn có thêm miếng dứa chua ngọt.",
  },
  {
    name: "Ướp đường trước khi rim",
    text: "Trộn đều hạt đác đã ráo với dứa xay, dứa cắt nhỏ và đường phèn/đường vàng. Ướp khoảng 30–45 phút cho đường tan hẳn và thấm vào hạt.",
  },
  {
    name: "Rim ở lửa nhỏ đến khi sánh nhẹ",
    text: "Bắc chảo đáy dày lên bếp, đun lửa vừa cho hỗn hợp sôi rồi hạ lửa nhỏ. Đảo nhẹ tay định kỳ khoảng 15–20 phút đến khi nước dứa sánh lại, bám đều và trong bóng quanh hạt đác thì tắt bếp.",
  },
  {
    name: "Để nguội và cất tủ lạnh",
    text: "Chờ hạt đác rim dứa nguội hẳn rồi cho vào hũ thủy tinh kín. Bảo quản ngăn mát tủ lạnh dùng ngon nhất trong 5–7 ngày cùng sữa chua, trà trái cây hoặc đá bào.",
  },
];

const recipeJsonLd = {
  "@context": "https://schema.org",
  "@type": "Recipe",
  name: "Hạt đác rim dứa (thơm)",
  description:
    "Công thức làm hạt đác rim dứa vàng óng, giòn dai tự nhiên và vị chua ngọt dễ ăn tại nhà.",
  image: [`${SITE_URL}/images/gallery/rim-dua.jpg`],
  author: { "@type": "Organization", name: "Đác Tươi" },
  datePublished: "2026-12-22",
  prepTime: "PT40M",
  cookTime: "PT20M",
  totalTime: "PT60M",
  recipeCuisine: "Vietnamese",
  recipeCategory: "Món tráng miệng",
  keywords: "hạt đác rim dứa, hạt đác rim thơm, cách làm hạt đác rim dứa",
  recipeYield: "6–8 phần ăn",
  recipeIngredient: INGREDIENTS,
  recipeInstructions: STEPS.map((step) => ({
    "@type": "HowToStep",
    name: step.name,
    text: step.text,
  })),
};

export default function CachLamHatDacRimDuaPage() {
  return (
    <main className="paper-surface min-h-screen">
      <Navbar />
      <ArticleHeader
        kicker="Công thức"
        title="Cách làm hạt đác rim dứa (thơm) giòn dai, vàng óng"
        intro="Hạt đác rim dứa là món được tìm kiếm nhiều nhất mỗi khi trời Sài Gòn vào mùa nắng. Bí quyết nằm ở việc chọn hạt đác tươi không tẩy trắng, chần sơ đúng thời gian và rim ở lửa nhỏ để sốt sánh bóng."
        readTime="5 phút đọc"
        updatedAt="22/12/2026"
        breadcrumb={[
          { name: "Cách làm hạt đác rim dứa", href: "/cach-lam-hat-dac-rim-dua" },
        ]}
      />

      <article className="py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-5 font-body text-forest-800 md:px-8">
          <figure>
            <div className="relative aspect-[16/10] overflow-hidden rounded-organic bg-ivory-200">
              <Image
                src="/images/gallery/rim-dua.jpg"
                alt="Hạt đác rim dứa thành phẩm màu vàng óng"
                fill
                priority
                sizes="(min-width: 768px) 720px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-forest-500">
              Hạt đác rim dứa đạt chuẩn sẽ trong bóng, dẻo giòn và thơm mùi dứa chín tự nhiên.
            </figcaption>
          </figure>

          <section className="mt-12 border-t border-forest-900/12 pt-8">
            <h2 className="font-display text-2xl font-normal text-forest-900 md:text-3xl">
              Nguyên liệu chuẩn bị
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
            <p className="mt-4 text-sm text-forest-600">
              Bạn chưa biết nên chọn size nào? Xem thêm{" "}
              <a href="/cach-chon-hat-dac-tuoi-ngon" className="editorial-link font-medium text-forest-900">
                cách chọn hạt đác tươi ngon
              </a>{" "}
              trước khi nấu.
            </p>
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
              Mẹo nhỏ để hạt không bị cứng hay chảy nước
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-forest-700">
              <li>
                <strong>Không rim quá cạn:</strong> Khi còn nóng sốt trông hơi lỏng, nhưng lúc để
                nguội trong tủ lạnh đường sẽ tự sánh lại.
              </li>
              <li>
                <strong>Dùng muỗng khô khi múc:</strong> Hũ hạt đác rim có thể giữ thơm ngon đến 7
                ngày trong ngăn mát nếu luôn đậy kín và không dính nước lã.
              </li>
              <li>
                <strong>Đổi vị thanh nhẹ:</strong> Bạn cũng có thể thay một phần dứa bằng chanh dây
                tươi hoặc xem thêm{" "}
                <a
                  href="/cach-lam-hat-dac-rim-duong-phen"
                  className="editorial-link font-medium text-forest-900"
                >
                  cách làm hạt đác rim đường phèn
                </a>
                .
              </li>
            </ul>
          </section>
        </div>
      </article>

      <RelatedArticles currentSlug="cach-lam-hat-dac-rim-dua" />
      <ArticleCTA />
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeJsonLd) }}
      />
    </main>
  );
}
