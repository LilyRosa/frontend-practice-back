import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateGoodBadDto } from './create-good-bad.dto';

export enum GoodBadState {
  PRO = 'pro',
  CONTRA = 'contra',
}

export class UpdateGoodBadDto extends PartialType(CreateGoodBadDto) {
  @ApiProperty()
  message: string;
  @ApiProperty()
  points: number;
  @ApiProperty()
  state: GoodBadState;
}
