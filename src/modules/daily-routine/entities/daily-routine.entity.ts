import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class DailyRoutine {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  activity: string;

  @Column()
  activityDone: boolean;
}
