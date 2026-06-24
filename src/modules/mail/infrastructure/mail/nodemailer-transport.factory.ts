import { ConfigType } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import smtpConfig from '../../../../config/smtp.config';

export const createSmtpTransport = (config: ConfigType<typeof smtpConfig>) => {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    requireTLS: config.requireTls,
    auth: config.user
      ? {
          user: config.user,
          pass: config.pass,
        }
      : undefined,
    pool: config.pool,
    maxConnections: config.maxConnections,
    maxMessages: config.maxMessages,
    connectionTimeout: config.connectionTimeout,
    greetingTimeout: config.connectionTimeout,
    tls: {
      rejectUnauthorized: config.tlsRejectUnauthorized,
    },
  } as nodemailer.TransportOptions);
};
