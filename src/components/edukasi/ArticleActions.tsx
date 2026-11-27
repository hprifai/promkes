
"use client";

import { useState } from "react";
import { Copy, Check, MessageCircle, Share2 } from "lucide-react";

type ArticleActionsProps = {
  title: string;
};

export default function ArticleActions({ title }: ArticleActionsProps) {
  const [copied, setCopied] = useState(false);

  const getCurrentUrl = () => window.location.href;

  const shareWhatsApp = () => {
    const url = getCurrentUrl();

    const message = `${title}\n\nBaca selengkapnya:\n${url}`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const copyLink = async () => {
    const url = getCurrentUrl();

    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Fallback untuk browser yang tidak mendukung Clipboard API.
      const textarea = document.createElement("textarea");
      textarea.value = url;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";

      document.body.appendChild(textarea);
      textarea.select();

      const successful = document.execCommand("copy");
      document.body.removeChild(textarea);

      if (!successful) {
        alert("Gagal menyalin tautan. Silakan salin URL secara manual.");
        return;
      }
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const nativeShare = async () => {
    if (!navigator.share) {
      await copyLink();
      return;
    }

    try {
      await navigator.share({
        title,
        url: getCurrentUrl(),
      });
    } catch (error) {
      // Pengguna membatalkan dialog berbagi.
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Gagal membagikan artikel:", error);
      }
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-medium text-text-muted">
        Bagikan:
      </span>

      <button
        type="button"
        onClick={shareWhatsApp}
        aria-label="Bagikan artikel melalui WhatsApp"
        className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-sm font-medium text-text-muted transition hover:border-primary hover:bg-secondary-light hover:text-primary"
      >
        <MessageCircle size={16} />
        WhatsApp
      </button>

      <button
        type="button"
        onClick={copyLink}
        aria-label="Salin tautan artikel"
        className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-sm font-medium text-text-muted transition hover:border-primary hover:bg-secondary-light hover:text-primary"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
        {copied ? "Tersalin" : "Salin Link"}
      </button>

      <button
        type="button"
        onClick={nativeShare}
        aria-label="Bagikan artikel"
        className="inline-flex items-center justify-center rounded-full border border-border p-2 text-text-muted transition hover:border-primary hover:bg-secondary-light hover:text-primary"
      >
        <Share2 size={16} />
      </button>
    </div>
  );
}
