import type { Metadata } from "next";
import {
  DestinationItem,
  GuideArticle,
  guideFaqs,
  HOTLINE_DISPLAY,
  SITE_URL,
  socialChannels,
} from "@/lib/travel-data";

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/og.png",
  keywords = [],
  noIndex = false,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
  absoluteTitle?: boolean;
}): Metadata {
  const normalizedPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const fullUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [
      "du lịch Tây Ninh",
      "Núi Bà Đen",
      "Sun World Ba Den Mountain",
      "vé cáp treo Núi Bà Đen",
      "Khám Phá Tây Ninh",
      ...keywords,
    ],
    alternates: {
      canonical: normalizedPath,
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
          googleBot: { index: false, follow: true },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName: "Khám Phá Tây Ninh",
      locale: "vi_VN",
      type: "website",
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Khám Phá Tây Ninh",
        description:
          "Ứng dụng & Cẩm nang du lịch Tây Ninh: Bảng giá vé cáp treo Sun World Ba Den Mountain, đặt vé QR qua Zalo, điểm đến, tour, thuê xe và đặc sản Tây Ninh.",
        inLanguage: "vi-VN",
      },
      {
        "@type": "TravelAgency",
        "@id": `${SITE_URL}/#organization`,
        name: "Khám Phá Tây Ninh – Tây Ninh Trips",
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        telephone: `+84${HOTLINE_DISPLAY.replace(/\./g, "").slice(1)}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tây Ninh",
          addressCountry: "VN",
        },
        sameAs: socialChannels.map((c) => c.url),
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildDestinationJsonLd(item: DestinationItem) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: item.name,
    description: item.summary,
    image: `${SITE_URL}${item.image}`,
    url: `${SITE_URL}/kham-pha/${item.id}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: item.address,
      addressLocality: "Tây Ninh",
      addressCountry: "VN",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: Number(item.rating),
      reviewCount: 128,
    },
  };
}

export function buildArticleJsonLd(article: GuideArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    image: `${SITE_URL}${article.image}`,
    url: `${SITE_URL}/cam-nang/${article.id}`,
    author: {
      "@type": "Organization",
      name: "Khám Phá Tây Ninh",
    },
    publisher: {
      "@type": "Organization",
      name: "Khám Phá Tây Ninh",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon-512.png`,
      },
    },
  };
}

export function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guideFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
