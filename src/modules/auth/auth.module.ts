// archivo: modules/auth/auth.module.ts

import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
// 🔑 Importaciones necesarias para TypeORM
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../user/entities/user.entity';

import AuthController from './auth.controller';
import AuthService from './auth.service';
import { JwtStrategy } from '../../common/strategies/jwt.strategy';
import { JwtAuthGuard } from '../../common/guards/jwt.guard';

@Module({
  imports: [
    ConfigModule,
    // ✅ CORRECCIÓN CLAVE: Registrar la entidad User en este módulo
    TypeOrmModule.forFeature([User]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      global: true,
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('SECRET_KEY'),
        signOptions: { expiresIn: '24h' },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, JwtAuthGuard],
  exports: [JwtAuthGuard, AuthService, TypeOrmModule], // Se exporta TypeOrmModule para que otros módulos puedan usar la entidad User.
})
export class AuthModule {} // ✅ Exportación nombrada, ya corregida.
