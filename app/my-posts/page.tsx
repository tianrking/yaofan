'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useProducts } from '@/hooks/useProducts';

export default function MyPostsPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { getUserProducts, updateProduct, deleteProduct } = useProducts();

  if (!isAuthenticated) {
    router.push('/login');
    return null;
  }

  const products = user ? getUserProducts(user.id) : [];

  const handleToggleActive = (id: string, currentStatus: boolean) => {
    updateProduct(id, { isActive: !currentStatus });
  };

  const handleDelete = (id: string) => {
    if (confirm('確定要刪除這個要飯嗎？此操作無法復原。')) {
      deleteProduct(id);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">我的要飯</h1>
          <p className="text-gray-600">管理您發佈的所有要飯內容</p>
        </div>
        <button
          onClick={() => router.push('/create')}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition"
        >
          新增要飯
        </button>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg shadow-md">
          <div className="text-6xl mb-4">🍚</div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">
            您還沒有發佈任何要飯
          </h2>
          <p className="text-gray-500 mb-4">
            開始您的要飯之旅吧！
          </p>
          <button
            onClick={() => router.push('/create')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition"
          >
            發佈第一個要飯
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {products.map((product) => {
            const priceHKD = (product.priceAmount / 100).toFixed(2);
            return (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-md p-6 border border-gray-200"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-800">
                        {product.title}
                      </h3>
                      <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                        HK${priceHKD}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs ${
                        product.isActive
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {product.isActive ? '已上架' : '已下架'}
                      </span>
                    </div>
                    {product.description && (
                      <p className="text-gray-600 mb-2">{product.description}</p>
                    )}
                    <p className="text-sm text-gray-500">
                      類型: {product.type === 'one_time' ? '一次性打賞' : '訂閱'}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleToggleActive(product.id, product.isActive)}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      product.isActive
                        ? 'bg-yellow-500 text-white hover:bg-yellow-600'
                        : 'bg-green-500 text-white hover:bg-green-600'
                    }`}
                  >
                    {product.isActive ? '下架' : '上架'}
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="px-4 py-2 rounded-lg font-medium bg-red-500 text-white hover:bg-red-600 transition"
                  >
                    刪除
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
