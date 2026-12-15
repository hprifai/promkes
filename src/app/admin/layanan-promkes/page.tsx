
import type { Metadata } from "next";
import { LogOut, ShieldCheck } from "lucide-react";

import { requireAdmin } from "@/lib/auth";
import { logoutAdmin } from "./actions";

export const metadata: Metadata = {
  title: "Dashboard Layanan Promkes",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayananPromkesPage() {
  const admin = await requireAdmin();

  return (
    <main className="min-h-screen bg-surface px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-primary">
              <ShieldCheck size={22} />

              <span className="text-sm font-semibold">
                Administrator
              </span>
            </div>

            <h1 className="text-2xl font-bold text-text">
              Dashboard Layanan Promkes
            </h1>

            <p className="mt-2 text-sm text-text-muted">
              Selamat datang. Autentikasi admin berhasil.
            </p>
          </div>

          <form action={logoutAdmin}>
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-medium text-text transition hover:bg-surface"
            >
              <LogOut size={17} />
              Keluar
            </button>
          </form>
        </div>

        <section className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-card">
          <h2 className="font-semibold text-text">
            Informasi akun
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-text-muted">
                Email Admin
              </p>

              <p className="mt-1 break-all text-sm font-medium text-text">
                {admin.email}
              </p>
            </div>

            <div>
              <p className="text-xs text-text-muted">
                Hak akses
              </p>

              <p className="mt-1 text-sm font-medium capitalize text-primary">
                {admin.role.replace("_", " ")}
              </p>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-dashed border-border bg-white p-6">
          <h2 className="font-semibold text-text">
            Pengelolaan layanan
          </h2>

          <p className="mt-2 text-sm leading-6 text-text-muted">
            Fondasi autentikasi telah disiapkan. Pada tahap berikutnya,
            bagian ini akan dikembangkan menjadi pengelolaan data tujuh
            layanan Puskesmas, status aktif, dan urutan tampilan.
            Pengelolaan pemeriksaan laboratorium akan menjadi bagian
            dari layanan Cek Kesehatan.
          </p>
        </section>
      </div>
    </main>
  );
}
