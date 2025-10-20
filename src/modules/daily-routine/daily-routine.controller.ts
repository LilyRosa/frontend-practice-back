import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DailyRoutineService } from './daily-routine.service';
import { CreateDailyRoutineDto } from './dto/create-daily-routine.dto';
import { UpdateDailyRoutineDto } from './dto/update-daily-routine.dto';

@Controller('daily-routine')
export class DailyRoutineController {
  constructor(private readonly dailyRoutineService: DailyRoutineService) {}

  @Post()
  create(@Body() createDailyRoutineDto: CreateDailyRoutineDto) {
    return this.dailyRoutineService.create(createDailyRoutineDto);
  }

  @Get()
  findAll() {
    return this.dailyRoutineService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.dailyRoutineService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDailyRoutineDto: UpdateDailyRoutineDto) {
    return this.dailyRoutineService.update(+id, updateDailyRoutineDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.dailyRoutineService.remove(+id);
  }
}
