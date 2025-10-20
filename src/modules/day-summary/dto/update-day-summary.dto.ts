import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateDaySummaryDto } from './create-day-summary.dto';

export enum DayState {
  BAD = 'bad',
  NORMAL = 'normal',
  GOOD = 'good',
}

export class UpdateDaySummaryDto extends PartialType(CreateDaySummaryDto) {
  @ApiProperty()
  state: DayState;
  @ApiProperty()
  description: string;
  @ApiProperty()
  day: Date;
}
