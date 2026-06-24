import { MailService } from '../mail/mail.service';
export declare class HealthController {
    private readonly mailService;
    constructor(mailService: MailService);
    check(): {
        status: string;
        timestamp: string;
    };
    checkSmtp(): Promise<{
        smtp: string;
        timestamp: string;
    }>;
}
