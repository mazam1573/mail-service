export interface OutboundEmail {
    id: string;
    from: string;
    to: string;
    cc?: string;
    bcc?: string;
    replyTo?: string;
    subject: string;
    html?: string;
    text?: string;
}
export interface SendResult {
    messageId: string;
    accepted: string[];
    rejected: string[];
}
export interface MailSenderPort {
    send(email: OutboundEmail): Promise<SendResult>;
    verifyConnection(): Promise<{
        ok: boolean;
        error?: string;
    }>;
}
