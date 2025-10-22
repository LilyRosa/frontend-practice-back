import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateCuriosityDto } from './create-curiosity.dto';
import { IsNumber, IsString } from 'class-validator';

export class UpdateCuriosityDto extends PartialType(CreateCuriosityDto) {
  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty()
  @IsNumber()
  catId: number;
}
