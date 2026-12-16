
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  Power,
  Stethoscope,
} from "lucide-react";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import {
  createService,
  toggleServiceStatus,
  deleteService,
} from "./actions";

export const metadata: Metadata = {
  title: "Manajemen Layanan | Dashboard Admin",
  robots: { index: false, follow: false },
};

export default async function ManageServicesPage() {
  await requireAdmin();

  const services = await prisma.puskesmasService.findMany({
    where: { deletedAt: null },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    include: {
      _count: {
        select: { examinations: true },
      },
    },
  });

  return (
    <main className="min-h-screen bg-surface px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <Link
          href="/admin/layanan-promkes"
          className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-primary"
        >
          <ArrowLeft size={17} />
          Kembali ke Dashboard
        </Link>

        <section>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-primary">
                DASHBOARD ADMIN
              </p>
              <h1 className="mt-1 text-2xl font-bold text-text">
                Manajemen Layanan
              </h1>
              <p className="mt-2 text-sm text-text-muted">
                Kelola informasi layanan yang ditampilkan pada website.
              </p>
            </div>

            <a
              href="#form-tambah"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              <Plus size={18} />
              Tambah Layanan
            </a>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-white p-5 shadow-card sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-secondary p-3 text-primary">
              <Stethoscope size={22} />
            </div>
            <div>
              <h2 className="font-semibold text-text">
                Daftar Layanan Puskesmas
              </h2>
              <p className="text-sm text-text-muted">
                {services.length} layanan terdaftar
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border p-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-text">
                      {service.name}
                    </h3>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        service.isActive
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {service.isActive ? "Aktif" : "Nonaktif"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-text-muted">
                    /{service.slug}
                  </p>
                  <p className="mt-1 text-xs text-text-muted">
                    {service._count.examinations} pemeriksaan laboratorium
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/admin/layanan-promkes/layanan/${service.id}/edit`}
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-text hover:bg-surface"
                  >
                    <Pencil size={16} />
                    Edit
                  </Link>

                  <form action={toggleServiceStatus}>
                    <input type="hidden" name="id" value={service.id} />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-text hover:bg-surface"
                    >
                      <Power size={16} />
                      {service.isActive ? "Nonaktifkan" : "Aktifkan"}
                    </button>
                  </form>

                  <form action={deleteService}>
                    <input type="hidden" name="id" value={service.id} />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                      Hapus
                    </button>
                  </form>
                </div>
              </div>
            ))}

            {services.length === 0 && (
              <p className="rounded-xl bg-surface p-6 text-center text-sm text-text-muted">
                Belum ada layanan yang terdaftar.
              </p>
            )}
          </div>
        </section>

        <section
          id="form-tambah"
          className="scroll-mt-8 rounded-2xl border border-border bg-white p-5 shadow-card sm:p-6"
        >
          <h2 className="text-lg font-semibold text-text">
            Tambah Layanan Baru
          </h2>
          <p className="mt-1 text-sm text-text-muted">
            Isi informasi dasar layanan Puskesmas.
          </p>

          <form action={createService} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-text"
              >
                Nama Layanan *
              </label>
              <input
                id="name"
                name="name"
                required
                maxLength={191}
                placeholder="Contoh: Pelayanan Kesehatan"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>

            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-sm font-medium text-text"
              >
                Deskripsi
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                placeholder="Deskripsi singkat layanan..."
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="icon"
                  className="mb-2 block text-sm font-medium text-text"
                >
                  Nama Ikon
                </label>
                <input
                  id="icon"
                  name="icon"
                  placeholder="Contoh: heart-pulse"
                  className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="sortOrder"
                  className="mb-2 block text-sm font-medium text-text"
                >
                  Urutan Tampilan
                </label>
                <input
                  id="sortOrder"
                  name="sortOrder"
                  type="number"
                  min={0}
                  defaultValue={0}
                  className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="image"
                className="mb-2 block text-sm font-medium text-text"
              >
                URL Gambar
              </label>
              <input
                id="image"
                name="image"
                type="url"
                placeholder="https://..."
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary"
              />
              <p className="mt-1 text-xs text-text-muted">
                Untuk tahap ini gunakan URL gambar. Fitur upload gambar akan
                dibuat terpisah.
              </p>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-dark"
            >
              <Plus size={18} />
              Simpan Layanan
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
