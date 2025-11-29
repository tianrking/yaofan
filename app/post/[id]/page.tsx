'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useProducts } from '@/hooks/useProducts';

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { getProductById } = useProducts();
  const product = getProductById(params.id as string);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <h1 className="text-2xl font-bold text-gray-700 mb-4">
            要飯內容不存在
          </h1>
          <Link
            href="/"
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            返回廣場
          </Link>
        </div>
      </div>
    );
  }

  const priceHKD = (product.priceAmount / 100).toFixed(2);

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Link
        href="/"
        className="inline-block mb-6 text-purple-600 hover:text-purple-700 font-medium"
      >
        ← 返回廣場
      </Link>

      <div className="bg-white rounded-lg shadow-xl p-8">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl font-bold text-gray-800">
              {product.title}
            </h1>
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-2xl font-bold">
              HK${priceHKD}
            </span>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
              {product.creator.fullName?.[0] || product.creator.username?.[0] || 'U'}
            </div>
            <div>
              <p className="font-medium text-gray-800">
                {product.creator.fullName || product.creator.username}
              </p>
              <p className="text-sm text-gray-500">
                @{product.creator.username}
              </p>
            </div>
          </div>

          <div className="flex gap-4 text-sm">
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded">
              {product.type === 'one_time' ? '一次性打賞' : '訂閱支持'}
            </span>
            <span className="text-gray-500">
              發佈於 {new Date(product.createdAt).toLocaleDateString('zh-HK')}
            </span>
          </div>
        </div>

        {product.description && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-3">描述</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
              {product.description}
            </p>
          </div>
        )}

        {product.creator.bio && (
          <div className="mb-8 p-4 bg-purple-50 rounded-lg">
            <h3 className="font-bold text-gray-800 mb-2">關於創作者</h3>
            <p className="text-gray-600">{product.creator.bio}</p>
          </div>
        )}

        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-2">支持這個要飯</h3>
          <p className="mb-4">
            您的支持對創作者來說意義重大
          </p>
          <button
            onClick={() => alert('支付功能開發中...')}
            className="bg-white text-purple-600 px-8 py-3 rounded-lg font-bold hover:bg-pink-100 transition"
          >
            立即支持 HK${priceHKD}
          </button>
        </div>
      </div>
    </div>
  );
}
