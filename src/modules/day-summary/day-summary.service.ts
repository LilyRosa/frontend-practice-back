import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateDaySummaryDto } from './dto/create-day-summary.dto';
import { UpdateDaySummaryDto } from './dto/update-day-summary.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { DaySummary } from './entities/day-summary.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DaySummaryService {
  constructor(
    @InjectRepository(DaySummary)
    private readonly daySummaryRepository: Repository<DaySummary>,
  ) {}

  async create(createDaySummaryDto: CreateDaySummaryDto): Promise<DaySummary> {
    const day = this.daySummaryRepository.create(createDaySummaryDto);
    return this.daySummaryRepository.save(day);
  }

  async findAll(): Promise<DaySummary[]> {
    return this.daySummaryRepository.find();
  }

  async findById(id: number): Promise<DaySummary> {
    const day = await this.daySummaryRepository.findOne({ where: { id: id } });

    if (!day) {
      throw new NotFoundException(`Día con id ${id} no encontrado`);
    }

    return day;
  }

  async update(
    id: number,
    updateDaySummaryDto: UpdateDaySummaryDto,
  ): Promise<DaySummary> {
    const day = await this.findById(id);
    Object.assign(day, updateDaySummaryDto);
    return this.daySummaryRepository.save(day);
  }

  async remove(id: number): Promise<void> {
    const day = await this.findById(id);
    await this.daySummaryRepository.remove(day);
  }
}
