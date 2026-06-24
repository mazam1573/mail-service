"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('smtp', () => {
    const port = parseInt(process.env.SMTP_PORT ?? '587', 10);
    const secureFromEnv = process.env.SMTP_SECURE;
    return {
        host: process.env.SMTP_HOST ?? 'localhost',
        port,
        secure: secureFromEnv === 'true' || (secureFromEnv !== 'false' && port === 465),
        user: process.env.SMTP_USER ?? '',
        pass: process.env.SMTP_PASS ?? '',
        from: process.env.SMTP_FROM ?? 'noreply@example.com',
        pool: process.env.SMTP_POOL !== 'false',
        maxConnections: parseInt(process.env.SMTP_MAX_CONNECTIONS ?? '5', 10),
        maxMessages: parseInt(process.env.SMTP_MAX_MESSAGES ?? '100', 10),
    };
});
//# sourceMappingURL=smtp.config.js.map