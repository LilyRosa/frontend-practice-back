import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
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

  private async checkDateExists(date: Date, excludeId?: number): Promise<void> {
    const existingDay = await this.daySummaryRepository
      .createQueryBuilder('day')
      .where('DATE(day.date) = DATE(:date)', {
        date: date.toISOString().split('T')[0],
      }) // Compara solo YYYY-MM-DD
      .andWhere(excludeId ? 'day.id != :excludeId' : '1=1', { excludeId })
      .getOne();

    if (existingDay) {
      throw new ConflictException(
        `Ya existe un resumen para la fecha ${date.toISOString().split('T')[0]}`,
      );
    }
  }

  async create(createDaySummaryDto: CreateDaySummaryDto): Promise<DaySummary> {
    await this.checkDateExists(createDaySummaryDto.date);

    const day = this.daySummaryRepository.create(createDaySummaryDto);
    return this.daySummaryRepository.save(day);
  }

  async update(
    id: number,
    updateDaySummaryDto: UpdateDaySummaryDto,
  ): Promise<DaySummary> {
    const day = await this.findById(id);

    if (updateDaySummaryDto.date && updateDaySummaryDto.date !== day.date) {
      await this.checkDateExists(updateDaySummaryDto.date, id);
    }

    Object.assign(day, updateDaySummaryDto);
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

  async remove(id: number): Promise<void> {
    const day = await this.findById(id);
    await this.daySummaryRepository.remove(day);
  }
}
