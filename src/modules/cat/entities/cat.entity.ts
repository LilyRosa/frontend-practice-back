import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Curiosity } from '../../curiosity/entities/curiosity.entity'; // Asume que están en el mismo directorio

@Entity()
export class Cat {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  name: string;

  @Column({ type: 'timestamp', nullable: true })
  birth: Date; // Usamos Date para fechas

  @Column({ type: 'timestamp', nullable: true })
  death: Date; // Se permite null si el gato sigue vivo

  @Column({ nullable: true })
  photo: string;

  @OneToMany(() => Curiosity, (curiosity) => curiosity.cat, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  curiosities: Curiosity[];
}
