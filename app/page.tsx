import type { Metadata } from "next";
import TravelApp from "@/app/components/TravelApp";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Khám Phá Tây Ninh | Ưu đãi vé cáp treo Núi Bà Đen 200k & Cẩm nang du lịch",
  absoluteTitle: true,
  description:
    "Ưu đãi đặc biệt cuối năm (19/12 – 31/12/2026): Combo Cáp treo Lên Chùa & Đỉnh Núi Bà Đen chỉ 200.000đ, Chợ Lá Bà Đen 26–27/12 & Countdown 31/12. Đặt vé QR uy tín qua Zalo 0584.556.556.",
  path: "/",
  image: "/uu-dai-cap-treo-cuoi-nam-2026.jpg",
  keywords: [
    "ưu đãi vé cáp treo Núi Bà Đen 200k",
    "combo cáp treo lên Chùa và Đỉnh Núi 200000",
    "Chợ Lá Bà Đen 2026",
    "đặt vé cáp treo Zalo 0584556556",
    "tayninh.lnm.vn",
  ],
});

export default function HomePage() {
  return <TravelApp initialTab="home" />;
}
