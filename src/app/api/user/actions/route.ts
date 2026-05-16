import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  const actions = await prisma.userAction.findMany({
    where: { 
      userId: 'cl-mock-user-id',
      // Mocking soft-delete filter: in a real app, you'd check a deletedAt field
      // user: { deletedAt: null }
    },
    orderBy: { createdAt: 'desc' },
    take: 20,
  });
  return NextResponse.json(actions);
}

export async function POST(request: Request) {
  const { action, metadata } = await request.json();
  const newAction = await prisma.userAction.create({
    data: {
      userId: 'cl-mock-user-id',
      action,
      metadata: metadata ? JSON.stringify(metadata) : null,
    },
  });
  return NextResponse.json(newAction);
}
