import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString } from 'class-validator';

export class CreatePlacesOfWorldDto {
  @ApiProperty()
  @IsString()
  place: string;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty()
  @IsString()
  country: string;

  /* @ApiProperty()
  @IsBoolean()
  visited: boolean;*/
}
