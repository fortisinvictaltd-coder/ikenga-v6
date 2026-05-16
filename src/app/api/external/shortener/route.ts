import { NextResponse } from 'next/server';
import { mockResponse } from '@/lib/api-helpers';

export async function POST(request: Request) {
  try {
    const { url } = await request.json();
    const res = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`);
    if (!res.ok) throw new Error('API failed');
    const shortUrl = await res.text();
    return NextResponse.json({ shortUrl });
  } catch (error) {
    return NextResponse.json(await mockResponse({ shortUrl: 'https://tinyurl.com/mocked' }));
  }
}
