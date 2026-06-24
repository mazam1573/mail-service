function resolveDatabaseHost(host) {
  const value = (host ?? '127.0.0.1').trim();
  return value === 'localhost' ? '127.0.0.1' : value;
}

function getDatabasePoolConfig() {
  const readEnvValue = (value) => {
    if (!value) return '';
    const trimmed = String(value).trim();
    if (
      (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'"))
    ) {
      return trimmed.slice(1, -1);
    }
    return trimmed;
  };

  const resolveDatabaseHost = (host) => {
    const value = (host ?? '127.0.0.1').trim();
    return value === 'localhost' ? '127.0.0.1' : value;
  };

  return {
    host: resolveDatabaseHost(process.env.DATABASE_HOST),
    port: parseInt(process.env.DATABASE_PORT ?? '3306', 10),
    user: readEnvValue(process.env.DATABASE_USER) || 'root',
    password: readEnvValue(process.env.DATABASE_PASSWORD),
    database: readEnvValue(process.env.DATABASE_NAME) || 'mail_service',
    connectTimeout: 10000,
    multipleStatements: true,
  };
}

module.exports = { resolveDatabaseHost, getDatabasePoolConfig };
