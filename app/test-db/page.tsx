// 测试 Supabase 连接
import { MaterialService } from '@/services/materialService';

export default async function TestDBPage() {
  const { data: materials, error, count } = await MaterialService.getMaterials({
    page: 1,
    limit: 20,
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Supabase 连接测试</h1>

      {error ? (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">错误</p>
          <p>{error.message}</p>
          <p className="mt-2 text-sm">
            请确保：
            <br />1. 已在 Supabase 中执行了 SQL 脚本
            <br />2. 环境变量配置正确
          </p>
        </div>
      ) : (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          <p className="font-bold">✅ 数据库连接成功！</p>
          <p>共找到 {count || 0} 条物料记录</p>
        </div>
      )}

      {materials && materials.length > 0 && (
        <div className="mt-6">
          <h2 className="text-2xl font-semibold mb-4">物料列表</h2>
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    名称
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    用户名
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    单价
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    创建日期
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {materials.map((material) => (
                  <tr key={material.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {material.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {material.user}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ¥{material.price}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(material.created_at).toLocaleString('zh-CN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded p-4">
        <h3 className="font-semibold mb-2">下一步操作：</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>
            <a
              href="https://supabase.com/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              打开 Supabase Dashboard
            </a>
          </li>
          <li>
            进入 SQL Editor，复制并执行 <code className="bg-gray-200 px-1">supabase-schema.sql</code> 的内容
          </li>
          <li>
            刷新此页面查看测试结果
          </li>
        </ol>
      </div>
    </div>
  );
}
