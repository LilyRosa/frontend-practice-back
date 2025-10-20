import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateDailyRoutineDto } from './create-daily-routine.dto';

export class UpdateDailyRoutineDto extends PartialType(CreateDailyRoutineDto) {
  @ApiProperty()
  activity: string;

  @ApiProperty()
  activityDone: boolean;
}
