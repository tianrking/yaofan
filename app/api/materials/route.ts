// 物料 API 路由
import { NextResponse } from 'next/server';
import { MaterialService } from '@/services/materialService';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const category = searchParams.get('category') || undefined;
    const query = searchParams.get('q') || undefined;

    if (query) {
      const { data, error } = await MaterialService.searchMaterials(query);

      if (error) {
        return NextResponse.json(
          { error: error.message || '搜索物料失败' },
          { status: 500 }
        );
      }

      return NextResponse.json({
        data,
        total: data?.length || 0,
      });
    }

    const { data, error, count } = await MaterialService.getMaterials({
      page,
      limit,
      category,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || '获取物料列表失败' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      data,
      total: count || 0,
      page,
      limit,
      totalPages: Math.ceil((count || 0) / limit),
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || '服务器错误' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { data, error } = await MaterialService.createMaterial(body);

    if (error) {
      return NextResponse.json(
        { error: error.message || '创建物料失败' },
        { status: 500 }
      );
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || '服务器错误' },
      { status: 500 }
    );
  }
}
