"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type LoginState = {
  error?: string;
};

export async function loginAdmin(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return {
      error: "Email dan password wajib diisi.",
    };
  }

  const supabase = await createClient();

  const { error: loginError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (loginError) {
    return {
      error: "Email atau password tidak valid.",
    };
  }

  const {
    data: claimsData,
    error: claimsError,
  } = await supabase.auth.getClaims();

  const userId = claimsData?.claims?.sub;

  if (claimsError || typeof userId !== "string") {
    await supabase.auth.signOut();

    return {
      error: "Sesi login tidak dapat diverifikasi.",
    };
  }

  const { data: admin, error: adminError } = await supabase
    .from("admin_users")
    .select("id, is_active")
    .eq("id", userId)
    .maybeSingle();

  if (adminError || !admin || !admin.is_active) {
    await supabase.auth.signOut();

    return {
      error: "Akun ini tidak memiliki akses Dashboard Admin.",
    };
  }

  redirect("/admin/layanan-promkes");
}

export async function logoutAdmin() {
  const supabase = await createClient();

  await supabase.auth.signOut();

  redirect("/admin/login");
}