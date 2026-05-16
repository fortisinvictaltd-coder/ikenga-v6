import { NextResponse } from 'next/server';
import { mockResponse } from '@/lib/api-helpers';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') || 'Lagos';
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1`);
    if (!res.ok) throw new Error('API failed');
    return NextResponse.json(await res.json());
  } catch (error) {
    return NextResponse.json(await mockResponse([{ lat: '6.5244', lon: '3.3792', display_name: 'Lagos, Nigeria (Mock)' }]));
  }
}
