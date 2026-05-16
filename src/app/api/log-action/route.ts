import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { actionType, metadata } = await request.json();
    const action = await prisma.userAction.create({
      data: {
        userId: 'cl-mock-user-id',
        action: actionType,
        metadata: metadata ? JSON.stringify(metadata) : null,
      },
    });
    return NextResponse.json(action);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to log action' }, { status: 500 });
  }
}
