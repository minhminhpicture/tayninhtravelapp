import type { Metadata } from "next";
import TravelApp from "@/app/components/TravelApp";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Lễ hội văn hóa Tây Ninh – Tự động cập nhật theo Lịch Âm Việt Nam",
  description:
    "Tra cứu lịch lễ hội tâm linh Tây Ninh theo Âm lịch & Dương lịch chính xác: Hội Xuân Núi Bà Đen, Đại lễ Hội Yến Diêu Trì Cung, Lễ vía Bà Linh Sơn Thánh Mẫu, Đại lễ vía Đức Chí Tôn.",
  path: "/le-hoi",
  image: "/events/via-ba-linh-son.jpg",
  keywords: ["lễ hội Tây Ninh", "Hội Xuân Núi Bà Đen", "Hội Yến Diêu Trì Cung", "Lễ vía Bà"],
});

export default function EventsRoutePage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Trang chủ", path: "/" },
    { name: "Lễ hội", path: "/le-hoi" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <TravelApp initialTab="events" />
    </>
  );
}
