import type { Metadata } from "next";
import TravelApp from "@/app/components/TravelApp";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Điểm đến đã lưu",
  description: "Danh sách các điểm đến yêu thích tại Tây Ninh mà bạn đã lưu trên thiết bị.",
  path: "/da-luu",
  noIndex: true,
});

export default function SavedPage() {
  return <TravelApp initialTab="saved" />;
}
