// src/config/typeorm.config.ts
import { DataSource, DataSourceOptions } from 'typeorm';
import { config } from 'dotenv';
import { join } from 'path';

// Load environment variables
config({ path: `.env.${process.env.NODE_ENV || 'development'}` });

export const typeOrmConfig: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT ?? '5432', 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  // Entity files location
  entities: [join(__dirname, '..', 'modules', '**', '*.entity{.ts,.js}')],

  // Migration files location
  migrations: [join(__dirname, '..', '..', 'migrations', '*{.ts,.js}')],

  // Settings
  synchronize: process.env.DB_SYNCHRONIZE === 'true', // NEVER true in production
  logging: process.env.DB_LOGGING === 'true',

  // Migration settings
  migrationsTableName: 'migrations_history',
  migrationsRun: false, // We'll run migrations manually
};

// DataSource for TypeORM CLI
const dataSource = new DataSource(typeOrmConfig);

export default dataSource;
