'use client';

import Link from 'next/link';
import { ProductWithCreator } from '@/types';

interface ProductCardProps {
  product: ProductWithCreator;
}

export default function ProductCard({ product }: ProductCardProps) {
  const priceHKD = (product.priceAmount / 100).toFixed(2);

  return (
    <Link href={`/post/${product.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-6 border border-gray-200 hover:border-purple-300">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-800 hover:text-purple-600 transition">
            {product.title}
          </h3>
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-bold">
            HK${priceHKD}
          </span>
        </div>

        {product.description && (
          <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {product.creator.fullName?.[0] || product.creator.username?.[0] || 'U'}
            </div>
            <span className="text-sm text-gray-600">
              {product.creator.fullName || product.creator.username || 'Anonymous'}
            </span>
          </div>

          <span className="text-xs text-gray-400">
            {new Date(product.createdAt).toLocaleDateString('zh-HK')}
          </span>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-100">
          <span className="inline-block bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
            {product.type === 'one_time' ? '一次性打賞' : '訂閱'}
          </span>
        </div>
      </div>
    </Link>
  );
}
