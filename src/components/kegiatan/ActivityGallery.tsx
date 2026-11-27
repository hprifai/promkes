
"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  ZoomIn,
} from "lucide-react";

type ActivityGalleryProps = {
  images: string[];
  title: string;
};

export default function ActivityGallery({
  images,
  title,
}: ActivityGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeGallery = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || images.length === 0) return current;

      return (current - 1 + images.length) % images.length;
    });
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || images.length === 0) return current;

      return (current + 1) % images.length;
    });
  }, [images.length]);

  // Navigasi menggunakan keyboard.
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeGallery();
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, closeGallery, showNext, showPrevious]);

  if (images.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
        <Images className="mx-auto text-text-muted" size={32} />

        <p className="mt-3 font-medium text-text-muted">
          Dokumentasi kegiatan belum tersedia.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Thumbnail Gallery */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Lihat foto ${index + 1} dari ${images.length}`}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface text-left"
          >
            <Image
              src={image}
              alt={`Dokumentasi ${title} ${index + 1}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />

            <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/30">
              <span className="flex h-11 w-11 scale-90 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 shadow-lg transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                <ZoomIn size={21} />
              </span>
            </span>

            <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
              {index + 1} / {images.length}
            </span>
          </button>
        ))}
      </div>

      {/* Popup Lightbox */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Dokumentasi ${title}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={closeGallery}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeGallery}
            aria-label="Tutup galeri"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X size={24} />
          </button>

          {/* Image Counter */}
          <div className="absolute left-4 top-5 z-20 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white">
            {activeIndex + 1} / {images.length}
          </div>

          {/* Main Image */}
          <div
            className="relative flex h-full w-full max-w-6xl items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-[75vh] w-full">
              <Image
                key={images[activeIndex]}
                src={images[activeIndex]}
                alt={`Dokumentasi ${title} ${activeIndex + 1}`}
                fill
                sizes="100vw"
                priority
                className="object-contain"
              />
            </div>

            {/* Previous Button */}
            {images.length > 1 && (
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Foto sebelumnya"
                className="absolute left-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:left-3 sm:h-12 sm:w-12"
              >
                <ChevronLeft size={28} />
              </button>
            )}

            {/* Next Button */}
            {images.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="Foto berikutnya"
                className="absolute right-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:right-3 sm:h-12 sm:w-12"
              >
                <ChevronRight size={28} />
              </button>
            )}

            {/* Image Caption */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-2 text-center text-xs text-white">
              {title}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
