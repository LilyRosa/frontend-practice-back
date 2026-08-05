import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Cat } from './entities/cat.entity';
import { Repository } from 'typeorm';
import { Curiosity } from '../curiosity/entities/curiosity.entity';

@Injectable()
export class CatService {
  constructor(
    @InjectRepository(Curiosity)
    private readonly curiosityRepository: Repository<Curiosity>,
    @InjectRepository(Cat)
    private readonly catRepository: Repository<Cat>,
  ) {}

  async create(createCatDto: CreateCatDto): Promise<Cat> {
    const cat = this.catRepository.create(createCatDto as Partial<Cat>);
    return this.catRepository.save(cat);
  }

  async findAll(): Promise<Cat[]> {
    return this.catRepository.find({ relations: ['curiosities'] });
  }

  async findById(id: number): Promise<Cat> {
    const cat = await this.catRepository.findOne({
      where: { id: id },
      relations: ['curiosities'],
    });

    if (!cat) {
      throw new NotFoundException(`Gato con id ${id} no encontrado`);
    }
    return cat;
  }

  async update(id: number, updateCatDto: UpdateCatDto): Promise<Cat> {
    const cat = await this.findById(id);
    Object.assign(cat, updateCatDto);
    return this.catRepository.save(cat);
  }

  async remove(id: number): Promise<void> {
    const cat = await this.findById(id);
    await this.curiosityRepository.delete({ cat: { id: id } });
    await this.catRepository.remove(cat);
  }
}
