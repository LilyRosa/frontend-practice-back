import { Module } from '@nestjs/common';
import { GoodBadService } from './good-bad.service';
import { GoodBadController } from './good-bad.controller';

@Module({
  controllers: [GoodBadController],
  providers: [GoodBadService],
})
export class GoodBadModule {}
