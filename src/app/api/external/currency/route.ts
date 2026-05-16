import { NextResponse } from 'next/server';
import { fetchWithCache, mockResponse } from '@/lib/api-helpers';

export async function GET() {
  try {
    const data = await fetchWithCache('currency', async () => {
      const res = await fetch('https://open.er-api.com/v6/latest/USD');
      if (!res.ok) throw new Error('API failed');
      return res.json();
    });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(await mockResponse({ rates: { NGN: 1500, EUR: 0.92 }, base: 'USD' }));
  }
}
