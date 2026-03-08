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
      profiles: {
        Row: {
          id: string;
          email: string | null;
          full_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      saved_payment_methods: {
        Row: {
          id: string;
          user_id: string;
          card_last_four: string;
          card_brand: string;
          is_default: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          card_last_four: string;
          card_brand: string;
          is_default?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          card_last_four?: string;
          card_brand?: string;
          is_default?: boolean;
          created_at?: string;
        };
      };
      orders: {
        Row: {
          id: string;
          user_id: string;
          status: string;
          total: number;
          items: Json;
          created_at: string;
          order_number: string | null;
          delivery_address: Json | null;
          delivery_method: string | null;
          collect_in_store: boolean;
          store_name: string | null;
          store_address: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          status?: string;
          total?: number;
          items?: Json;
          created_at?: string;
          order_number?: string | null;
          delivery_address?: Json | null;
          delivery_method?: string | null;
          collect_in_store?: boolean;
          store_name?: string | null;
          store_address?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          status?: string;
          total?: number;
          items?: Json;
          created_at?: string;
          order_number?: string | null;
          delivery_address?: Json | null;
          delivery_method?: string | null;
          collect_in_store?: boolean;
          store_name?: string | null;
          store_address?: string | null;
        };
      };
      vendors: {
        Row: {
          id: string;
          user_id: string;
          store_name: string;
          status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          store_name: string;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          store_name?: string;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          created_at: string;
          name: string;
          description: string | null;
          price: number;
          image_url: string | null;
          category: string | null;
          store: string | null;
          material: string | null;
          sizes: string[] | null;
          subcategory: string | null;
          colors: string[] | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          name: string;
          description?: string | null;
          price: number;
          image_url?: string | null;
          category?: string | null;
          store?: string | null;
          material?: string | null;
          sizes?: string[] | null;
          subcategory?: string | null;
          colors?: string[] | null;
        };
        Update: {
          id?: string;
          created_at?: string;
          name?: string;
          description?: string | null;
          price?: number;
          image_url?: string | null;
          category?: string | null;
          store?: string | null;
          material?: string | null;
          sizes?: string[] | null;
          subcategory?: string | null;
          colors?: string[] | null;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

export type Product = Database["public"]["Tables"]["products"]["Row"];
