
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import {
  CalendarDays,
  Clock3,
  UserRound,
} from "lucide-react";

import { articles } from "@/data/articles";
import ArticleSidebar from "@/components/edukasi/ArticleSidebar";
import ArticleActions from "@/components/edukasi/ArticleActions";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "http://localhost:3000";

const siteName = "Promosi Kesehatan";

/**
 * Mengubah tanggal artikel menjadi format ISO.
 * Mendukung format:
 * - 2026-11-20
 * - 20 Nov 2026
 */
function getArticleDate(date: string): string {
  const months: Record<string, string> = {
    Jan: "01",
    Feb: "02",
    Mar: "03",
    Apr: "04",
    May: "05",
    Jun: "06",
    Jul: "07",
    Aug: "08",
    Sep: "09",
    Oct: "10",
    Nov: "11",
    Dec: "12",
  };

  // Jika sudah menggunakan format YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return date;
  }

  // Mendukung format 20 Nov 2026
  const match = date.match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/);

  if (match) {
    const [, day, month, year] = match;
    const monthNumber = months[month];

    if (monthNumber) {
      return `${year}-${monthNumber}-${day.padStart(2, "0")}`;
    }
  }

  return date;
}

/**
 * Metadata SEO untuk setiap artikel.
 */
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const article = articles.find(
    (item) => item.slug === slug
  );

  if (!article) {
    return {
      title: "Artikel Tidak Ditemukan",
      description: "Artikel yang Anda cari tidak tersedia.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const articleUrl = `${siteUrl}/edukasi/${article.slug}`;

  return {
    title: article.title,
    description: article.excerpt,

    alternates: {
      canonical: `/edukasi/${article.slug}`,
    },

    openGraph: {
      type: "article",
      locale: "id_ID",
      url: articleUrl,
      siteName,
      title: article.title,
      description: article.excerpt,

      publishedTime: `${getArticleDate(article.date)}T00:00:00+07:00`,

      authors: [article.author],

      images: [
        {
          url: article.image,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.image],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
  };
}

/**
 * Membuat halaman statis berdasarkan slug artikel.
 */
export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

/**
 * Structured Data Schema.org.
 */
function ArticleStructuredData({
  article,
}: {
  article: (typeof articles)[number];
}) {
  const articleUrl = `${siteUrl}/edukasi/${article.slug}`;
  const imageUrl = article.image.startsWith("http")
    ? article.image
    : `${siteUrl}${article.image}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",

    headline: article.title,
    description: article.excerpt,

    image: [imageUrl],

    datePublished: `${getArticleDate(article.date)}T00:00:00+07:00`,

    author: {
      "@type": "Person",
      name: article.author,
    },

    publisher: {
      "@type": "Organization",
      name: siteName,
    },

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },

    articleSection: article.category,
    inLanguage: "id-ID",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}

/**
 * Halaman Detail Artikel.
 */
export default async function ArticleDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const article = articles.find(
    (item) => item.slug === slug
  );

  if (!article) {
    notFound();
  }

  return (
    <>
      {/* Structured Data SEO */}
      <ArticleStructuredData article={article} />

      <main className="min-h-screen bg-surface pb-20 pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6"
          >
            <ol className="flex flex-wrap items-center gap-2 text-sm">

              <li>
                <Link
                  href="/"
                  className="font-medium text-text-muted transition-colors hover:text-primary"
                >
                  Beranda
                </Link>
              </li>

              <li
                aria-hidden="true"
                className="text-text-muted"
              >
                /
              </li>

              <li>
                <Link
                  href="/edukasi"
                  className="font-medium text-text-muted transition-colors hover:text-primary"
                >
                  Edukasi Kesehatan
                </Link>
              </li>

              <li
                aria-hidden="true"
                className="text-text-muted"
              >
                /
              </li>

              <li
                aria-current="page"
                className="font-semibold text-primary"
              >
                <span className="line-clamp-1">
                  {article.title}
                </span>
              </li>

            </ol>
          </nav>

          {/* Main Layout */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">

            {/* Article Content */}
            <article className="min-w-0 overflow-hidden rounded-2xl border border-border bg-white shadow-soft lg:col-span-8">

              {/* Article Image */}
              <div className="relative aspect-[16/9] w-full bg-surface">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>

              {/* Article Header */}
              <div className="px-5 py-7 sm:px-8 sm:py-9">

                {/* Category */}
                <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-bold text-primary">
                  {article.category}
                </span>

                {/* Title */}
                <h1 className="mt-5 text-2xl font-extrabold leading-tight text-primary-dark sm:text-3xl lg:text-4xl">
                  {article.title}
                </h1>

                {/* Article Metadata */}
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-border pb-6 text-sm text-text-muted">

                  <span className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {article.date}
                  </span>

                  <span className="flex items-center gap-2">
                    <UserRound size={16} />
                    {article.author}
                  </span>

                  <span className="flex items-center gap-2">
                    <Clock3 size={16} />
                    {article.readTime} menit membaca
                  </span>

                </div>

                {/* Article Excerpt */}
                <p className="mt-7 border-l-4 border-primary bg-secondary/40 px-5 py-4 text-base font-medium leading-8 text-primary-dark">
                  {article.excerpt}
                </p>

                {/* Article Body */}
                <div className="prose prose-slate mt-8 max-w-none">

                  {article.content.map((paragraph, index) => (
                    <p
                      key={index}
                      className="mb-5 text-base leading-8 text-text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}

                </div>

                {/* Article Actions */}
                <div className="my-6 flex flex-col gap-4 border-y border-border py-5 sm:flex-row sm:items-center sm:justify-between">

                  <div>
                    <p className="text-sm font-semibold text-text">
                      Bagikan artikel ini
                    </p>

                    <p className="mt-1 text-xs text-text-muted">
                      Sebarkan informasi kesehatan kepada keluarga dan teman.
                    </p>
                  </div>

                  <ArticleActions title={article.title} />

                </div>

              </div>
            </article>

            {/* Sidebar */}
            <aside className="min-w-0 lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <ArticleSidebar
                currentArticle={article}
                articles={articles}
              />
            </aside>

          </div>
        </div>
      </main>
    </>
  );
}
