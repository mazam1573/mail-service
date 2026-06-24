import { MailService } from '../mail.service';
import { EmailResponseDto } from './dto/email-response.dto';
import { SendEmailDto } from './dto/send-email.dto';
export declare class MailController {
    private readonly mailService;
    constructor(mailService: MailService);
    getApiInfo(): {
        message: string;
        endpoints: {
            send: {
                method: string;
                path: string;
            };
            getById: {
                method: string;
                path: string;
            };
            retry: {
                method: string;
                path: string;
            };
        };
    };
    sendEmail(dto: SendEmailDto): Promise<EmailResponseDto>;
    getEmail(id: string): Promise<EmailResponseDto>;
    retryEmail(id: string): Promise<EmailResponseDto>;
}
