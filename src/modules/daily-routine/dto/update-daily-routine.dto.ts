import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateDailyRoutineDto } from './create-daily-routine.dto';
import { IsBoolean, IsString } from 'class-validator';

export class UpdateDailyRoutineDto extends PartialType(CreateDailyRoutineDto) {
  @ApiProperty()
  @IsString()
  activity: string;

  @ApiProperty()
  @IsBoolean()
  activityDone: boolean;
}
