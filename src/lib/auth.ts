import "server-only";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireAdmin() {
  const supabase = await createClient();

  const {
    data: claimsData,
    error: claimsError,
  } = await supabase.auth.getClaims();

  const claims = claimsData?.claims;

  if (claimsError || !claims || typeof claims.sub !== "string") {
    redirect("/admin/login");
  }

  const { data: admin, error } = await supabase
    .from("admin_users")
    .select("id, role, is_active")
    .eq("id", claims.sub)
    .maybeSingle();

  if (error || !admin || !admin.is_active) {
    redirect("/admin/login?error=unauthorized");
  }

  return {
    id: admin.id,
    role: admin.role,
  };
}