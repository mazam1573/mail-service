declare const _default: (() => {
    host: string;
    port: number;
    secure: boolean;
    requireTls: boolean;
    user: string;
    pass: string;
    from: string;
    pool: boolean;
    maxConnections: number;
    maxMessages: number;
    connectionTimeout: number;
    tlsRejectUnauthorized: boolean;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    host: string;
    port: number;
    secure: boolean;
    requireTls: boolean;
    user: string;
    pass: string;
    from: string;
    pool: boolean;
    maxConnections: number;
    maxMessages: number;
    connectionTimeout: number;
    tlsRejectUnauthorized: boolean;
}>;
export default _default;
