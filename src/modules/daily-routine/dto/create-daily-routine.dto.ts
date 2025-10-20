import { ApiProperty } from '@nestjs/swagger';

export class CreateDailyRoutineDto {
  @ApiProperty()
  activity: string;

  @ApiProperty()
  activityDone: boolean;
}
