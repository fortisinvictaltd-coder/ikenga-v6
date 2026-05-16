import { NextResponse } from 'next/server';
import { fetchWithCache, mockResponse } from '@/lib/api-helpers';

export async function GET() {
  try {
    const data = await fetchWithCache('news', async () => {
      const key = process.env.NEWS_API_KEY;
      if (!key) throw new Error('Missing key');
      const res = await fetch(`https://newsapi.org/v2/top-headlines?country=us&apiKey=${key}`);
      if (!res.ok) throw new Error('API failed');
      return res.json();
    });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(await mockResponse({
      articles: [{ title: 'Next.js 16 Released (Mock)', description: 'The future of web development is here.' }]
    }));
  }
}
