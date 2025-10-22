import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreatePlacesOfWorldDto } from './create-places-of-world.dto';
import { IsBoolean, IsString } from 'class-validator';

export class UpdatePlacesOfWorldDto extends PartialType(
  CreatePlacesOfWorldDto,
) {
  @ApiProperty()
  @IsString()
  place: string;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty()
  @IsString()
  country: string;

  @ApiProperty()
  @IsBoolean()
  visited: boolean;
}
