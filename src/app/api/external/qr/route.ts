import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const data = searchParams.get('data') || 'IKENGA';
  // Using QuickChart QR Code API
  const qrUrl = `https://quickchart.io/qr?text=${encodeURIComponent(data)}`;
  return NextResponse.json({ qrUrl });
}
