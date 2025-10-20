import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum GoodBadState {
  PRO = 'pro',
  CONTRA = 'contra',
}

@Entity()
export class GoodBad {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  message: string;

  @Column()
  points: number;

  @Column()
  state: GoodBadState;
}
