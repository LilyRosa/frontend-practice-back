import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGoodBadDto } from './dto/create-good-bad.dto';
import { UpdateGoodBadDto } from './dto/update-good-bad.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { GoodBad } from './entities/good-bad.entity';
import { Repository } from 'typeorm';

export enum GoodBadState {
  PRO = 'pro',
  CONTRA = 'contra',
}

@Injectable()
export class GoodBadService {
  constructor(
    @InjectRepository(GoodBad)
    private readonly goodBadRepository: Repository<GoodBad>,
  ) {}

  async create(createGoodBadDto: CreateGoodBadDto): Promise<GoodBad> {
    const gb = this.goodBadRepository.create(createGoodBadDto);
    return this.goodBadRepository.save(gb);
  }

  async findAll(): Promise<GoodBad[]> {
    return this.goodBadRepository.find();
  }

  async findById(id: number): Promise<GoodBad> {
    const gb = await this.goodBadRepository.findOne({ where: { id: id } });

    if (!gb) {
      throw new NotFoundException(`Mensaje con id ${id} no encontrado`);
    }

    return gb;
  }

  async findByState(state: GoodBadState): Promise<GoodBad[]> {
    const gb = await this.goodBadRepository.find({
      where: { state: state },
    });

    if (!gb) {
      throw new NotFoundException(`Mensaje con estado ${state} no encontrado`);
    }

    return gb;
  }

  async update(
    id: number,
    updateGoodBadDto: UpdateGoodBadDto,
  ): Promise<GoodBad> {
    const gb = await this.findById(id);
    Object.assign(gb, updateGoodBadDto);
    return this.goodBadRepository.save(gb);
  }

  async remove(id: number): Promise<void> {
    const gb = await this.findById(id);
    await this.goodBadRepository.remove(gb);
  }
}
