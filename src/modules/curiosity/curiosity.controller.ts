import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CuriosityService } from './curiosity.service';
import { CreateCuriosityDto } from './dto/create-curiosity.dto';
import { UpdateCuriosityDto } from './dto/update-curiosity.dto';

@Controller('curiosity')
export class CuriosityController {
  constructor(private readonly curiosityService: CuriosityService) {}

  @Post()
  create(@Body() createCuriosityDto: CreateCuriosityDto) {
    return this.curiosityService.create(createCuriosityDto);
  }

  @Get()
  findAll() {
    return this.curiosityService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.curiosityService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCuriosityDto: UpdateCuriosityDto) {
    return this.curiosityService.update(+id, updateCuriosityDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.curiosityService.remove(+id);
  }
}
