import { ConfigType } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import smtpConfig from '../../../../config/smtp.config';
export declare const createSmtpTransport: (config: ConfigType<typeof smtpConfig>) => nodemailer.Transporter<import("nodemailer/lib/smtp-transport").SentMessageInfo, import("nodemailer/lib/smtp-transport").Options>;
