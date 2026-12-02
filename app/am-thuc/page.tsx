import type { Metadata } from "next";
import TravelApp from "@/app/components/TravelApp";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Ẩm thực & Đặc sản Tây Ninh – Ăn gì ngon, mua gì làm quà?",
  description:
    "Khám phá đặc sản trứ danh Tây Ninh: Bánh canh Trảng Bàng, Bò tơ Tây Ninh, Ốc núi Bà Đen, Mãng cầu Bà Đen, Bánh tráng phơi sương, Muối tôm Tây Ninh và các món chay đất Thánh.",
  path: "/am-thuc",
  image: "/foods/banh-canh-trang-bang.jpg",
  keywords: [
    "đặc sản Tây Ninh",
    "bánh canh Trảng Bàng",
    "bò tơ Tây Ninh",
    "bánh tráng phơi sương",
    "muối Tây Ninh",
  ],
});

export default function FoodPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Trang chủ", path: "/" },
    { name: "Ẩm thực", path: "/am-thuc" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <TravelApp initialTab="food" />
    </>
  );
}
