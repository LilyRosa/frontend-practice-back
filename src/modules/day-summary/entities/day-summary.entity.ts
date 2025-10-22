import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum DayState {
  BAD = 'bad',
  NORMAL = 'normal',
  GOOD = 'good',
}

@Entity()
export class DaySummary {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  state: DayState;

  @Column()
  description: string;

  @Column()
  date: Date;
}
