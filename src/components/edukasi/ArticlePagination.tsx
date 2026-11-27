
import { ChevronLeft, ChevronRight } from "lucide-react";

type ArticlePaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export default function ArticlePagination({
  currentPage,
  totalPages,
  onPageChange,
}: ArticlePaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Navigasi halaman artikel"
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="inline-flex h-11 items-center gap-1 rounded-xl border border-border bg-white px-4 text-sm font-semibold text-text transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={17} />
        Sebelumnya
      </button>

      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={currentPage === page ? "page" : undefined}
            className={`h-11 min-w-11 rounded-xl border px-3 text-sm font-bold transition-colors ${
              currentPage === page
                ? "border-primary bg-primary text-white"
                : "border-border bg-white text-text hover:bg-secondary"
            }`}
          >
            {page}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="inline-flex h-11 items-center gap-1 rounded-xl border border-border bg-white px-4 text-sm font-semibold text-text transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
      >
        Berikutnya
        <ChevronRight size={17} />
      </button>
    </nav>
  );
}
