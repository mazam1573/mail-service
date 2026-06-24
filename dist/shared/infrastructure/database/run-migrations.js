"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.runDatabaseMigrations = runDatabaseMigrations;
const common_1 = require("@nestjs/common");
const fs = __importStar(require("fs"));
const mariadb = __importStar(require("mariadb"));
const path = __importStar(require("path"));
const logger = new common_1.Logger('DatabaseMigrations');
const INITIAL_MIGRATION_SQL = `
CREATE TABLE IF NOT EXISTS \`emails\` (
    \`id\` VARCHAR(191) NOT NULL,
    \`to\` VARCHAR(191) NOT NULL,
    \`cc\` TEXT NULL,
    \`bcc\` TEXT NULL,
    \`from_address\` VARCHAR(191) NOT NULL,
    \`reply_to\` VARCHAR(191) NULL,
    \`subject\` VARCHAR(191) NOT NULL,
    \`html_body\` LONGTEXT NULL,
    \`text_body\` LONGTEXT NULL,
    \`status\` ENUM('QUEUED', 'PROCESSING', 'SENT', 'FAILED') NOT NULL DEFAULT 'QUEUED',
    \`message_id\` VARCHAR(191) NULL,
    \`idempotency_key\` VARCHAR(191) NULL,
    \`attempt_count\` INTEGER NOT NULL DEFAULT 0,
    \`last_error\` TEXT NULL,
    \`sent_at\` DATETIME(3) NULL,
    \`failed_at\` DATETIME(3) NULL,
    \`created_at\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    \`updated_at\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    UNIQUE INDEX \`emails_idempotency_key_key\`(\`idempotency_key\`),
    INDEX \`emails_status_idx\`(\`status\`),
    INDEX \`emails_created_at_idx\`(\`created_at\`),
    PRIMARY KEY (\`id\`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
`.trim();
function resolveMigrationsDir() {
    const candidates = [
        path.join(process.cwd(), 'database', 'migrations'),
        path.join(__dirname, '../../../../database/migrations'),
        path.join(__dirname, '../../../database/migrations'),
    ];
    for (const candidate of candidates) {
        if (fs.existsSync(candidate)) {
            return candidate;
        }
    }
    return null;
}
function loadMigrationSqlFiles() {
    const migrationsDir = resolveMigrationsDir();
    if (!migrationsDir) {
        logger.warn('Migration files not found on disk. Using built-in SQL.');
        return [{ name: '001_initial.sql', sql: INITIAL_MIGRATION_SQL }];
    }
    const files = fs
        .readdirSync(migrationsDir)
        .filter((file) => file.endsWith('.sql'))
        .sort();
    if (files.length === 0) {
        logger.warn(`No .sql files in ${migrationsDir}. Using built-in SQL.`);
        return [{ name: '001_initial.sql', sql: INITIAL_MIGRATION_SQL }];
    }
    return files.map((file) => ({
        name: file,
        sql: fs.readFileSync(path.join(migrationsDir, file), 'utf8'),
    }));
}
async function runDatabaseMigrations(configService) {
    const host = configService.get('database.host', '127.0.0.1');
    const port = configService.get('database.port', 3306);
    const user = configService.get('database.user', 'root');
    const password = configService.get('database.password', '');
    const database = configService.get('database.name', 'mail_service');
    logger.log(`Running migrations on ${database} at ${host}:${port}`);
    const connection = await mariadb.createConnection({
        host,
        port,
        user,
        password,
        database,
        multipleStatements: true,
        connectTimeout: 10000,
    });
    try {
        const migrations = loadMigrationSqlFiles();
        for (const migration of migrations) {
            logger.log(`Running migration: ${migration.name}`);
            await connection.query(migration.sql);
        }
        logger.log('Migrations completed successfully.');
    }
    finally {
        await connection.end();
    }
}
//# sourceMappingURL=run-migrations.js.map