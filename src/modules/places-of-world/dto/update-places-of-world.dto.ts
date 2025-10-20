import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreatePlacesOfWorldDto } from './create-places-of-world.dto';

export class UpdatePlacesOfWorldDto extends PartialType(
  CreatePlacesOfWorldDto,
) {
  @ApiProperty()
  place: string;
  @ApiProperty()
  description: string;
  @ApiProperty()
  country: string;
  @ApiProperty()
  visited: boolean;
}
