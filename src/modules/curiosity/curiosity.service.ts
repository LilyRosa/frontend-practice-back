import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCuriosityDto } from './dto/create-curiosity.dto';
import { UpdateCuriosityDto } from './dto/update-curiosity.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Curiosity } from './entities/curiosity.entity';
import { Repository } from 'typeorm';
import { Cat } from '../cat/entities/cat.entity';

@Injectable()
export class CuriosityService {
  constructor(
    @InjectRepository(Curiosity)
    private readonly curiosityRepository: Repository<Curiosity>,
    @InjectRepository(Cat)
    private readonly catRepository: Repository<Cat>,
  ) {}

  async create(createCuriosityDto: CreateCuriosityDto): Promise<Curiosity> {
    const cat = await this.catRepository.findOne({
      where: { id: createCuriosityDto.catId },
    });

    if (!cat) {
      throw new NotFoundException(
        `Gato con id ${createCuriosityDto.catId} no encontrado`,
      );
    }

    const curiosity = this.curiosityRepository.create({
      description: createCuriosityDto.description,
      cat: cat,
    });

    return this.curiosityRepository.save(curiosity);
  }

  async findAll(): Promise<Curiosity[]> {
    return this.curiosityRepository.find();
  }

  async findById(id: number): Promise<Curiosity> {
    const curiosity = await this.curiosityRepository.findOne({
      where: { id: id },
      relations: ['cat'],
    });

    if (!curiosity) {
      throw new NotFoundException(`Curiosidad con id ${id} no encontrado`);
    }
    return curiosity;
  }

  async findByCatId(id: number): Promise<Curiosity[]> {
    const curiosities = await this.curiosityRepository.find({
      where: {
        cat: { id: id },
      },
      relations: ['cat'],
    });

    if (!curiosities || curiosities.length === 0) {
      throw new NotFoundException(`Gato con id ${id} no encontrado`);
    }
    return curiosities;
  }

  async update(
    id: number,
    updateCuriosityDto: UpdateCuriosityDto,
  ): Promise<Curiosity> {
    const curiosity = await this.findById(id);
    Object.assign(curiosity, updateCuriosityDto);
    return this.curiosityRepository.save(curiosity);
  }

  async remove(id: number): Promise<void> {
    const curiosity = await this.findById(id);
    await this.curiosityRepository.remove(curiosity);
  }
}
