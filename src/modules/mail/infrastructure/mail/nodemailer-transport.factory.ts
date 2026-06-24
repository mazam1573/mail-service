import { ConfigType } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import smtpConfig from '../../../../config/smtp.config';

export const createSmtpTransport = (config: ConfigType<typeof smtpConfig>) => {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: config.user
      ? {
          user: config.user,
          pass: config.pass,
        }
      : undefined,
    pool: config.pool,
    maxConnections: config.maxConnections,
    maxMessages: config.maxMessages,
  } as nodemailer.TransportOptions);
};
