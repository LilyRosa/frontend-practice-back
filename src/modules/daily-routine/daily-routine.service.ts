import { Injectable } from '@nestjs/common';
import { CreateDailyRoutineDto } from './dto/create-daily-routine.dto';
import { UpdateDailyRoutineDto } from './dto/update-daily-routine.dto';

@Injectable()
export class DailyRoutineService {
  create(createDailyRoutineDto: CreateDailyRoutineDto) {
    return 'This action adds a new dailyRoutine';
  }

  findAll() {
    return `This action returns all dailyRoutine`;
  }

  findOne(id: number) {
    return `This action returns a #${id} dailyRoutine`;
  }

  update(id: number, updateDailyRoutineDto: UpdateDailyRoutineDto) {
    return `This action updates a #${id} dailyRoutine`;
  }

  remove(id: number) {
    return `This action removes a #${id} dailyRoutine`;
  }
}
