import { Module } from '@nestjs/common';
import { GoodBadService } from './good-bad.service';
import { GoodBadController } from './good-bad.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GoodBad } from './entities/good-bad.entity';

@Module({
  imports: [TypeOrmModule.forFeature([GoodBad])],
  controllers: [GoodBadController],
  providers: [GoodBadService],
})
export class GoodBadModule {}
