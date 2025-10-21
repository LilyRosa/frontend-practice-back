import { Module } from '@nestjs/common';
import { PlacesOfWorldService } from './places-of-world.service';
import { PlacesOfWorldController } from './places-of-world.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlacesOfWorld } from './entities/places-of-world.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PlacesOfWorld])],
  controllers: [PlacesOfWorldController],
  providers: [PlacesOfWorldService],
})
export class PlacesOfWorldModule {}
