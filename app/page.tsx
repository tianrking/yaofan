import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardBody, CardFooter } from "@/components/ui/Card";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-bold text-gray-900">
            物料管理系统
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            现代化的物料库存管理解决方案
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            <Link href="/materials">
              <Button size="lg">开始使用</Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="secondary">
                了解更多
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold">物料管理</h3>
            </CardHeader>
            <CardBody>
              <p className="text-gray-600">
                高效管理所有物料信息，包括基本信息、分类、单价等
              </p>
            </CardBody>
            <CardFooter>
              <Link href="/materials" className="text-blue-600 hover:underline">
                查看详情 →
              </Link>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold">库存监控</h3>
            </CardHeader>
            <CardBody>
              <p className="text-gray-600">
                实时监控库存变化，智能预警低库存和缺货情况
              </p>
            </CardBody>
            <CardFooter>
              <Link href="/inventory" className="text-blue-600 hover:underline">
                查看详情 →
              </Link>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold">报表分析</h3>
            </CardHeader>
            <CardBody>
              <p className="text-gray-600">
                提供详细的库存报表和数据分析，帮助优化库存管理
              </p>
            </CardBody>
            <CardFooter>
              <Link href="/reports" className="text-blue-600 hover:underline">
                查看详情 →
              </Link>
            </CardFooter>
          </Card>
        </div>
      </div>
    </main>
  );
}
