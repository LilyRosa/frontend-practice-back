import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { CuriosityService } from './curiosity.service';
import { CreateCuriosityDto } from './dto/create-curiosity.dto';
import { UpdateCuriosityDto } from './dto/update-curiosity.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('curiosity')
@Controller('curiosity')
export class CuriosityController {
  constructor(private readonly curiosityService: CuriosityService) {}

  @Post()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Crear una curiosidad' })
  create(@Body() createCuriosityDto: CreateCuriosityDto) {
    return this.curiosityService.create(createCuriosityDto);
  }

  @Get()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener todas las curiosidades' })
  findAll() {
    return this.curiosityService.findAll();
  }

  @Get(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener una curiosidad dado su id' })
  findById(@Param('id') id: string) {
    return this.curiosityService.findById(+id);
  }

  @Get('by-cat/:catId')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener una curiosidad dado su id' })
  findByCatId(@Param('catId') catId: string) {
    return this.curiosityService.findByCatId(+catId);
  }

  @Patch(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Actualizar una curiosidad dado su id' })
  update(
    @Param('id') id: string,
    @Body() updateCuriosityDto: UpdateCuriosityDto,
  ) {
    return this.curiosityService.update(+id, updateCuriosityDto);
  }

  @Delete(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Eliminar una curiosidad dado su id' })
  remove(@Param('id') id: string) {
    return this.curiosityService.remove(+id);
  }
}
