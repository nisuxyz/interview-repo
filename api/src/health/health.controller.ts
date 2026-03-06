import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  // This endpoint is used by Kubernetes probes (Exercise 4).
  // It's already implemented — no changes needed.

  @Get()
  check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ready')
  readiness() {
    // In production, this would check DB connectivity, Redis, etc.
    // For now it just returns OK.
    return {
      status: 'ok',
      checks: {
        database: 'connected',
        redis: 'connected',
      },
    };
  }
}
