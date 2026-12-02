import type { Metadata } from "next";
import TravelApp from "@/app/components/TravelApp";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Bảng giá vé cáp treo Núi Bà Đen Sun World mới nhất 30/11/2026",
  description:
    "Bảng giá vé cáp treo Sun World Ba Den Mountain áp dụng từ 30/11/2026: Tuyến Đỉnh Vân Sơn 450k, Chùa Hang 250k, Combo Đỉnh + Chùa 650k, Combo Buffet, Vé sau 17h & Vé Người dân Tây Ninh. Đặt vé QR uy tín qua Zalo 0584.556.556.",
  path: "/ve-cap-treo",
  image: "/bang-gia-ve-sun-world-2026.jpg",
  keywords: [
    "bảng giá vé cáp treo Núi Bà Đen",
    "vé cáp treo Vân Sơn",
    "vé cáp treo Chùa Hang",
    "vé combo buffet Vân Sơn",
    "đặt vé cáp treo Zalo 0584556556",
  ],
});

export default function CableCarTicketsPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Trang chủ", path: "/" },
    { name: "Vé cáp treo", path: "/ve-cap-treo" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <TravelApp initialTab="tickets" />
    </>
  );
}
