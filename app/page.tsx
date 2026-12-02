import type { Metadata } from "next";
import TravelApp from "@/app/components/TravelApp";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Khám Phá Tây Ninh | Bảng giá vé cáp treo Núi Bà Đen & Cẩm nang du lịch",
  absoluteTitle: true,
  description:
    "Cập nhật bảng giá vé cáp treo Sun World Núi Bà Đen áp dụng từ 30/11/2026, đặt vé QR online uy tín qua Zalo 0584.556.556, cẩm nang du lịch, điểm đến, tour, thuê xe VF3 và đặc sản Tây Ninh.",
  path: "/",
  image: "/bang-gia-ve-sun-world-2026.jpg",
  keywords: [
    "bảng giá vé cáp treo Núi Bà Đen 2026",
    "đặt vé cáp treo Sun World qua Zalo",
    "tayninh.lnm.vn",
  ],
});

export default function HomePage() {
  return <TravelApp initialTab="home" />;
}
