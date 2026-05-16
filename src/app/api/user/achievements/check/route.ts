import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { auth } from '@/auth';

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json([], { status: 401 });

  const userId = (session.user as any).id;

  try {
    const actions = await prisma.userAction.findMany({ where: { userId } });
    const count = actions.length;
    
    const achievementsToAward = [];
    if (count > 0) achievementsToAward.push('First Creation');
    if (count >= 10) achievementsToAward.push('10 Pieces Milestone');
    if (count >= 50) achievementsToAward.push('50 Pieces Legend');
    
    // Mocking streak/share/invite for demo purposes based on action strings
    if (actions.some(a => a.action.includes('streak'))) achievementsToAward.push('7-Day Streak');
    if (actions.some(a => a.action.includes('share'))) achievementsToAward.push('Social Promoter');
    if (actions.some(a => a.action.includes('invite'))) achievementsToAward.push('Network Builder');

    // award them if not already awarded
    for (const ach of achievementsToAward) {
      await prisma.userAchievement.upsert({
        where: { 
          userId_achievementId: {
            userId,
            achievementId: ach
          }
        },
        update: {},
        create: {
            userId,
            achievementId: ach
        }
      });
    }

    const earned = await prisma.userAchievement.findMany({ 
      where: { userId },
      orderBy: { earnedAt: 'desc' }
    });
    return NextResponse.json(earned);
  } catch (error) {
    console.error('Achievement check error:', error);
    return NextResponse.json({ error: 'Failed to award achievements' }, { status: 500 });
  }
}
