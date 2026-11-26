import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateShoppingDto } from './dto/create-shopping.dto';
import { UpdateShoppingDto } from './dto/update-shopping.dto';
import { Shopping } from './entities/shopping.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ShoppingService {
  constructor(
    @InjectRepository(Shopping)
    private readonly shoppingRepository: Repository<Shopping>,
  ) {}

  async create(createShoppingDto: CreateShoppingDto): Promise<Shopping> {
    if (
      (await this.findAll()).filter(
        (p) => p.product === createShoppingDto.product,
      ).length > 0
    ) {
      throw new ConflictException('Ese producto ya existe en la lista');
    }
    const product = this.shoppingRepository.create(createShoppingDto);
    product.productGotten = false;
    return this.shoppingRepository.save(product);
  }

  async findAll(): Promise<Shopping[]> {
    return this.shoppingRepository.find();
  }

  async findById(id: number): Promise<Shopping> {
    const product = await this.shoppingRepository.findOne({
      where: { id: id },
    });

    if (!product) {
      throw new NotFoundException(`Producto con id ${id} no encontrado`);
    }

    return product;
  }

  async update(
    id: number,
    updateShoppingDto: UpdateShoppingDto,
  ): Promise<Shopping> {
    const product = await this.findById(id);
    Object.assign(product, updateShoppingDto);
    return this.shoppingRepository.save(product);
  }

  async remove(id: number): Promise<void> {
    const product = await this.findById(id);
    await this.shoppingRepository.remove(product);
  }
}
