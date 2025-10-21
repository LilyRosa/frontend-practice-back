import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { DailyRoutineService } from './daily-routine.service';
import { CreateDailyRoutineDto } from './dto/create-daily-routine.dto';
import { UpdateDailyRoutineDto } from './dto/update-daily-routine.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('daily-routine')
@Controller('daily-routine')
export class DailyRoutineController {
  constructor(private readonly dailyRoutineService: DailyRoutineService) {}

  @Post()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Crear una actividad' })
  create(@Body() createDailyRoutineDto: CreateDailyRoutineDto) {
    return this.dailyRoutineService.create(createDailyRoutineDto);
  }

  @Get()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener todas las actividades' })
  findAll() {
    return this.dailyRoutineService.findAll();
  }

  @Get(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener una actividad dado el id' })
  findById(@Param('id') id: string) {
    return this.dailyRoutineService.findById(+id);
  }

  @Patch(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Actualizar una actividad dado el id' })
  update(
    @Param('id') id: string,
    @Body() updateDailyRoutineDto: UpdateDailyRoutineDto,
  ) {
    return this.dailyRoutineService.update(+id, updateDailyRoutineDto);
  }

  @Delete(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Eliminar una actividad dado el id' })
  remove(@Param('id') id: string) {
    return this.dailyRoutineService.remove(+id);
  }
}
