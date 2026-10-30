import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const siteUrl = "https://tayninh.lnm.vn";
const socialProfiles = [
  "https://www.tiktok.com/@tayninhtrips",
  "https://www.facebook.com/tayninhtrip",
  "https://www.facebook.com/groups/253074593088919",
];

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const title = "Khám Phá Tây Ninh | Cẩm nang du lịch, Cáp treo Núi Bà Đen & Đặc sản";
const description = "Cẩm nang du lịch Tây Ninh & Sun World Núi Bà Đen 2026: Giá vé cáp treo QR, Tượng Phật Bà 72m, Tượng Di Lặc, Show Nhạc Nước 17h00, Lễ Dâng Đèn, đặt tour, thuê xe VinFast VF3 và mua đặc sản.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Khám Phá Tây Ninh" },
  description,
  authors: [{ name: "Tây Ninh Trips", url: socialProfiles[0] }],
  creator: "Tây Ninh Trips",
  publisher: "Khám Phá Tây Ninh",
  applicationName: "Khám Phá Tây Ninh",
  category: "travel",
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Tây Ninh" },
  formatDetection: { telephone: false, address: false, email: false },
  icons: { icon: "/icon-192.png", apple: "/icon-192.png" },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "none",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Khám Phá Tây Ninh",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/og.png", width: 1731, height: 909, alt: "Khám Phá Tây Ninh – Cẩm nang du lịch Núi Bà Đen, tour và đặc sản" }],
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
  return (
    <html lang="vi">
      <head>
        <meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex" />
        <meta name="googlebot" content="noindex, nofollow, noarchive, nosnippet, noimageindex" />
      </head>
      <body className={beVietnamPro.variable}>
        {children}
      </body>
    </html>
  );
}
