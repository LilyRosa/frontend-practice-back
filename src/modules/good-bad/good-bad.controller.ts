import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { GoodBadService } from './good-bad.service';
import { CreateGoodBadDto } from './dto/create-good-bad.dto';
import { UpdateGoodBadDto } from './dto/update-good-bad.dto';

@Controller('good-bad')
export class GoodBadController {
  constructor(private readonly goodBadService: GoodBadService) {}

  @Post()
  create(@Body() createGoodBadDto: CreateGoodBadDto) {
    return this.goodBadService.create(createGoodBadDto);
  }

  @Get()
  findAll() {
    return this.goodBadService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.goodBadService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGoodBadDto: UpdateGoodBadDto) {
    return this.goodBadService.update(+id, updateGoodBadDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.goodBadService.remove(+id);
  }
}
