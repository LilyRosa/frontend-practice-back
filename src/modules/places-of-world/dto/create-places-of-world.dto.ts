import { ApiProperty } from '@nestjs/swagger';

export class CreatePlacesOfWorldDto {
  @ApiProperty()
  place: string;
  @ApiProperty()
  description: string;
  @ApiProperty()
  country: string;
  @ApiProperty()
  visited: boolean;
}
