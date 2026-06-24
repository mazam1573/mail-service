"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailModule = void 0;
const common_1 = require("@nestjs/common");
const injection_tokens_1 = require("../../common/constants/injection-tokens");
const smtp_config_1 = __importDefault(require("../../config/smtp.config"));
const nodemailer_mail_sender_1 = require("./infrastructure/mail/nodemailer-mail.sender");
const nodemailer_transport_factory_1 = require("./infrastructure/mail/nodemailer-transport.factory");
const email_repository_1 = require("./infrastructure/persistence/email.repository");
const mail_controller_1 = require("./presentation/mail.controller");
const mail_service_1 = require("./mail.service");
let MailModule = class MailModule {
};
exports.MailModule = MailModule;
exports.MailModule = MailModule = __decorate([
    (0, common_1.Module)({
        controllers: [mail_controller_1.MailController],
        providers: [
            mail_service_1.MailService,
            email_repository_1.EmailRepository,
            {
                provide: injection_tokens_1.NODEMAILER_TRANSPORT,
                inject: [smtp_config_1.default.KEY],
                useFactory: (config) => (0, nodemailer_transport_factory_1.createSmtpTransport)(config),
            },
            {
                provide: nodemailer_mail_sender_1.NodemailerMailSender,
                inject: [injection_tokens_1.NODEMAILER_TRANSPORT],
                useFactory: (transport) => new nodemailer_mail_sender_1.NodemailerMailSender(transport),
            },
            {
                provide: injection_tokens_1.MAIL_SENDER,
                useExisting: nodemailer_mail_sender_1.NodemailerMailSender,
            },
        ],
        exports: [mail_service_1.MailService],
    })
], MailModule);
//# sourceMappingURL=mail.module.js.map