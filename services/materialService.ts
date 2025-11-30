// 物料相关 API 服务 - 使用 Supabase
// 服务器端使用

import { Material } from '@/types';
import { createClient } from '@/lib/supabase/server';

export class MaterialService {
  /**
   * 获取物料列表
   */
  static async getMaterials(
    params?: {
      page?: number;
      limit?: number;
      sortBy?: string;
      sortOrder?: 'asc' | 'desc';
      category?: string;
    }
  ): Promise<{ data: Material[] | null; error: any; count: number | null }> {
    const supabase = await createClient();
    const { page = 1, limit = 10, sortBy = 'created_at', sortOrder = 'desc', category } = params || {};

    let query = supabase
      .from('wuliao')
      .select('*', { count: 'exact' })
      .order(sortBy, { ascending: sortOrder === 'asc' })
      .range((page - 1) * limit, page * limit - 1);

    const { data, error, count } = await query;

    return { data, error, count };
  }

  /**
   * 根据 ID 获取物料详情
   */
  static async getMaterialById(id: number): Promise<{ data: Material | null; error: any }> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('wuliao')
      .select('*')
      .eq('id', id)
      .single();

    return { data, error };
  }

  /**
   * 创建物料
   */
  static async createMaterial(
    material: Omit<Material, 'id' | 'created_at'>
  ): Promise<{ data: Material | null; error: any }> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('wuliao')
      .insert([material])
      .select()
      .single();

    return { data, error };
  }

  /**
   * 更新物料
   */
  static async updateMaterial(
    id: number,
    updates: Partial<Material>
  ): Promise<{ data: Material | null; error: any }> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('wuliao')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    return { data, error };
  }

  /**
   * 删除物料
   */
  static async deleteMaterial(id: number): Promise<{ error: any }> {
    const supabase = await createClient();
    const { error } = await supabase
      .from('wuliao')
      .delete()
      .eq('id', id);

    return { error };
  }

  /**
   * 搜索物料
   */
  static async searchMaterials(query: string): Promise<{ data: Material[] | null; error: any }> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('wuliao')
      .select('*')
      .or(`name.ilike.%${query}%,user.ilike.%${query}%`);

    return { data, error };
  }

}
