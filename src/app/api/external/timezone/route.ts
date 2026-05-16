import { NextResponse } from 'next/server';
import { fetchWithCache, mockResponse } from '@/lib/api-helpers';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tz = searchParams.get('tz') || 'Africa/Lagos';

  try {
    const data = await fetchWithCache(`timezone-${tz}`, async () => {
      const res = await fetch(`http://worldtimeapi.org/api/timezone/${tz}`);
      if (!res.ok) throw new Error('API failed');
      return res.json();
    });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(await mockResponse({ datetime: new Date().toISOString(), timezone: tz }));
  }
}
