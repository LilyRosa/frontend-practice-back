import { ApiProperty } from '@nestjs/swagger';

export enum GoodBadState {
  PRO = 'pro',
  CONTRA = 'contra',
}

export class CreateGoodBadDto {
  @ApiProperty()
  message: string;
  @ApiProperty()
  points: number;
  @ApiProperty()
  state: GoodBadState;
}
