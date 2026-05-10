import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Client } from 'pg';
import Redis from 'ioredis';

@Injectable()
export class HealthService {
  private readonly databaseUrl: string;
  private readonly redisUrl: string;

  constructor(private configService: ConfigService) {
    this.databaseUrl = this.configService.get<string>(
      'DATABASE_URL',
      'postgresql://reciplz:reciplz_dev@localhost:5432/reciplz_dev',
    );
    this.redisUrl = this.configService.get<string>(
      'REDIS_URL',
      'redis://localhost:6379',
    );
  }

  async checkDatabase(): Promise<'connected' | 'disconnected'> {
    const client = new Client({
      connectionString: this.databaseUrl,
      connectionTimeoutMillis: 3000,
    });
    try {
      await client.connect();
      await client.query('SELECT 1');
      return 'connected';
    } catch {
      return 'disconnected';
    } finally {
      await client.end().catch(() => {});
    }
  }

  async checkRedis(): Promise<'connected' | 'disconnected'> {
    const redis = new Redis(this.redisUrl, {
      connectTimeout: 3000,
      lazyConnect: true,
      maxRetriesPerRequest: 0,
      retryStrategy: () => null,
    });
    redis.on('error', () => {});
    try {
      await redis.connect();
      await redis.ping();
      return 'connected';
    } catch {
      return 'disconnected';
    } finally {
      redis.disconnect();
    }
  }

  async getHealthStatus() {
    const [database, redis] = await Promise.all([
      this.checkDatabase(),
      this.checkRedis(),
    ]);

    const allConnected = database === 'connected' && redis === 'connected';

    return {
      status: allConnected ? 'ok' : 'degraded',
      database,
      redis,
      timestamp: new Date().toISOString(),
    };
  }
}
