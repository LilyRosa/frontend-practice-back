import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { CatService } from './cat.service';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('cat')
@Controller('cat')
export class CatController {
  constructor(private readonly catService: CatService) {}

  @Post()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Crear un gato' })
  create(@Body() createCatDto: CreateCatDto) {
    return this.catService.create(createCatDto);
  }

  @Get()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener todos los gatos' })
  findAll() {
    return this.catService.findAll();
  }

  @Get(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener un gato dado su id' })
  findById(@Param('id') id: string) {
    return this.catService.findById(+id);
  }

  @Patch(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Actualizar un gato dado su id' })
  update(@Param('id') id: string, @Body() updateCatDto: UpdateCatDto) {
    return this.catService.update(+id, updateCatDto);
  }

  @Delete(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Eliminar un gato dado su id' })
  remove(@Param('id') id: string) {
    return this.catService.remove(+id);
  }
}
