'use strict';

/**
 * Fixes "Table 'contacts_cmps' already exists" and related contact schema drift.
 * Drops stale contact tables, syncs strapi_database_schema, then restart Strapi + seed.
 *
 * Run: cd axldrone && npm run repair:contact-schema
 * Then: npm run develop
 * Then: npm run seed:contact
 */

const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

const CONTACT_TABLE_PATTERNS = [
  /^contacts(_cmps)?$/,
  /^contact_pages(_cmps)?$/,
  /^components_contact_/,
  /^contact_inquiries$/,
];

function isContactTable(name) {
  return CONTACT_TABLE_PATTERNS.some((pattern) => pattern.test(name));
}

async function loadDbConfig() {
  const envPath = path.join(__dirname, '..', '.env');
  const env = fs.readFileSync(envPath, 'utf8');
  const read = (key, fallback = '') => {
    const match = env.match(new RegExp(`^${key}=(.*)$`, 'm'));
    return match ? match[1].replace(/^["']|["']$/g, '') : fallback;
  };

  return {
    host: read('DATABASE_HOST', '127.0.0.1'),
    port: Number(read('DATABASE_PORT', '3306')),
    user: read('DATABASE_USERNAME', 'root'),
    password: read('DATABASE_PASSWORD', ''),
    database: read('DATABASE_NAME', 'strapi_db'),
  };
}

async function main() {
  const dbConfig = await loadDbConfig();
  const connection = await mysql.createConnection(dbConfig);

  const [tables] = await connection.query('SHOW TABLES');
  const tableKey = `Tables_in_${dbConfig.database}`;
  const allNames = tables.map((row) => row[tableKey] || Object.values(row)[0]);
  const contactTables = allNames.filter(isContactTable);

  console.log('Contact tables to drop:');
  contactTables.forEach((name) => console.log(` - ${name}`));

  await connection.query('SET FOREIGN_KEY_CHECKS = 0');
  for (const table of contactTables) {
    await connection.query(`DROP TABLE IF EXISTS \`${table}\``);
    console.log(`Dropped ${table}`);
  }
  await connection.query('SET FOREIGN_KEY_CHECKS = 1');

  const [schemaRows] = await connection.query(
    'SELECT id, `schema` FROM strapi_database_schema ORDER BY id DESC LIMIT 1'
  );

  if (schemaRows.length) {
    const row = schemaRows[0];
    const snapshot = JSON.parse(row.schema);
    const before = snapshot.tables.length;
    snapshot.tables = snapshot.tables.filter((table) => !isContactTable(table.name));
    const removed = before - snapshot.tables.length;

    await connection.query('UPDATE strapi_database_schema SET `schema` = ? WHERE id = ?', [
      JSON.stringify(snapshot),
      row.id,
    ]);

    console.log(`Updated strapi_database_schema (removed ${removed} table definitions).`);
  } else {
    console.log('No strapi_database_schema row found; Strapi will create a fresh snapshot on boot.');
  }

  await connection.end();

  console.log('\nRepair complete.');
  console.log('Next steps:');
  console.log('  1. npm run develop');
  console.log('  2. npm run seed:contact');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
