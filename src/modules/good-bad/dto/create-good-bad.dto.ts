import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsString } from 'class-validator';

export enum GoodBadState {
  PRO = 'pro',
  CONTRA = 'contra',
}

export class CreateGoodBadDto {
  @ApiProperty()
  @IsString()
  message: string;

  @ApiProperty()
  @IsNumber()
  points: number;

  @ApiProperty()
  @IsEnum(GoodBadState)
  state: GoodBadState;
}
