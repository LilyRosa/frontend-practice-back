import { Module } from '@nestjs/common';
import { DailyRoutineService } from './daily-routine.service';
import { DailyRoutineController } from './daily-routine.controller';

@Module({
  controllers: [DailyRoutineController],
  providers: [DailyRoutineService],
})
export class DailyRoutineModule {}
