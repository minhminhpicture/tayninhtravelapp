import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TravelApp from "@/app/components/TravelApp";
import { buildBreadcrumbJsonLd, buildDestinationJsonLd, buildPageMetadata } from "@/lib/seo";
import { destinations } from "@/lib/travel-data";

export function generateStaticParams() {
  return destinations.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = destinations.find((d) => d.id === slug);
  if (!item) return {};

  return buildPageMetadata({
    title: `${item.name} – ${item.type}`,
    description: `${item.summary} Địa chỉ: ${item.address}. Đánh giá ${item.rating}/5.`,
    path: `/kham-pha/${item.id}`,
    image: item.image,
    keywords: [item.name, item.address, item.type, "du lịch Tây Ninh"],
  });
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = destinations.find((d) => d.id === slug);
  if (!item) notFound();

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Trang chủ", path: "/" },
    { name: "Khám phá", path: "/kham-pha" },
    { name: item.name, path: `/kham-pha/${item.id}` },
  ]);
  const attractionLd = buildDestinationJsonLd(item);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumb, attractionLd]) }}
      />
      <TravelApp initialTab="explore" detailDestinationId={item.id} />
    </>
  );
}
