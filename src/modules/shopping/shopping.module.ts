import { Module } from '@nestjs/common';
import { ShoppingService } from './shopping.service';
import { ShoppingController } from './shopping.controller';
import { Shopping } from './entities/shopping.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Shopping])],
  controllers: [ShoppingController],
  providers: [ShoppingService],
})
export class ShoppingModule {}
