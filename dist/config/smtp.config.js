"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
const env_value_util_1 = require("./env-value.util");
exports.default = (0, config_1.registerAs)('smtp', () => {
    const port = parseInt(process.env.SMTP_PORT ?? '587', 10);
    const secureFromEnv = process.env.SMTP_SECURE;
    const secure = secureFromEnv === 'true' || (secureFromEnv !== 'false' && port === 465);
    return {
        host: (0, env_value_util_1.readEnvValue)(process.env.SMTP_HOST) || 'localhost',
        port,
        secure,
        requireTls: process.env.SMTP_REQUIRE_TLS === 'true' ||
            (!secure && port === 587 && process.env.SMTP_REQUIRE_TLS !== 'false'),
        user: (0, env_value_util_1.readEnvValue)(process.env.SMTP_USER),
        pass: (0, env_value_util_1.readEnvValue)(process.env.SMTP_PASS),
        from: (0, env_value_util_1.readEnvValue)(process.env.SMTP_FROM) || 'noreply@example.com',
        pool: process.env.SMTP_POOL !== 'false',
        maxConnections: parseInt(process.env.SMTP_MAX_CONNECTIONS ?? '5', 10),
        maxMessages: parseInt(process.env.SMTP_MAX_MESSAGES ?? '100', 10),
        connectionTimeout: parseInt(process.env.SMTP_CONNECTION_TIMEOUT ?? '10000', 10),
        tlsRejectUnauthorized: process.env.SMTP_TLS_REJECT_UNAUTHORIZED !== 'false',
    };
});
//# sourceMappingURL=smtp.config.js.map