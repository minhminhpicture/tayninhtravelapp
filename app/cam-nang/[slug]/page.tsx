import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TravelApp from "@/app/components/TravelApp";
import { buildArticleJsonLd, buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { guideArticles } from "@/lib/travel-data";

export function generateStaticParams() {
  return guideArticles.map((article) => ({ slug: article.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = guideArticles.find((g) => g.id === slug);
  if (!article) return {};

  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/cam-nang/${article.id}`,
    image: article.image,
    keywords: [article.badge, "Cẩm nang Tây Ninh", "Sun World Ba Den Mountain"],
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = guideArticles.find((g) => g.id === slug);
  if (!article) notFound();

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Trang chủ", path: "/" },
    { name: "Cẩm nang", path: "/cam-nang" },
    { name: article.title, path: `/cam-nang/${article.id}` },
  ]);
  const articleLd = buildArticleJsonLd(article);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumb, articleLd]) }}
      />
      <TravelApp initialTab="guide" detailGuideId={article.id} />
    </>
  );
}
