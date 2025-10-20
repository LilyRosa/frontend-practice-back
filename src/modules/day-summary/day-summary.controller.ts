import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DaySummaryService } from './day-summary.service';
import { CreateDaySummaryDto } from './dto/create-day-summary.dto';
import { UpdateDaySummaryDto } from './dto/update-day-summary.dto';

@Controller('day-summary')
export class DaySummaryController {
  constructor(private readonly daySummaryService: DaySummaryService) {}

  @Post()
  create(@Body() createDaySummaryDto: CreateDaySummaryDto) {
    return this.daySummaryService.create(createDaySummaryDto);
  }

  @Get()
  findAll() {
    return this.daySummaryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.daySummaryService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDaySummaryDto: UpdateDaySummaryDto) {
    return this.daySummaryService.update(+id, updateDaySummaryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.daySummaryService.remove(+id);
  }
}
