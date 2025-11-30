// Supabase 数据库类型定义
// 这些类型会自动生成，这里手动定义以便开发

export interface Database {
  public: {
    Tables: {
      materials: {
        Row: {
          id: string
          name: string
          code: string
          category: string
          unit: string
          price: number
          description: string | null
          supplier: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          code: string
          category: string
          unit: string
          price: number
          description?: string | null
          supplier?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          code?: string
          category?: string
          unit?: string
          price?: number
          description?: string | null
          supplier?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      warehouses: {
        Row: {
          id: string
          name: string
          location: string
          capacity: number
          manager: string
          description: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          location: string
          capacity: number
          manager: string
          description?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          location?: string
          capacity?: number
          manager?: string
          description?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      inventory: {
        Row: {
          id: string
          material_id: string
          warehouse_id: string
          quantity: number
          min_stock: number
          max_stock: number
          updated_at: string
        }
        Insert: {
          id?: string
          material_id: string
          warehouse_id: string
          quantity: number
          min_stock: number
          max_stock: number
          updated_at?: string
        }
        Update: {
          id?: string
          material_id?: string
          warehouse_id?: string
          quantity?: number
          min_stock?: number
          max_stock?: number
          updated_at?: string
        }
      }
      inbound_records: {
        Row: {
          id: string
          material_id: string
          warehouse_id: string
          quantity: number
          price: number
          supplier: string
          operator: string
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          material_id: string
          warehouse_id: string
          quantity: number
          price: number
          supplier: string
          operator: string
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          material_id?: string
          warehouse_id?: string
          quantity?: number
          price?: number
          supplier?: string
          operator?: string
          notes?: string | null
          created_at?: string
        }
      }
      outbound_records: {
        Row: {
          id: string
          material_id: string
          warehouse_id: string
          quantity: number
          recipient: string
          operator: string
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          material_id: string
          warehouse_id: string
          quantity: number
          recipient: string
          operator: string
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          material_id?: string
          warehouse_id?: string
          quantity?: number
          recipient?: string
          operator?: string
          notes?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
