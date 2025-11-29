'use client';

import { useProducts } from '@/hooks/useProducts';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const { getActiveProducts } = useProducts();
  const products = getActiveProducts();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          要飯廣場
        </h1>
        <p className="text-gray-600">
          探索來自世界各地的要飯需求
        </p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🍚</div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">
            還沒有任何要飯內容
          </h2>
          <p className="text-gray-500">
            成為第一個發佈要飯內容的人吧！
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
