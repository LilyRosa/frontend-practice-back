import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateShoppingDto {
  @ApiProperty()
  @IsString()
  product: string;
}
