import { ApiProperty } from '@nestjs/swagger';

export class CreateShoppingDto {
  @ApiProperty()
  product: string;
  @ApiProperty()
  productGotten: boolean;
}
