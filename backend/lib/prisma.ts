import { PrismaClient } from '@prisma/client';

// Khởi tạo PrismaClient và lưu vào global object để tránh tạo nhiều connection trong môi trường Dev
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;