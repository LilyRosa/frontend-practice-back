// src/database/database.provider.ts

import { DynamicModule } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Environment } from '../common/enum/environment.enum';
import { ConnectOptions } from 'typeorm';

export const DatabaseProvider: DynamicModule = TypeOrmModule.forRootAsync({
  inject: [ConfigService],
  async useFactory(config: ConfigService) {
    // const isDevelopmentEnv = config.get('NODE_ENV') !== Environment.Production;

    const dbConfig = {
      type: 'postgres',
      host: config.get('DB_HOST'),
      port: +config.get('DB_PORT'),
      username: config.get('DB_USER'),
      password: config.get('DB_PASSWORD'),
      database: config.get('DB_NAME'),

      entities: [__dirname + '/../modules/**/*.entity{.ts,.js}'],

      synchronize: true, // Mantener en true para la creación automática

      // 💡 Asegúrate de que logging esté en true para ver las consultas SQL
      logging: true,
    } as ConnectOptions;

    return dbConfig;
  },
});
