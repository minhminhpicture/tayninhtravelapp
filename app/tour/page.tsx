import type { Metadata } from "next";
import TravelApp from "@/app/components/TravelApp";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Tour Tây Ninh 1 ngày & 2 ngày 1 đêm – Hành trình trọn gói",
  description:
    "Lịch trình Tour Tây Ninh 2 ngày 1 đêm kết hợp Tòa Thánh Tây Ninh, Chùa Gò Kén, Quần thể Núi Bà Đen, Chùa Thái Sơn và Hồ Dầu Tiếng. Tư vấn đặt tour riêng qua Zalo 0584.556.556.",
  path: "/tour",
  image: "/tour.webp",
  keywords: ["tour Tây Ninh 2 ngày 1 đêm", "tour Núi Bà Đen 1 ngày", "lịch trình du lịch Tây Ninh"],
});

export default function TourPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Trang chủ", path: "/" },
    { name: "Tour Tây Ninh", path: "/tour" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <TravelApp initialTab="tour" />
    </>
  );
}
