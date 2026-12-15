
import { createClient } from "@/lib/supabase/server";

export interface PuskesmasService {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  content: Record<string, unknown>;
  image: string | null;
  icon: string | null;
  is_active: boolean;
  sort_order: number;
}

export async function getPublicServices(): Promise<PuskesmasService[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("puskesmas_services")
    .select(`
      id,
      name,
      slug,
      description,
      content,
      image,
      icon,
      is_active,
      sort_order
    `)
    .eq("is_active", true)
    .is("deleted_at", null)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Gagal mengambil data layanan:", error.message);
    throw new Error("Data layanan Puskesmas gagal dimuat.");
  }

  return (data ?? []) as PuskesmasService[];
}


export interface LaboratoryExamination {
  id: string;
  service_id: string;
  title: string;
  slug: string;
  price: number;
  duration_minutes: number | null;
  content_html: string | null;
  thumbnail: string | null;
  is_active: boolean;
  sort_order: number;
}

export async function getPublicServiceBySlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("puskesmas_services")
    .select(`
      id,
      name,
      slug,
      description,
      content,
      image,
      icon,
      is_active,
      sort_order
    `)
    .eq("slug", slug)
    .eq("is_active", true)
    .is("deleted_at", null)
    .maybeSingle();

  if (error) {
    console.error("Gagal mengambil detail layanan:", error.message);
    throw new Error("Detail layanan gagal dimuat.");
  }

  return data as PuskesmasService | null;
}

export async function getPublicLaboratoryExaminations(
  serviceId: string
): Promise<LaboratoryExamination[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("laboratory_examinations")
    .select(`
      id,
      service_id,
      title,
      slug,
      price,
      duration_minutes,
      content_html,
      thumbnail,
      is_active,
      sort_order
    `)
    .eq("service_id", serviceId)
    .eq("is_active", true)
    .is("deleted_at", null)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Gagal mengambil pemeriksaan laboratorium:", error.message);
    throw new Error("Data pemeriksaan laboratorium gagal dimuat.");
  }

  return (data ?? []) as LaboratoryExamination[];
}
