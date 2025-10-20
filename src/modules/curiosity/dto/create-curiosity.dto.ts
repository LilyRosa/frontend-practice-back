import { ApiProperty } from '@nestjs/swagger';

export class CreateCuriosityDto {
  @ApiProperty()
  description: string;
}
