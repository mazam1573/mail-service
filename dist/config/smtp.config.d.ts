declare const _default: (() => {
    host: string;
    port: number;
    secure: boolean;
    user: string;
    pass: string;
    from: string;
    pool: boolean;
    maxConnections: number;
    maxMessages: number;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    host: string;
    port: number;
    secure: boolean;
    user: string;
    pass: string;
    from: string;
    pool: boolean;
    maxConnections: number;
    maxMessages: number;
}>;
export default _default;
