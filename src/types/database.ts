
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      puskesmas_services: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          content: Json;
          image: string | null;
          icon: string | null;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
          deleted_at: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          content?: Json;
          image?: string | null;
          icon?: string | null;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
        };
        Update: {
          name?: string;
          slug?: string;
          description?: string | null;
          content?: Json;
          image?: string | null;
          icon?: string | null;
          is_active?: boolean;
          sort_order?: number;
          deleted_at?: string | null;
        };
        Relationships: [];
      };

      laboratory_examinations: {
        Row: {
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
          created_at: string;
          updated_at: string;
          deleted_at: string | null;
        };
        Insert: {
          id?: string;
          service_id: string;
          title: string;
          slug: string;
          price?: number;
          duration_minutes?: number | null;
          content_html?: string | null;
          thumbnail?: string | null;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
        };
        Update: {
          service_id?: string;
          title?: string;
          slug?: string;
          price?: number;
          duration_minutes?: number | null;
          content_html?: string | null;
          thumbnail?: string | null;
          is_active?: boolean;
          sort_order?: number;
          deleted_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "laboratory_examinations_service_id_fkey";
            columns: ["service_id"];
            isOneToOne: false;
            referencedRelation: "puskesmas_services";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
