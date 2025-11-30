'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Material } from '@/types';
import { MaterialList } from '@/components/features/materials/MaterialList';
import { MaterialForm } from '@/components/features/materials/MaterialForm';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useDebounce } from '@/hooks/useDebounce';
import { materialClientService } from '@/services/materialClientService';

interface ClientMaterialsPageProps {
  initialMaterials: Material[];
  initialTotal: number;
}

export default function ClientMaterialsPage({ initialMaterials, initialTotal }: ClientMaterialsPageProps) {
  const [materials, setMaterials] = useState<Material[]>(initialMaterials);
  const [total, setTotal] = useState(initialTotal);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);

  // Filters and search
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 500);

  // Load materials from API
  const loadMaterials = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const params: any = { page: 1, limit: 50 };
      if (debouncedSearch) {
        const result = await materialClientService.searchMaterials(debouncedSearch);
        if (result.error) throw new Error(result.error.message || '搜索物料失败');
        setMaterials(result.data || []);
        setTotal(result.data?.length || 0);
      } else {
        const result = await materialClientService.getMaterials(params);
        if (result.error) throw new Error(result.error.message || '加载物料失败');
        setMaterials(result.data || []);
        setTotal(result.count || 0);
      }
    } catch (err: any) {
      setError(err.message || '加载物料失败');
      setMaterials([]);
      setTotal(0);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMaterials();
  }, [debouncedSearch]);

  // Create material
  const handleCreateMaterial = async (data: Omit<Material, 'id' | 'created_at'>) => {
    setIsCreating(true);
    setError(null);

    try {
      const result = await materialClientService.createMaterial(data);

      if (result.error) {
        throw new Error(result.error.message || '创建物料失败');
      }

      setSuccess('物料创建成功！');
      setShowCreateModal(false);
      loadMaterials(); // 重新加载数据
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.message || '创建物料失败');
    } finally {
      setIsCreating(false);
    }
  };

  // Update material
  const handleUpdateMaterial = async (data: Omit<Material, 'id' | 'created_at'>) => {
    if (!selectedMaterial) return;

    setIsUpdating(true);
    setError(null);

    try {
      const result = await materialClientService.updateMaterial(selectedMaterial.id, data);

      if (result.error) {
        throw new Error(result.error.message || '更新物料失败');
      }

      setSuccess('物料更新成功！');
      setShowEditModal(false);
      setSelectedMaterial(null);
      loadMaterials(); // 重新加载数据
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.message || '更新物料失败');
    } finally {
      setIsUpdating(false);
    }
  };

  // Delete material
  const handleDeleteMaterial = async () => {
    if (!selectedMaterial) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await materialClientService.deleteMaterial(selectedMaterial.id);

      if (result.error) {
        throw new Error(result.error.message || '删除物料失败');
      }

      setSuccess('物料删除成功！');
      setShowDeleteModal(false);
      setSelectedMaterial(null);
      loadMaterials(); // 重新加载数据
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.message || '删除物料失败');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditMaterial = (material: Material) => {
    setSelectedMaterial(material);
    setShowEditModal(true);
  };

  const handleViewMaterial = (material: Material) => {
    alert(`物料详情:\n\n名称: ${material.name}\n用户名: ${material.user}\n单价: ¥${material.price}\n创建日期: ${material.created_at}`);
  };

  const confirmDelete = (id: number) => {
    const material = materials.find((m) => m.id === id);
    if (material) {
      setSelectedMaterial(material);
      setShowDeleteModal(true);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">物料管理</h1>
            <p className="mt-2 text-gray-600">
              管理系统内的所有物料信息，包括基本信息、库存等
              <span className="ml-2 text-sm">（共 {total} 个物料）</span>
            </p>
          </div>
          <div className="flex gap-2">
            <Link href="/test-db">
              <Button variant="secondary" size="sm">测试连接</Button>
            </Link>
            <Button onClick={() => setShowCreateModal(true)}>创建物料</Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-4">
          <Input
            placeholder="搜索物料名称或用户名..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
          />
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">错误</p>
          <p>{error}</p>
        </div>
      )}

      {success && (
        <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          <p className="font-bold">成功</p>
          <p>{success}</p>
        </div>
      )}

      {/* Content */}
      {isLoading && !materials.length ? (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600" />
        </div>
      ) : materials.length > 0 ? (
        <MaterialList
          materials={materials}
          onEdit={handleEditMaterial}
          onDelete={confirmDelete}
          onView={handleViewMaterial}
        />
      ) : (
        <div className="rounded-lg border-2 border-dashed border-gray-300 py-12 text-center">
          <p className="text-gray-500">
            {searchQuery ? '没有找到匹配的物料' : '暂无物料数据'}
          </p>
          {!searchQuery && (
            <Button className="mt-4" onClick={() => setShowCreateModal(true)}>
              创建第一个物料
            </Button>
          )}
        </div>
      )}

      {/* Create Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="创建物料"
      >
        <MaterialForm
          onSubmit={handleCreateMaterial}
          onCancel={() => setShowCreateModal(false)}
          isLoading={isCreating}
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedMaterial(null);
        }}
        title="编辑物料"
      >
        {selectedMaterial && (
          <MaterialForm
            material={selectedMaterial}
            onSubmit={handleUpdateMaterial}
            onCancel={() => {
              setShowEditModal(false);
              setSelectedMaterial(null);
            }}
            isLoading={isUpdating}
          />
        )}
      </Modal>

      {/* Delete Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedMaterial(null);
        }}
        title="删除物料"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            确定要删除物料 <strong>"{selectedMaterial?.name}"</strong> 吗？
          </p>
          <p className="text-sm text-red-600">此操作不可撤销。</p>
          <div className="flex gap-3 pt-4">
            <Button
              variant="secondary"
              onClick={() => {
                setShowDeleteModal(false);
                setSelectedMaterial(null);
              }}
              disabled={isLoading}
              className="flex-1"
            >
              取消
            </Button>
            <Button
              variant="danger"
              onClick={handleDeleteMaterial}
              isLoading={isLoading}
              disabled={isLoading}
              className="flex-1"
            >
              删除
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
