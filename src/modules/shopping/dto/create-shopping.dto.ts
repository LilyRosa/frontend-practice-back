import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString } from 'class-validator';

export class CreateShoppingDto {
  @ApiProperty()
  @IsString()
  product: string;

  @ApiProperty()
  @IsBoolean()
  productGotten: boolean;
}
