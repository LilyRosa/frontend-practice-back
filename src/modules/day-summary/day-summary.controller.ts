import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { DaySummaryService } from './day-summary.service';
import { CreateDaySummaryDto } from './dto/create-day-summary.dto';
import { UpdateDaySummaryDto } from './dto/update-day-summary.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('day-summary')
@Controller('day-summary')
export class DaySummaryController {
  constructor(private readonly daySummaryService: DaySummaryService) {}

  @Post()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Crear el resumen de un día' })
  create(@Body() createDaySummaryDto: CreateDaySummaryDto) {
    return this.daySummaryService.create(createDaySummaryDto);
  }

  @Get()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener todos los resumenes de días' })
  findAll() {
    return this.daySummaryService.findAll();
  }

  @Get(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener un resumen de un día dado su id' })
  findById(@Param('id') id: string) {
    return this.daySummaryService.findById(+id);
  }

  @Patch(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Actualizar un resumen de un día dado su id' })
  update(
    @Param('id') id: string,
    @Body() updateDaySummaryDto: UpdateDaySummaryDto,
  ) {
    return this.daySummaryService.update(+id, updateDaySummaryDto);
  }

  @Delete(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Eliminar un resumen de un día dado su id' })
  remove(@Param('id') id: string) {
    return this.daySummaryService.remove(+id);
  }
}
