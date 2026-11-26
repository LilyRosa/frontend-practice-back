import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateDailyRoutineDto } from './dto/create-daily-routine.dto';
import { UpdateDailyRoutineDto } from './dto/update-daily-routine.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { DailyRoutine } from './entities/daily-routine.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DailyRoutineService {
  constructor(
    @InjectRepository(DailyRoutine)
    private readonly dailyRoutineRepository: Repository<DailyRoutine>,
  ) {}

  async create(
    createDailyRoutineDto: CreateDailyRoutineDto,
  ): Promise<DailyRoutine> {
    const activity = this.dailyRoutineRepository.create(createDailyRoutineDto);
    activity.activityDone = false;
    return this.dailyRoutineRepository.save(activity);
  }

  async findAll(): Promise<DailyRoutine[]> {
    return this.dailyRoutineRepository.find();
  }

  async findById(id: number): Promise<DailyRoutine> {
    const activity = await this.dailyRoutineRepository.findOne({
      where: { id: id },
    });

    if (!activity) {
      throw new NotFoundException(`Actividad con id ${id} no encontrado`);
    }

    return activity;
  }

  async update(
    id: number,
    updateDailyRoutineDto: UpdateDailyRoutineDto,
  ): Promise<DailyRoutine> {
    const activity = await this.findById(id);
    Object.assign(activity, updateDailyRoutineDto);
    return this.dailyRoutineRepository.save(activity);
  }

  async remove(id: number): Promise<void> {
    const activity = await this.findById(id);
    await this.dailyRoutineRepository.remove(activity);
  }
}
