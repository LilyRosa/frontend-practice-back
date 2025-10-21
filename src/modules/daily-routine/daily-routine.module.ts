import { Module } from '@nestjs/common';
import { DailyRoutineService } from './daily-routine.service';
import { DailyRoutineController } from './daily-routine.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DailyRoutine } from './entities/daily-routine.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DailyRoutine])],
  controllers: [DailyRoutineController],
  providers: [DailyRoutineService],
})
export class DailyRoutineModule {}
