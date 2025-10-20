import { Module } from '@nestjs/common';
import { PlacesOfWorldService } from './places-of-world.service';
import { PlacesOfWorldController } from './places-of-world.controller';

@Module({
  controllers: [PlacesOfWorldController],
  providers: [PlacesOfWorldService],
})
export class PlacesOfWorldModule {}
