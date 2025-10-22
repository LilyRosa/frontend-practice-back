import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateShoppingDto } from './create-shopping.dto';
import { IsBoolean, IsString } from 'class-validator';

export class UpdateShoppingDto extends PartialType(CreateShoppingDto) {
  @ApiProperty()
  @IsString()
  product: string;

  @ApiProperty()
  @IsBoolean()
  productGotten: boolean;
}
