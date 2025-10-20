// orm.cli.config.ts (en la raíz del proyecto)

import { DataSource, DataSourceOptions } from 'typeorm';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config();

const AppDataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/migrations/*.js'],

  cli: {
    migrationsDir: 'src/migrations',
  },

  synchronize: false,
} as DataSourceOptions;

export default new DataSource(AppDataSourceOptions);
