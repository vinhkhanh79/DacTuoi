export type ArticleCategory =
  | "Kiến thức"
  | "Công thức"
  | "Chọn & bảo quản"
  | "Mua hàng & giao nhận";

export type ArticleMeta = {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  category: ArticleCategory;
  image: string;
  imageAlt: string;
  readTime: string;
  publishedAt: string; // YYYY-MM-DD
  updatedAt: string; // YYYY-MM-DD
  priority: number;
  changeFrequency: "weekly" | "monthly";
  tags: string[];
};

export const SITE_URL = "https://dactuoi.shop";

export const ARTICLES: ArticleMeta[] = [
  {
    slug: "hat-dac-tuoi-gia-bao-nhieu",
    href: "/hat-dac-tuoi-gia-bao-nhieu",
    title: "Hạt đác tươi giá bao nhiêu? Bảng giá mới nhất",
    shortTitle: "Hạt đác tươi giá bao nhiêu?",
    excerpt:
      "Cập nhật giá hạt đác tươi theo size trung, size lớn và các yếu tố ảnh hưởng đến giá theo mùa vụ.",
    category: "Mua hàng & giao nhận",
    image: "/images/product/macro-hat-dac.jpg",
    imageAlt: "Cận cảnh hạt đác tươi nguyên chất",
    readTime: "4 phút đọc",
    publishedAt: "2026-04-10",
    updatedAt: "2026-12-22",
    priority: 0.9,
    changeFrequency: "weekly",
    tags: ["gia-ca", "mua-hang"],
  },
  {
    slug: "hat-dac-tuoi-tphcm",
    href: "/hat-dac-tuoi-tphcm",
    title: "Mua hạt đác tươi tại TP.HCM — giao tận nơi trong ngày",
    shortTitle: "Hạt đác tươi TP.HCM",
    excerpt:
      "Thông tin đặt mua hạt đác tươi tại TP. Hồ Chí Minh, khu vực giao nhanh và cách kiểm tra độ tươi khi nhận hàng.",
    category: "Mua hàng & giao nhận",
    image: "/images/product/hat-dac-tren-tay.jpg",
    imageAlt: "Hạt đác tươi giao tận nơi tại TP.HCM",
    readTime: "4 phút đọc",
    publishedAt: "2026-04-12",
    updatedAt: "2026-12-22",
    priority: 0.9,
    changeFrequency: "weekly",
    tags: ["mua-hang", "tphcm"],
  },
  {
    slug: "hat-dac-tuoi-si-cho-quan",
    href: "/hat-dac-tuoi-si-cho-quan",
    title: "Nguồn sỉ hạt đác tươi cho quán chè, trà sữa tại TP.HCM",
    shortTitle: "Sỉ hạt đác tươi cho quán",
    excerpt:
      "Kinh nghiệm nhập sỉ hạt đác tươi ổn định cho quán nước, quán chè, sữa chua: cách chọn size, bảo quản số lượng lớn và đặt lịch giao định kỳ.",
    category: "Mua hàng & giao nhận",
    image: "/images/nature/cay-dac-buong-ngang.jpg",
    imageAlt: "Buồng trái đác tự nhiên cung cấp sỉ cho quán",
    readTime: "5 phút đọc",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    priority: 0.85,
    changeFrequency: "weekly",
    tags: ["mua-hang", "si", "tphcm"],
  },
  {
    slug: "cach-lam-hat-dac-rim-dua",
    href: "/cach-lam-hat-dac-rim-dua",
    title: "Cách làm hạt đác rim dứa (thơm) giòn dai, vàng óng không bị nát",
    shortTitle: "Cách làm hạt đác rim dứa",
    excerpt:
      "Công thức hạt đác rim dứa chuẩn vị miền Trung: tỷ lệ đường vừa ăn, mẹo chần sơ để hạt giữ độ giòn sần sật và thơm lừng.",
    category: "Công thức",
    image: "/images/gallery/rim-dua.jpg",
    imageAlt: "Chén hạt đác rim dứa vàng óng",
    readTime: "5 phút đọc",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    priority: 0.85,
    changeFrequency: "monthly",
    tags: ["cong-thuc", "rim", "mon-ngon"],
  },
  {
    slug: "cach-lam-hat-dac-rim-chanh-day",
    href: "/cach-lam-hat-dac-rim-chanh-day",
    title: "Cách làm hạt đác rim chanh dây chua ngọt, thơm lừng tại nhà",
    shortTitle: "Hạt đác rim chanh dây",
    excerpt:
      "Công thức hạt đác rim chanh dây vàng ươm, chua thanh dịu nhẹ, giữ nguyên độ giòn sần sật — ăn kèm sữa chua hay trà đá đều cực cuốn.",
    category: "Công thức",
    image: "/images/gallery/rim-chanh-day.jpg",
    imageAlt: "Chén hạt đác rim chanh dây sóng sánh trong chén gốm",
    readTime: "4 phút đọc",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    priority: 0.85,
    changeFrequency: "monthly",
    tags: ["cong-thuc", "rim", "mon-ngon"],
  },
  {
    slug: "hat-dac-rim-de-duoc-bao-lau",
    href: "/hat-dac-rim-de-duoc-bao-lau",
    title: "Hạt đác rim để được bao lâu? Mẹo giữ không bị chua, chảy nước",
    shortTitle: "Hạt đác rim để được bao lâu?",
    excerpt:
      "Thời gian bảo quản hạt đác rim dứa, rim đường phèn, rim chanh dây trong ngăn mát và ngăn đông, kèm dấu hiệu nhận biết khi hạt không còn ngon.",
    category: "Chọn & bảo quản",
    image: "/images/gallery/cach-lam-hat-dac-rim-duong.webp",
    imageAlt: "Hũ hạt đác rim bảo quản đúng cách",
    readTime: "4 phút đọc",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    priority: 0.8,
    changeFrequency: "monthly",
    tags: ["bao-quan", "rim"],
  },
  {
    slug: "mua-hat-dac-tuoi-quan-12-go-vap",
    href: "/mua-hat-dac-tuoi-quan-12-go-vap",
    title: "Mua hạt đác tươi gần QTSC, Trung Mỹ Tây (Quận 12 cũ) & Gò Vấp",
    shortTitle: "Hạt đác tươi Quận 12 & Gò Vấp",
    excerpt:
      "Địa chỉ lấy hạt đác tươi ngay khu vực Công viên phần mềm Quang Trung (QTSC), giao nhanh sang Gò Vấp, Tân Bình, Hóc Môn với giá gốc 50.000đ–55.000đ/kg.",
    category: "Mua hàng & giao nhận",
    image: "/images/product/hat-dac-tren-tay.jpg",
    imageAlt: "Hạt đác tươi giao nhanh khu vực Trung Mỹ Tây và Gò Vấp",
    readTime: "3 phút đọc",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    priority: 0.85,
    changeFrequency: "weekly",
    tags: ["mua-hang", "tphcm"],
  },
  {
    slug: "cach-lam-hat-dac-rim-duong-phen",
    href: "/cach-lam-hat-dac-rim-duong-phen",
    title: "Cách làm hạt đác rim đường phèn thơm mùi lá dứa",
    shortTitle: "Hạt đác rim đường phèn",
    excerpt:
      "Hướng dẫn từng bước làm hạt đác rim đường phèn thanh ngọt, thơm dịu lá dứa, dễ làm ngay tại nhà.",
    category: "Công thức",
    image: "/images/gallery/cach-lam-hat-dac-rim-duong.webp",
    imageAlt: "Hạt đác rim đường phèn lá dứa",
    readTime: "4 phút đọc",
    publishedAt: "2026-04-08",
    updatedAt: "2026-12-22",
    priority: 0.8,
    changeFrequency: "monthly",
    tags: ["cong-thuc", "rim", "mon-ngon"],
  },
  {
    slug: "cach-nau-che-hat-dac",
    href: "/cach-nau-che-hat-dac",
    title: "Cách nấu chè hạt đác thanh mát tại nhà (mix mít, nhãn, thạch)",
    shortTitle: "Cách nấu chè hạt đác",
    excerpt:
      "Công thức chè hạt đác mát lạnh cho ngày nắng Sài Gòn, kết hợp mít tươi, nhãn nhục và nước cốt dừa béo nhẹ.",
    category: "Công thức",
    image: "/images/gallery/che-hat-dac.jpg",
    imageAlt: "Ly chè hạt đác thanh mát",
    readTime: "5 phút đọc",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    priority: 0.85,
    changeFrequency: "monthly",
    tags: ["cong-thuc", "che", "mon-ngon"],
  },
  {
    slug: "hat-dac-tuoi-an-voi-gi",
    href: "/hat-dac-tuoi-an-voi-gi",
    title: "Hạt đác tươi ăn với gì ngon? 7 gợi ý dễ làm",
    shortTitle: "Hạt đác tươi ăn với gì?",
    excerpt:
      "Từ rim chanh dây, rim dứa đến sữa chua, trái cây dầm và chè mát lạnh — cách kết hợp hạt đác ngon miệng nhất.",
    category: "Công thức",
    image: "/images/gallery/trai-cay-hat-dac.jpg",
    imageAlt: "Tô trái cây dầm hạt đác tươi",
    readTime: "4 phút đọc",
    publishedAt: "2026-04-15",
    updatedAt: "2026-12-22",
    priority: 0.75,
    changeFrequency: "monthly",
    tags: ["mon-ngon", "cong-thuc"],
  },
  {
    slug: "cach-chon-hat-dac-tuoi-ngon",
    href: "/cach-chon-hat-dac-tuoi-ngon",
    title: "Cách chọn hạt đác tươi ngon, không tẩy trắng",
    shortTitle: "Cách chọn hạt đác ngon",
    excerpt:
      "Mẹo nhận biết hạt đác tươi tự nhiên qua màu sắc, độ giòn, mùi thơm và tránh mua phải hàng cũ hoặc tẩy trắng.",
    category: "Chọn & bảo quản",
    image: "/images/product/macro-hat-dac.jpg",
    imageAlt: "Nhận biết hạt đác tươi tự nhiên",
    readTime: "4 phút đọc",
    publishedAt: "2026-04-06",
    updatedAt: "2026-12-22",
    priority: 0.75,
    changeFrequency: "monthly",
    tags: ["chon-hang", "bao-quan"],
  },
  {
    slug: "cach-bao-quan-hat-dac-tuoi",
    href: "/cach-bao-quan-hat-dac-tuoi",
    title: "Cách bảo quản hạt đác tươi giữ độ giòn lâu ngày",
    shortTitle: "Cách bảo quản hạt đác",
    excerpt:
      "Cách cất hạt đác tươi trong ngăn mát, ngăn đông và bảo quản hạt đác đã rim để không bị chua hay nhớt.",
    category: "Chọn & bảo quản",
    image: "/images/gallery/rim-chanh-day.jpg",
    imageAlt: "Hạt đác rim chanh dây bảo quản trong chén gốm",
    readTime: "4 phút đọc",
    publishedAt: "2026-04-05",
    updatedAt: "2026-12-22",
    priority: 0.7,
    changeFrequency: "monthly",
    tags: ["bao-quan", "chon-hang"],
  },
  {
    slug: "hat-dac-tuoi-la-gi",
    href: "/hat-dac-tuoi-la-gi",
    title: "Hạt đác tươi là gì? Nguồn gốc & cách phân biệt với thốt nốt",
    shortTitle: "Hạt đác tươi là gì?",
    excerpt:
      "Tìm hiểu hạt đác đến từ cây gì, mùa thu hoạch trong năm và sự khác nhau giữa hạt đác với hạt thốt nốt.",
    category: "Kiến thức",
    image: "/images/nature/cay-dac-buong-doc.jpg",
    imageAlt: "Cây đác và buồng trái trong tự nhiên",
    readTime: "4 phút đọc",
    publishedAt: "2026-04-02",
    updatedAt: "2026-12-22",
    priority: 0.75,
    changeFrequency: "monthly",
    tags: ["kien-thuc"],
  },
  {
    slug: "hat-dac-tuoi-co-tac-dung-gi",
    href: "/hat-dac-tuoi-co-tac-dung-gi",
    title: "Hạt đác tươi có tác dụng gì? Giá trị dinh dưỡng thực tế",
    shortTitle: "Tác dụng của hạt đác tươi",
    excerpt:
      "Những lợi ích tự nhiên của hạt đác khi dùng điều độ trong chế độ ăn uống hằng ngày và lưu ý cho người cần kiêng đường.",
    category: "Kiến thức",
    image: "/images/gallery/sua-chua-hat-dac-6.jpg",
    imageAlt: "Sữa chua hạt đác thanh mát",
    readTime: "4 phút đọc",
    publishedAt: "2026-04-04",
    updatedAt: "2026-12-22",
    priority: 0.75,
    changeFrequency: "monthly",
    tags: ["kien-thuc", "dinh-duong"],
  },
];

export function getRelatedArticles(currentSlug: string, limit = 3): ArticleMeta[] {
  const current = ARTICLES.find((a) => a.slug === currentSlug);
  const others = ARTICLES.filter((a) => a.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  return others
    .map((item) => {
      const sameCategory = item.category === current.category ? 2 : 0;
      const sharedTags = item.tags.filter((t) => current.tags.includes(t)).length;
      return { item, score: sameCategory + sharedTags };
    })
    .sort((a, b) => b.score - a.score || b.item.priority - a.item.priority)
    .slice(0, limit)
    .map((entry) => entry.item);
}

export function getArticleBySlug(slug: string): ArticleMeta | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
