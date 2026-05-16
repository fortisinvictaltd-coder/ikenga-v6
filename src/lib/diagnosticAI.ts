export type HealthCheck = {
  service: string;
  status: 'ok' | 'fail';
  error?: string;
};

export type DiagnosticResult = {
  alarmLevel: 1 | 2 | 3;
  dynamicSOP: string[];
};

const RULE_TABLE: Record<string, string[]> = {
  database: [
    'Check DATABASE_URL in environment variables.',
    'Run npx prisma migrate deploy.',
    'Check if the database file exists and is writable.',
    'If still failing, contact support onyedikajill@gmail.com.',
  ],
  redis: [
    'Check UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.',
    'Verify if the Redis instance has reached its limit.',
    'Restart the application to clear in-memory cache.',
  ],
  resend: [
    'Check RESEND_API_KEY in environment variables.',
    'Verify Resend dashboard for any account blocks or limits.',
  ],
  pexels: [
    'Check PEXELS_API_KEY in environment variables.',
    'Verify Pexels API usage limits.',
  ],
};

export function runDiagnostics(checks: HealthCheck[]): DiagnosticResult {
  let alarmLevel: 1 | 2 | 3 = 1;
  const failedServices = checks.filter((c) => c.status === 'fail');

  if (failedServices.length > 0) {
    const isCritical = failedServices.some((s) =>
      ['database', 'redis'].includes(s.service)
    );
    alarmLevel = isCritical ? 3 : 2;
  }

  const sop: string[] = [];
  failedServices.forEach((s) => {
    const steps = RULE_TABLE[s.service];
    if (steps) {
      sop.push(`Steps for ${s.service}:`);
      sop.push(...steps);
    } else {
      sop.push(`No specific SOP for ${s.service}. Check general logs.`);
    }
  });

  if (alarmLevel === 3) {
    sop.unshift('CRITICAL: Human intervention required immediately.');
  }

  return {
    alarmLevel,
    dynamicSOP: sop,
  };
}
