// 物料相关 API 服务 - 客户端版本
// 用于客户端组件

import { Material } from '@/types';
import { supabaseClient } from '@/lib/supabase/client';

export const materialClientService = {
  async getMaterials(params?: {
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    category?: string;
  }) {
    const { page = 1, limit = 10, sortBy = 'created_at', sortOrder = 'desc', category } = params || {};

    let query = supabaseClient
      .from('wuliao')
      .select('*', { count: 'exact' })
      .order(sortBy, { ascending: sortOrder === 'asc' })
      .range((page - 1) * limit, page * limit - 1);

    const { data, error, count } = await query;

    return { data, error, count };
  },

  async getMaterialById(id: number) {
    const { data, error } = await supabaseClient
      .from('wuliao')
      .select('*')
      .eq('id', id)
      .single();

    return { data, error };
  },

  async createMaterial(material: Omit<Material, 'id' | 'created_at'>) {
    const { data, error } = await supabaseClient
      .from('wuliao')
      .insert([material])
      .select()
      .single();

    return { data, error };
  },

  async updateMaterial(id: number, updates: Partial<Material>) {
    const { data, error } = await supabaseClient
      .from('wuliao')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    return { data, error };
  },

  async deleteMaterial(id: number) {
    const { error } = await supabaseClient
      .from('wuliao')
      .delete()
      .eq('id', id);

    return { error };
  },

  async searchMaterials(query: string) {
    const { data, error } = await supabaseClient
      .from('wuliao')
      .select('*')
      .or(`name.ilike.%${query}%,user.ilike.%${query}%`);

    return { data, error };
  },
};
