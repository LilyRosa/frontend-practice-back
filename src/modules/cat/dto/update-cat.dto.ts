import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateCatDto } from './create-cat.dto';

export class UpdateCatDto extends PartialType(CreateCatDto) {
  @ApiProperty()
  name: string;
  @ApiProperty()
  birth: Date;
  @ApiProperty()
  death: Date;
  @ApiProperty()
  photo: string;
}
