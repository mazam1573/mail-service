import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as mariadb from 'mariadb';
import { runDatabaseMigrations } from './run-migrations';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private pool!: mariadb.Pool;

  constructor(private readonly configService: ConfigService) {}

  async onModuleInit(): Promise<void> {
    await runDatabaseMigrations(this.configService);

    this.pool = mariadb.createPool({
      host: this.configService.get<string>('database.host', '127.0.0.1'),
      port: this.configService.get<number>('database.port', 3306),
      user: this.configService.get<string>('database.user', 'root'),
      password: this.configService.get<string>('database.password', ''),
      database: this.configService.get<string>('database.name', 'mail_service'),
      connectionLimit: this.configService.get<number>(
        'database.connectionLimit',
        5,
      ),
      connectTimeout: 10000,
      supportBigNumbers: false,
    });
  }

  async onModuleDestroy(): Promise<void> {
    if (this.pool) {
      await this.pool.end();
    }
  }

  query<T>(sql: string, params?: unknown[]): Promise<T> {
    return this.pool.query(sql, params);
  }
}
