import type { Knex } from 'knex';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, './.env') });

const config: { [key: string]: Knex.Config } = {
  production: {
    client: 'pg',
    connection: process.env.DATABASE_URL,
    pool: { min: 2, max: 20 },
    migrations: {
      directory: path.join(__dirname, 'src/database/migrations'),
      tableName: 'knex_migrations',
      extension: 'ts'
    }
  },
  development: {
    client: 'pg',
    connection: process.env.DATABASE_URL || 'postgresql://food_app_admin:SecretProductionPassword2026@localhost:5432/food_delivery_prod',
    pool: { min: 2, max: 10 },
    migrations: {
      directory: path.join(__dirname, 'src/database/migrations'),
      tableName: 'knex_migrations',
      extension: 'ts'
    }
  }
};

export default config;