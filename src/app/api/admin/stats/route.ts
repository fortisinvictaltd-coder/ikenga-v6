import { NextResponse } from 'next/server';

export async function GET() {
  // Mock data for admin stats
  return NextResponse.json({
    legends: 142,
    lectures: 48,
    communityPosts: 324,
    pendingVerifications: 3,
    activeUsers: 156,
    aiGenerations: 2405,
    platformsSupported: 18,
    systemIntegrity: "99.9%"
  });
}
