import type { Metadata } from "next";
import TravelApp from "@/app/components/TravelApp";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cẩm nang du lịch Tây Ninh & Sun World Ba Den Mountain từ A-Z",
  description:
    "Bí kíp khám phá Sun World Núi Bà Đen: bảng giá vé cáp treo từ 30/11/2026, tuyến Vân Sơn, Chùa Hang, Tâm An, Buffet Vân Sơn, Show Nhạc Nước 17h00, Lễ Dâng Đèn và mẹo săn mây.",
  path: "/cam-nang",
  image: "/cable-car.jpg",
  keywords: [
    "cẩm nang du lịch Tây Ninh",
    "kinh nghiệm đi Núi Bà Đen",
    "Show Nhạc Nước Di Lặc",
    "Lễ Dâng Đèn Núi Bà Đen",
  ],
});

export default function GuideRoutePage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Trang chủ", path: "/" },
    { name: "Cẩm nang", path: "/cam-nang" },
  ]);
  const faqLd = buildFaqJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumb, faqLd]) }}
      />
      <TravelApp initialTab="guide" />
    </>
  );
}
