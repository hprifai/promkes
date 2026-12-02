
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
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
  const supabase = await createClient();

  // Periksa sesi pengguna yang sedang aktif
  const { data: claimsData, error: claimsError } =
    await supabase.auth.getClaims();

  const userId = claimsData?.claims?.sub;

  // Jika pengguna sudah login, periksa hak akses admin
  if (!claimsError && typeof userId === "string") {
    const { data: admin, error: adminError } = await supabase
      .from("admin_users")
      .select("id, is_active")
      .eq("id", userId)
      .maybeSingle();

    // Hanya admin aktif yang boleh masuk Dashboard
    if (!adminError && admin && admin.is_active) {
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
