import { registerAs } from '@nestjs/config';

export default registerAs('smtp', () => ({
  host: process.env.SMTP_HOST ?? 'localhost',
  port: parseInt(process.env.SMTP_PORT ?? '587', 10),
  secure: process.env.SMTP_SECURE === 'true',
  user: process.env.SMTP_USER ?? '',
  pass: process.env.SMTP_PASS ?? '',
  from: process.env.SMTP_FROM ?? 'noreply@example.com',
  pool: process.env.SMTP_POOL !== 'false',
  maxConnections: parseInt(process.env.SMTP_MAX_CONNECTIONS ?? '5', 10),
  maxMessages: parseInt(process.env.SMTP_MAX_MESSAGES ?? '100', 10),
}));
