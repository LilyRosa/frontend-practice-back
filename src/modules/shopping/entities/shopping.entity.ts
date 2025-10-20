import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Shopping {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  product: string;

  @Column()
  productGotten: boolean;
}
