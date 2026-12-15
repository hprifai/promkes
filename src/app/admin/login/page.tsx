
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Login Admin | Layanan Promkes",
  description: "Halaman login administrator Layanan Promkes.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLoginPage() {
  const session = await auth();

  // Periksa sesi pengguna yang sedang aktif.
  if (session?.user?.id) {
    const admin = await prisma.adminUser.findUnique({
      where: {
        id: session.user.id,
      },
      select: {
        id: true,
        isActive: true,
      },
    });

    // Hanya admin yang masih aktif boleh masuk Dashboard.
    if (admin?.isActive) {
      redirect("/admin/layanan-promkes");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-primary">
            <ShieldCheck size={34} />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-text">
            Dashboard Admin
          </h1>

          <p className="mt-2 text-sm text-text-muted">
            Masuk untuk mengelola Layanan Promosi Kesehatan.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-6 shadow-card sm:p-8">
          <h2 className="mb-6 text-lg font-semibold text-text">
            Login Administrator
          </h2>

          <LoginForm />
        </div>

        <p className="mt-6 text-center text-xs text-text-muted">
          Sistem Informasi Promosi Kesehatan Puskesmas
        </p>
      </div>
    </main>
  );
}
