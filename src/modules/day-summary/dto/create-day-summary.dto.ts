import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsEnum, IsString } from 'class-validator';

export enum DayState {
  BAD = 'bad',
  NORMAL = 'normal',
  GOOD = 'good',
}

export class CreateDaySummaryDto {
  @ApiProperty()
  @IsEnum(DayState)
  state: DayState;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty()
  @IsDate()
  date: Date;
}
