import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseEnumPipe,
} from '@nestjs/common';
import { GoodBadService } from './good-bad.service';
import { CreateGoodBadDto } from './dto/create-good-bad.dto';
import { UpdateGoodBadDto } from './dto/update-good-bad.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

export enum GoodBadState {
  PRO = 'pro',
  CONTRA = 'contra',
}

@ApiTags('good-bad')
@Controller('good-bad')
export class GoodBadController {
  constructor(private readonly goodBadService: GoodBadService) {}

  @Post()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Crear un mensaje' })
  create(@Body() createGoodBadDto: CreateGoodBadDto) {
    return this.goodBadService.create(createGoodBadDto);
  }

  @Get()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener todos los mensajes' })
  findAll() {
    return this.goodBadService.findAll();
  }

  @Get(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener un mensaje dado su id' })
  findById(@Param('id') id: string) {
    return this.goodBadService.findById(+id);
  }

  @Get('by-state/:state')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener los mensajes dado su estado' })
  findByState(
    @Param('state', new ParseEnumPipe(GoodBadState)) state: GoodBadState,
  ) {
    return this.goodBadService.findByState(state);
  }

  @Patch(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Actualizar un mensaje dado su id' })
  update(@Param('id') id: string, @Body() updateGoodBadDto: UpdateGoodBadDto) {
    return this.goodBadService.update(+id, updateGoodBadDto);
  }

  @Delete(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Eliminar un mensaje dado su id' })
  remove(@Param('id') id: string) {
    return this.goodBadService.remove(+id);
  }
}
