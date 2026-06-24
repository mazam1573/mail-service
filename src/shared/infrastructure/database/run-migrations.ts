import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as mariadb from 'mariadb';
import * as path from 'path';

const logger = new Logger('DatabaseMigrations');

const INITIAL_MIGRATION_SQL = `
CREATE TABLE IF NOT EXISTS \`emails\` (
    \`id\` VARCHAR(191) NOT NULL,
    \`to\` VARCHAR(191) NOT NULL,
    \`cc\` TEXT NULL,
    \`bcc\` TEXT NULL,
    \`from_address\` VARCHAR(191) NOT NULL,
    \`reply_to\` VARCHAR(191) NULL,
    \`subject\` VARCHAR(191) NOT NULL,
    \`html_body\` LONGTEXT NULL,
    \`text_body\` LONGTEXT NULL,
    \`status\` ENUM('QUEUED', 'PROCESSING', 'SENT', 'FAILED') NOT NULL DEFAULT 'QUEUED',
    \`message_id\` VARCHAR(191) NULL,
    \`idempotency_key\` VARCHAR(191) NULL,
    \`attempt_count\` INTEGER NOT NULL DEFAULT 0,
    \`last_error\` TEXT NULL,
    \`sent_at\` DATETIME(3) NULL,
    \`failed_at\` DATETIME(3) NULL,
    \`created_at\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    \`updated_at\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    UNIQUE INDEX \`emails_idempotency_key_key\`(\`idempotency_key\`),
    INDEX \`emails_status_idx\`(\`status\`),
    INDEX \`emails_created_at_idx\`(\`created_at\`),
    PRIMARY KEY (\`id\`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
`.trim();

function resolveMigrationsDir(): string | null {
  const candidates = [
    path.join(process.cwd(), 'database', 'migrations'),
    path.join(__dirname, '../../../../database/migrations'),
    path.join(__dirname, '../../../database/migrations'),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  return null;
}

function loadMigrationSqlFiles(): Array<{ name: string; sql: string }> {
  const migrationsDir = resolveMigrationsDir();

  if (!migrationsDir) {
    logger.warn('Migration files not found on disk. Using built-in SQL.');
    return [{ name: '001_initial.sql', sql: INITIAL_MIGRATION_SQL }];
  }

  const files = fs
    .readdirSync(migrationsDir)
    .filter((file) => file.endsWith('.sql'))
    .sort();

  if (files.length === 0) {
    logger.warn(`No .sql files in ${migrationsDir}. Using built-in SQL.`);
    return [{ name: '001_initial.sql', sql: INITIAL_MIGRATION_SQL }];
  }

  return files.map((file) => ({
    name: file,
    sql: fs.readFileSync(path.join(migrationsDir, file), 'utf8'),
  }));
}

export async function runDatabaseMigrations(
  configService: ConfigService,
): Promise<void> {
  const host = configService.get<string>('database.host', '127.0.0.1');
  const port = configService.get<number>('database.port', 3306);
  const user = configService.get<string>('database.user', 'root');
  const password = configService.get<string>('database.password', '');
  const database = configService.get<string>('database.name', 'mail_service');

  logger.log(`Running migrations on ${database} at ${host}:${port}`);

  const connection = await mariadb.createConnection({
    host,
    port,
    user,
    password,
    database,
    multipleStatements: true,
    connectTimeout: 10000,
  });

  try {
    const migrations = loadMigrationSqlFiles();

    for (const migration of migrations) {
      logger.log(`Running migration: ${migration.name}`);
      await connection.query(migration.sql);
    }

    logger.log('Migrations completed successfully.');
  } finally {
    await connection.end();
  }
}
