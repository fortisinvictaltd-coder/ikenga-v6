import { NextResponse } from 'next/server';
import { fetchWithCache, mockResponse } from '@/lib/api-helpers';

export async function GET() {
  try {
    const data = await fetchWithCache('holidays', async () => {
      const res = await fetch('https://date.nager.at/api/v3/NextPublicHolidaysWorldwide');
      if (!res.ok) throw new Error('API failed');
      return res.json();
    });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(await mockResponse([{ name: 'Mock Holiday', date: '2024-12-25' }]));
  }
}
