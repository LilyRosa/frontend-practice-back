import { Module } from '@nestjs/common';
import { DaySummaryService } from './day-summary.service';
import { DaySummaryController } from './day-summary.controller';

@Module({
  controllers: [DaySummaryController],
  providers: [DaySummaryService],
})
export class DaySummaryModule {}
