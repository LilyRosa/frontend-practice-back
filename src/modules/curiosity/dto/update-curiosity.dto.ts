import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateCuriosityDto } from './create-curiosity.dto';

export class UpdateCuriosityDto extends PartialType(CreateCuriosityDto) {
  @ApiProperty()
  description: string;
}
