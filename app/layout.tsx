import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { buildWebsiteJsonLd } from "@/lib/seo";
import { SITE_URL, socialChannels } from "@/lib/travel-data";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const title = "Khám Phá Tây Ninh | Cẩm nang du lịch, Cáp treo Núi Bà Đen & Đặc sản";
const description =
  "Cẩm nang du lịch Tây Ninh & Sun World Núi Bà Đen: Bảng giá vé cáp treo áp dụng từ 30/11/2026, đặt vé QR qua Zalo 0584.556.556, Tượng Phật Bà 72m, Show Nhạc Nước 17h00, tour, thuê xe VinFast VF3 và đặc sản.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Khám Phá Tây Ninh" },
  description,
  authors: [{ name: "Tây Ninh Trips", url: socialChannels[1]?.url }],
  creator: "Tây Ninh Trips",
  publisher: "Khám Phá Tây Ninh",
  applicationName: "Khám Phá Tây Ninh",
  category: "travel",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Tây Ninh" },
  formatDetection: { telephone: false, address: false, email: false },
  icons: { icon: "/icon-192.png", apple: "/icon-192.png" },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "Khám Phá Tây Ninh",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 909,
        alt: "Khám Phá Tây Ninh – Cẩm nang du lịch Núi Bà Đen, tour và đặc sản",
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: "#0b3b2e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const websiteJsonLd = buildWebsiteJsonLd();

  return (
    <html lang="vi">
      <body className={beVietnamPro.variable}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
