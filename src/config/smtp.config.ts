import { registerAs } from '@nestjs/config';
import { readEnvValue } from './env-value.util';

export default registerAs('smtp', () => {
  const port = parseInt(process.env.SMTP_PORT ?? '587', 10);
  const secureFromEnv = process.env.SMTP_SECURE;
  const secure =
    secureFromEnv === 'true' || (secureFromEnv !== 'false' && port === 465);

  return {
    host: readEnvValue(process.env.SMTP_HOST) || 'localhost',
    port,
    secure,
    requireTls:
      process.env.SMTP_REQUIRE_TLS === 'true' ||
      (!secure && port === 587 && process.env.SMTP_REQUIRE_TLS !== 'false'),
    user: readEnvValue(process.env.SMTP_USER),
    pass: readEnvValue(process.env.SMTP_PASS),
    from: readEnvValue(process.env.SMTP_FROM) || 'noreply@example.com',
    pool: process.env.SMTP_POOL !== 'false',
    maxConnections: parseInt(process.env.SMTP_MAX_CONNECTIONS ?? '5', 10),
    maxMessages: parseInt(process.env.SMTP_MAX_MESSAGES ?? '100', 10),
    connectionTimeout: parseInt(
      process.env.SMTP_CONNECTION_TIMEOUT ?? '10000',
      10,
    ),
    tlsRejectUnauthorized: process.env.SMTP_TLS_REJECT_UNAUTHORIZED !== 'false',
  };
});
