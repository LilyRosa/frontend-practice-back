import { Injectable } from '@nestjs/common';
import { CreatePlacesOfWorldDto } from './dto/create-places-of-world.dto';
import { UpdatePlacesOfWorldDto } from './dto/update-places-of-world.dto';

@Injectable()
export class PlacesOfWorldService {
  create(createPlacesOfWorldDto: CreatePlacesOfWorldDto) {
    return 'This action adds a new placesOfWorld';
  }

  findAll() {
    return `This action returns all placesOfWorld`;
  }

  findOne(id: number) {
    return `This action returns a #${id} placesOfWorld`;
  }

  update(id: number, updatePlacesOfWorldDto: UpdatePlacesOfWorldDto) {
    return `This action updates a #${id} placesOfWorld`;
  }

  remove(id: number) {
    return `This action removes a #${id} placesOfWorld`;
  }
}
