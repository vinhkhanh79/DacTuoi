import type { Metadata, Viewport } from "next";
import "./globals.css";
import MobileQuickBar from "@/components/MobileQuickBar";

const SITE_URL = "https://dactuoi.shop";

export const viewport: Viewport = {
  themeColor: "#152115",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hạt Đác Tươi Nguyên Chất | Giao Tận Nơi Tại TP.HCM — Đác Tươi",
    template: "%s | Đác Tươi",
  },
  description:
    "Hạt đác tươi nguyên chất, giòn dai tự nhiên, không tẩy trắng, không chất bảo quản. Size trung 50.000đ/kg, size lớn 55.000đ/kg. Giao tận nơi tại TP.HCM.",
  keywords: [
    "hạt đác tươi",
    "mua hạt đác tươi tphcm",
    "hạt đác tươi giá bao nhiêu",
    "hạt đác rim dứa",
    "hạt đác rim đường phèn",
    "chè hạt đác",
    "sỉ hạt đác tươi",
    "đác tươi nguyên chất",
  ],
  authors: [{ name: "Đác Tươi", url: SITE_URL }],
  creator: "Đác Tươi",
  publisher: "Đác Tươi",
  formatDetection: {
    telephone: true,
    address: true,
    email: false,
  },
  openGraph: {
    title: "Hạt Đác Tươi Nguyên Chất | Đác Tươi",
    description:
      "Hạt đác tươi giòn dai tự nhiên, sơ chế trong ngày, không tẩy trắng. Giá 50.000đ–55.000đ/kg, giao tận nơi tại TP.HCM.",
    url: SITE_URL,
    siteName: "Đác Tươi",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Hạt đác tươi nguyên chất từ Đác Tươi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hạt Đác Tươi Nguyên Chất | Đác Tươi",
    description:
      "Hạt đác tươi giòn dai tự nhiên, sơ chế trong ngày, giao tận nơi tại TP.HCM.",
    images: ["/images/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      "vi-VN": SITE_URL,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Đác Tươi",
      alternateName: "Hạt Đác Tươi",
      url: SITE_URL,
      inLanguage: "vi-VN",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: "Đác Tươi",
      description:
        "Cửa hàng chuyên cung cấp hạt đác tươi nguyên chất, sơ chế trong ngày, không chất bảo quản tại TP. Hồ Chí Minh.",
      image: `${SITE_URL}/images/og-cover.jpg`,
      telephone: "+84378259987",
      priceRange: "50.000₫–55.000₫ / kg",
      areaServed: {
        "@type": "City",
        name: "Thành phố Hồ Chí Minh",
      },
      sameAs: ["https://t.me/dactuoi", "https://zalo.me/0378259987"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Công viên phần mềm Quang Trung (QTSC)",
        addressLocality: "Phường Trung Mỹ Tây",
        addressRegion: "Thành phố Hồ Chí Minh",
        addressCountry: "VN",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "07:00",
        closes: "20:00",
      },
      url: SITE_URL,
    },
    {
      "@type": "Product",
      "@id": `${SITE_URL}/#product`,
      name: "Hạt đác tươi nguyên chất",
      description:
        "Hạt đác tươi nguyên chất, giòn dai tự nhiên, không tẩy trắng, không chất bảo quản, thích hợp rim dứa, rim đường phèn, nấu chè và trộn sữa chua.",
      brand: {
        "@type": "Brand",
        name: "Đác Tươi",
      },
      category: "Thực phẩm & Đồ uống > Nông sản tươi",
      image: [
        `${SITE_URL}/images/product/macro-hat-dac.jpg`,
        `${SITE_URL}/images/product/hat-dac-tren-tay.jpg`,
      ],
      url: `${SITE_URL}/#san-pham`,
      offers: [
        {
          "@type": "Offer",
          name: "Hạt đác tươi — size trung",
          priceCurrency: "VND",
          price: "50000",
          unitCode: "KGM",
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          seller: { "@id": `${SITE_URL}/#business` },
          url: `${SITE_URL}/#san-pham`,
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "VN",
              addressRegion: "Thành phố Hồ Chí Minh",
            },
            deliveryTime: {
              "@type": "ShippingDeliveryTime",
              handlingTime: {
                "@type": "QuantitativeValue",
                minValue: 0,
                maxValue: 1,
                unitCode: "DAY",
              },
              transitTime: {
                "@type": "QuantitativeValue",
                minValue: 1,
                maxValue: 2,
                unitCode: "DAY",
              },
            },
          },
        },
        {
          "@type": "Offer",
          name: "Hạt đác tươi — size lớn",
          priceCurrency: "VND",
          price: "55000",
          unitCode: "KGM",
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          seller: { "@id": `${SITE_URL}/#business` },
          url: `${SITE_URL}/#san-pham`,
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "VN",
              addressRegion: "Thành phố Hồ Chí Minh",
            },
            deliveryTime: {
              "@type": "ShippingDeliveryTime",
              handlingTime: {
                "@type": "QuantitativeValue",
                minValue: 0,
                maxValue: 1,
                unitCode: "DAY",
              },
              transitTime: {
                "@type": "QuantitativeValue",
                minValue: 1,
                maxValue: 2,
                unitCode: "DAY",
              },
            },
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body pb-16 md:pb-0">
        {children}
        <MobileQuickBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
