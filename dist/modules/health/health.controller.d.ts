import { DatabaseService } from '../../shared/infrastructure/database/database.service';
import { MailService } from '../mail/mail.service';
export declare class HealthController {
    private readonly mailService;
    private readonly databaseService;
    constructor(mailService: MailService, databaseService: DatabaseService);
    check(): {
        status: string;
        timestamp: string;
    };
    checkDatabase(): Promise<{
        database: string;
        timestamp: string;
        error?: undefined;
    } | {
        database: string;
        error: string;
        timestamp: string;
    }>;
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
