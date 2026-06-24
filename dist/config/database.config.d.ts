export declare function resolveDatabaseHost(host?: string): string;
declare const _default: (() => {
    host: string;
    port: number;
    user: string;
    password: string;
    name: string;
    connectionLimit: number;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    host: string;
    port: number;
    user: string;
    password: string;
    name: string;
    connectionLimit: number;
}>;
export default _default;
