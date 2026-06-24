require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mariadb = require('mariadb');
const { getDatabasePoolConfig } = require('./database-config');

async function runMigrations() {
  const config = getDatabasePoolConfig();

  console.log(
    `Connecting to database ${config.database} at ${config.host}:${config.port} as ${config.user}`,
  );

  const pool = mariadb.createPool(config);

  try {
    const migrationsDir = path.join(__dirname, '..', 'database', 'migrations');
    const files = fs
      .readdirSync(migrationsDir)
      .filter((file) => file.endsWith('.sql'))
      .sort();

    for (const file of files) {
      const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
      console.log(`Running migration: ${file}`);
      await pool.query(sql);
    }

    console.log('Migrations completed successfully.');
  } finally {
    await pool.end();
  }
}

runMigrations().catch((error) => {
  console.error('Migration failed:', error.message ?? error);
  if (error.cause?.sqlMessage) {
    console.error('Cause:', error.cause.sqlMessage);
  }
  process.exit(1);
});
