import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma'; // Gọi Prisma Client từ bước 1

// Lấy danh sách toàn bộ sản phẩm (Dành cho trang chủ, trang Shop)
export async function GET() {
  try {
    // Sắp xếp sản phẩm mới nhất lên đầu
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json({ success: true, data: products }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Lỗi khi tải sản phẩm' }, { status: 500 });
  }
}

// Thêm một sản phẩm mới vào database (Dành cho Admin Dashboard)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const newProduct = await prisma.product.create({
      data: {
        name: body.name,
        description: body.description,
        thumbnail: body.thumbnail,
        price: body.price,
        category: body.category, // VD: "Rings", "Necklaces"
        stock: body.stock
      }
    });

    return NextResponse.json({ success: true, data: newProduct }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Lỗi khi tạo sản phẩm mới' }, { status: 400 });
  }
}