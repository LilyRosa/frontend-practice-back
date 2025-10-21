import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ShoppingService } from './shopping.service';
import { CreateShoppingDto } from './dto/create-shopping.dto';
import { UpdateShoppingDto } from './dto/update-shopping.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('shopping')
@Controller('shopping')
export class ShoppingController {
  constructor(private readonly shoppingService: ShoppingService) {}

  @Post()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Crear un producto' })
  create(@Body() createShoppingDto: CreateShoppingDto) {
    return this.shoppingService.create(createShoppingDto);
  }

  @Get()
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener todos los productos' })
  findAll() {
    return this.shoppingService.findAll();
  }

  @Get(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Obtener un producto dado el id' })
  findById(@Param('id') id: string) {
    return this.shoppingService.findById(+id);
  }

  @Patch(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Actualizar un producto dado el id' })
  update(
    @Param('id') id: string,
    @Body() updateShoppingDto: UpdateShoppingDto,
  ) {
    return this.shoppingService.update(+id, updateShoppingDto);
  }

  @Delete(':id')
  @ApiOkResponse()
  @ApiOperation({ summary: 'Eliminar un producto dado el id' })
  remove(@Param('id') id: string) {
    return this.shoppingService.remove(+id);
  }
}
