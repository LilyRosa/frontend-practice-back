import { ApiProperty } from '@nestjs/swagger';

export enum DayState {
  BAD = 'bad',
  NORMAL = 'normal',
  GOOD = 'good',
}

export class CreateDaySummaryDto {
  @ApiProperty()
  state: DayState;
  @ApiProperty()
  description: string;
  @ApiProperty()
  day: Date;
}
