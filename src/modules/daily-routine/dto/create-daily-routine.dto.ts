import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString } from 'class-validator';

export class CreateDailyRoutineDto {
  @ApiProperty()
  @IsString()
  activity: string;

  /*@ApiProperty()
  @IsBoolean()
  activityDone: boolean;*/
}
