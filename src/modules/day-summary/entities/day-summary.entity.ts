import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum DayState {
  SAD = 'sad',
  DISAPPOINTED = 'disappointed',
  STRESSED = 'stressed',
  NEUTRAL = 'neutral',
  HAPPY = 'happy',
  EXCITED = 'excited',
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
