import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PlacesOfWorldService } from './places-of-world.service';
import { CreatePlacesOfWorldDto } from './dto/create-places-of-world.dto';
import { UpdatePlacesOfWorldDto } from './dto/update-places-of-world.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('places-of-world')
@Controller('places-of-world')
export class PlacesOfWorldController {
  constructor(private readonly placesOfWorldService: PlacesOfWorldService) {}

  @Post()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Crear un lugar' })
  create(@Body() createPlacesOfWorldDto: CreatePlacesOfWorldDto) {
    return this.placesOfWorldService.create(createPlacesOfWorldDto);
  }

  @Get()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener todos los lugares' })
  findAll() {
    return this.placesOfWorldService.findAll();
  }

  @Get(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener un lugar dado su id' })
  findById(@Param('id') id: string) {
    return this.placesOfWorldService.findById(+id);
  }

  @Patch(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Actualizar un lugar' })
  update(
    @Param('id') id: string,
    @Body() updatePlacesOfWorldDto: UpdatePlacesOfWorldDto,
  ) {
    return this.placesOfWorldService.update(+id, updatePlacesOfWorldDto);
  }

  @Delete(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Eliminar un lugar' })
  remove(@Param('id') id: string) {
    return this.placesOfWorldService.remove(+id);
  }
}
