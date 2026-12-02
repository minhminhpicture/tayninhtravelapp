import type { Metadata } from "next";
import TravelApp from "@/app/components/TravelApp";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Lịch trình du lịch Tây Ninh 1 ngày thông minh – Tự chọn điểm đến",
  description:
    "Tự thiết kế lịch trình tham quan Tây Ninh 1 ngày linh hoạt theo khung giờ sáng – trưa – chiều: Núi Bà Đen, Tòa Thánh Tây Ninh, Chùa Gò Kén, Tháp Bình Thạnh.",
  path: "/lich-trinh",
  image: "/destinations/mia-toa-thanh.jpg",
  keywords: ["lịch trình đi Tây Ninh 1 ngày", "kế hoạch du lịch Tây Ninh"],
});

export default function PlanPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Trang chủ", path: "/" },
    { name: "Lịch trình", path: "/lich-trinh" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <TravelApp initialTab="plan" />
    </>
  );
}
