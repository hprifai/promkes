
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import type { Article } from "@/data/articles";

type ArticleCardProps = {
  article: Article;
};

export default function ArticleCards({ article }: ArticleCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
      <Link
        href={`/edukasi/${article.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-surface-muted"
        aria-label={`Baca artikel ${article.title}`}
      >
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">
            {article.category}
          </span>

          <span className="text-xs text-text-muted">
            {article.date}
          </span>
        </div>

        <h2 className="mt-4 text-lg font-bold leading-snug text-text transition-colors group-hover:text-primary sm:text-xl">
          <Link href={`/edukasi/${article.slug}`}>
            {article.title}
          </Link>
        </h2>

        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-text-muted">
          {article.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-text-muted">
            <Clock3 size={15} />
            {article.readTime} menit baca
          </span>

          <Link
            href={`/edukasi/${article.slug}`}
            className="inline-flex min-h-10 items-center gap-1 rounded-lg px-2 text-sm font-bold text-primary transition-colors hover:bg-secondary"
          >
            Baca
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
