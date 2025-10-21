import { Module } from '@nestjs/common';
import { DaySummaryService } from './day-summary.service';
import { DaySummaryController } from './day-summary.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DaySummary } from './entities/day-summary.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DaySummary])],
  controllers: [DaySummaryController],
  providers: [DaySummaryService],
})
export class DaySummaryModule {}
