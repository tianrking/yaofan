'use client';

import React, { useState } from 'react';
import { Material } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardBody, CardFooter } from '@/components/ui/Card';
import { formatCurrency, formatDate } from '@/utils';

interface MaterialListProps {
  materials: Material[];
  onEdit?: (material: Material) => void;
  onDelete?: (id: number) => void;
  onView?: (material: Material) => void;
}

export function MaterialList({ materials, onEdit, onDelete, onView }: MaterialListProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {materials.map((material) => (
        <Card key={material.id}>
          <CardHeader>
            <div>
              <h3 className="text-lg font-semibold">{material.name}</h3>
              <p className="text-sm text-gray-500">创建日期: {formatDate(material.created_at)}</p>
            </div>
          </CardHeader>
          <CardBody>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">用户名:</span>
                <span className="font-medium text-gray-900">{material.user}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">单价:</span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(material.price)}
                </span>
              </div>
            </div>
          </CardBody>
          <CardFooter className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={() => onView?.(material)} className="flex-1">
              查看
            </Button>
            <Button size="sm" variant="primary" onClick={() => onEdit?.(material)} className="flex-1">
              编辑
            </Button>
            <Button size="sm" variant="danger" onClick={() => onDelete?.(material.id as number)} className="flex-1">
              删除
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

