import { NextResponse } from 'next/server';
import { fetchWithCache, mockResponse } from '@/lib/api-helpers';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query') || 'nature';

  try {
    const data = await fetchWithCache(`pexels-${query}`, async () => {
      const key = process.env.PEXELS_API_KEY;
      if (!key || key === 'mock_pexels_key') throw new Error('Missing key');
      const res = await fetch(`https://api.pexels.com/v1/search?query=${query}&per_page=5`, {
        headers: { Authorization: key },
      });
      if (!res.ok) throw new Error('API failed');
      return res.json();
    });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(await mockResponse({
      photos: [
        { src: { medium: 'https://picsum.photos/400/300' }, alt: 'Mock photo' },
        { src: { medium: 'https://picsum.photos/401/301' }, alt: 'Mock photo' },
      ]
    }));
  }
}
