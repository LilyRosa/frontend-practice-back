import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PlacesOfWorldService } from './places-of-world.service';
import { CreatePlacesOfWorldDto } from './dto/create-places-of-world.dto';
import { UpdatePlacesOfWorldDto } from './dto/update-places-of-world.dto';

@Controller('places-of-world')
export class PlacesOfWorldController {
  constructor(private readonly placesOfWorldService: PlacesOfWorldService) {}

  @Post()
  create(@Body() createPlacesOfWorldDto: CreatePlacesOfWorldDto) {
    return this.placesOfWorldService.create(createPlacesOfWorldDto);
  }

  @Get()
  findAll() {
    return this.placesOfWorldService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.placesOfWorldService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePlacesOfWorldDto: UpdatePlacesOfWorldDto) {
    return this.placesOfWorldService.update(+id, updatePlacesOfWorldDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.placesOfWorldService.remove(+id);
  }
}
