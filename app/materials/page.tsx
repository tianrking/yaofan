import { MaterialService } from '@/services/materialService';
import ClientMaterialsPage from './ClientMaterialsPage';
import Link from 'next/link';

export default async function MaterialsPage() {
  const { data: materials, error, count } = await MaterialService.getMaterials({
    page: 1,
    limit: 50,
  });

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">加载失败</p>
          <p>{error.message}</p>
          <Link href="/test-db" className="text-blue-600 hover:underline mt-2 inline-block">
            测试数据库连接 →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <ClientMaterialsPage
      initialMaterials={materials || []}
      initialTotal={count || 0}
    />
  );
}
