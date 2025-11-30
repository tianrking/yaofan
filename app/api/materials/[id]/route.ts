// 单个物料 API 路由
import { NextResponse } from 'next/server';
import { MaterialService } from '@/services/materialService';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { data, error } = await MaterialService.getMaterialById(Number(id));

    if (error) {
      return NextResponse.json(
        { error: error.message || '获取物料详情失败' },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { error: '物料不存在' },
        { status: 404 }
      );
    }

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || '服务器错误' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { data, error } = await MaterialService.updateMaterial(Number(id), body);

    if (error) {
      return NextResponse.json(
        { error: error.message || '更新物料失败' },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || '服务器错误' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { error } = await MaterialService.deleteMaterial(Number(id));

    if (error) {
      return NextResponse.json(
        { error: error.message || '删除物料失败' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || '服务器错误' },
      { status: 500 }
    );
  }
}
