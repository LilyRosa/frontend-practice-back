import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsEnum, IsString } from 'class-validator';

export enum DayState {
  SAD = 'sad',
  DISAPPOINTED = 'disappointed',
  STRESSED = 'stressed',
  NEUTRAL = 'neutral',
  HAPPY = 'happy',
  EXCITED = 'excited',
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
