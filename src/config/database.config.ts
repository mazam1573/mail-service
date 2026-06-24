import { registerAs } from '@nestjs/config';
import { readEnvValue } from './env-value.util';

export function resolveDatabaseHost(host?: string): string {
  const value = (host ?? '127.0.0.1').trim();
  return value === 'localhost' ? '127.0.0.1' : value;
}

export default registerAs('database', () => ({
  host: resolveDatabaseHost(process.env.DATABASE_HOST),
  port: parseInt(process.env.DATABASE_PORT ?? '3306', 10),
  user: readEnvValue(process.env.DATABASE_USER),
  password: readEnvValue(process.env.DATABASE_PASSWORD),
  name: readEnvValue(process.env.DATABASE_NAME) || 'mail_service',
  connectionLimit: parseInt(process.env.DATABASE_CONNECTION_LIMIT ?? '5', 10),
}));
