'use client';

import React, { useState } from 'react';
import { Material } from '@/types';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

interface MaterialFormProps {
  material?: Material;
  onSubmit: (data: Omit<Material, 'id' | 'created_at'>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function MaterialForm({ material, onSubmit, onCancel, isLoading }: MaterialFormProps) {
  const [formData, setFormData] = useState({
    name: material?.name || '',
    user: material?.user || '',
    price: material?.price?.toString() || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = '请输入物料名称';
    }

    if (!formData.user.trim()) {
      newErrors.user = '请输入用户名';
    }

    if (!formData.price || isNaN(Number(formData.price)) || Number(formData.price) < 0) {
      newErrors.price = '请输入有效的价格';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    onSubmit({
      name: formData.name.trim(),
      user: formData.user.trim(),
      price: Number(formData.price),
    });
  };


  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="物料名称 *"
        value={formData.name}
        onChange={(e) => handleChange('name', e.target.value)}
        error={errors.name}
        placeholder="请输入物料名称"
        disabled={isLoading}
      />

      <Input
        label="用户名 *"
        value={formData.user}
        onChange={(e) => handleChange('user', e.target.value)}
        error={errors.user}
        placeholder="请输入用户名"
        disabled={isLoading}
      />

      <Input
        label="单价 *"
        type="number"
        step="0.01"
        min="0"
        value={formData.price}
        onChange={(e) => handleChange('price', e.target.value)}
        error={errors.price}
        placeholder="请输入单价"
        disabled={isLoading}
      />

      <div className="flex gap-3 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
          className="flex-1"
        >
          取消
        </Button>
        <Button
          type="submit"
          isLoading={isLoading}
          disabled={isLoading}
          className="flex-1"
        >
          {material ? '更新' : '创建'}
        </Button>
      </div>
    </form>
  );
}
