import type { Metadata } from "next";
import TravelApp from "@/app/components/TravelApp";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Thuê xe máy & VinFast VF3 tại Tây Ninh – Đặt lịch & Báo giá nhanh",
  description:
    "Dịch vụ cho thuê xe máy và ô tô điện VinFast VF3 tại Tây Ninh giao xe tận nơi. Kiểm tra lịch trống, tạo báo giá nhanh và xác nhận trực tiếp qua Zalo 0584.556.556.",
  path: "/thue-xe",
  image: "/vehicle.png",
  keywords: ["thuê xe máy Tây Ninh", "thuê xe VinFast VF3 Tây Ninh", "thuê xe đi Núi Bà Đen"],
});

export default function RentalPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Trang chủ", path: "/" },
    { name: "Thuê xe", path: "/thue-xe" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <TravelApp initialTab="rental" />
    </>
  );
}
