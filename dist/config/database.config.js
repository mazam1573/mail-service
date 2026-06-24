"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveDatabaseHost = resolveDatabaseHost;
const config_1 = require("@nestjs/config");
const env_value_util_1 = require("./env-value.util");
function resolveDatabaseHost(host) {
    const value = (host ?? '127.0.0.1').trim();
    return value === 'localhost' ? '127.0.0.1' : value;
}
exports.default = (0, config_1.registerAs)('database', () => ({
    host: resolveDatabaseHost(process.env.DATABASE_HOST),
    port: parseInt(process.env.DATABASE_PORT ?? '3306', 10),
    user: (0, env_value_util_1.readEnvValue)(process.env.DATABASE_USER),
    password: (0, env_value_util_1.readEnvValue)(process.env.DATABASE_PASSWORD),
    name: (0, env_value_util_1.readEnvValue)(process.env.DATABASE_NAME) || 'mail_service',
    connectionLimit: parseInt(process.env.DATABASE_CONNECTION_LIMIT ?? '5', 10),
}));
//# sourceMappingURL=database.config.js.map