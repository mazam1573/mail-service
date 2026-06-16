export declare class SendEmailDto {
    to: string;
    cc?: string[];
    bcc?: string[];
    from?: string;
    replyTo?: string;
    subject: string;
    html?: string;
    text?: string;
    idempotencyKey?: string;
}
