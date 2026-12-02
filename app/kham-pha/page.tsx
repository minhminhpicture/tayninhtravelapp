import type { Metadata } from "next";
import TravelApp from "@/app/components/TravelApp";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Khám phá Tây Ninh – Điểm đến nổi bật & Thời gian thực",
  description:
    "Khám phá các điểm đến nổi tiếng tại Tây Ninh: Núi Bà Đen, Tòa Thánh Tây Ninh, Chùa Gò Kén, Hồ Dầu Tiếng, Tháp Bình Thạnh, Ma Thiên Lãnh kèm trạng thái cáp treo và săn mây real-time.",
  path: "/kham-pha",
  image: "/destinations/mia-nui-ba-den.jpg",
  keywords: ["địa điểm du lịch Tây Ninh", "Tòa Thánh Tây Ninh", "Hồ Dầu Tiếng", "Ma Thiên Lãnh"],
});

export default function ExplorePage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Trang chủ", path: "/" },
    { name: "Khám phá", path: "/kham-pha" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <TravelApp initialTab="explore" />
    </>
  );
}
