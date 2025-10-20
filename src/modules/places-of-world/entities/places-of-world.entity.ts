import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class PlacesOfWorld {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  place: string;

  @Column()
  description: string;

  @Column()
  country: string;

  @Column()
  visited: boolean;
}
