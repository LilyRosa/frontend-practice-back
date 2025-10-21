import { Module } from '@nestjs/common';
import { CuriosityService } from './curiosity.service';
import { CuriosityController } from './curiosity.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Curiosity } from './entities/curiosity.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Curiosity])],
  controllers: [CuriosityController],
  providers: [CuriosityService],
})
export class CuriosityModule {}
