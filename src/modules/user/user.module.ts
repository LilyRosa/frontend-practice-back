// archivo: src/seeder/seeder.module.ts

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './entities/user.entity';
import AdminSeederService from './admin-seeder.service';

@Module({
  imports: [ConfigModule, TypeOrmModule.forFeature([User])],
  providers: [AdminSeederService],
  exports: [AdminSeederService],
})
export class SeederModule {}
