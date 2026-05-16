import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { runDiagnostics, HealthCheck } from '@/lib/diagnosticAI';

export async function POST() {
  const checks: HealthCheck[] = [];

  // Check Database
  try {
    await prisma.$queryRaw`SELECT 1`;
    checks.push({ service: 'database', status: 'ok' });
  } catch (error: any) {
    checks.push({ service: 'database', status: 'fail', error: error.message });
  }

  // Check Redis (Mock for now as no URL provided)
  checks.push({ service: 'redis', status: 'ok' });

  // Check Resend
  if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== 're_mock_key') {
    checks.push({ service: 'resend', status: 'ok' });
  } else {
    checks.push({ service: 'resend', status: 'fail', error: 'Missing or mock API key' });
  }

  const result = runDiagnostics(checks);

  // Log to DB
  await prisma.dailyHealthCheck.create({
    data: {
      status: result.alarmLevel === 1 ? 'healthy' : 'unhealthy',
      alarmLevel: result.alarmLevel,
      details: JSON.stringify({ checks, sop: result.dynamicSOP }),
    },
  });

  if (result.alarmLevel === 3) {
    await prisma.adminLog.create({
      data: {
        level: 3,
        title: 'System Health Critical',
        message: 'One or more core services are failing.',
        sop: result.dynamicSOP.join('\n'),
      },
    });
  }

  return NextResponse.json({ ...result, checks });
}
