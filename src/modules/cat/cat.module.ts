import { Module } from '@nestjs/common';
import { CatService } from './cat.service';
import { CatController } from './cat.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cat } from './entities/cat.entity';
import { Curiosity } from '../curiosity/entities/curiosity.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Cat, Curiosity])],
  controllers: [CatController],
  providers: [CatService],
  exports: [TypeOrmModule],
})
export class CatModule {}
