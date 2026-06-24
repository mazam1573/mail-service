import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(configService: ConfigService) {
    const adapter = new PrismaMariaDb({
      host: configService.get<string>('database.host', 'localhost'),
      port: configService.get<number>('database.port', 3306),
      user: configService.get<string>('database.user', 'root'),
      password: configService.get<string>('database.password', ''),
      database: configService.get<string>('database.name', 'mail_service'),
      connectionLimit: configService.get<number>(
        'database.connectionLimit',
        5,
      ),
    });

    super({ adapter });
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
