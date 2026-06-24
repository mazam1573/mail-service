import { MailService } from '../mail/mail.service';
export declare class HealthController {
    private readonly mailService;
    constructor(mailService: MailService);
    check(): {
        status: string;
        timestamp: string;
    };
    checkSmtp(): Promise<{
        diagnostics: {
            host: string;
            port: number;
            secure: boolean;
            requireTls: boolean;
            user: string;
            from: string;
            pool: boolean;
            passwordConfigured: boolean;
            passwordLength: number;
        };
        timestamp: string;
        error?: string | undefined;
        smtp: string;
    }>;
}
