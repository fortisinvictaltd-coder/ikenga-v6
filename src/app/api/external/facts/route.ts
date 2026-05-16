import { NextResponse } from 'next/server';
import { mockResponse } from '@/lib/api-helpers';

export async function GET() {
  try {
    const res = await fetch('https://dog-api.kinduff.com/api/facts');
    if (!res.ok) throw new Error('API failed');
    return NextResponse.json(await res.json());
  } catch (error) {
    return NextResponse.json(await mockResponse({ facts: ['Dogs are awesome (Mock)'] }));
  }
}
