import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Cat } from '../../cat/entities/cat.entity'; // Asume que están en el mismo directorio

@Entity()
export class Curiosity {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  description: string;

  @ManyToOne(() => Cat, (cat) => cat.curiosities)
  @JoinColumn({ name: 'catId' })
  cat: Cat;

  @Column()
  catId: number;
}
