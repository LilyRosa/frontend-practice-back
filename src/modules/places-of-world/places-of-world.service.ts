import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePlacesOfWorldDto } from './dto/create-places-of-world.dto';
import { UpdatePlacesOfWorldDto } from './dto/update-places-of-world.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { PlacesOfWorld } from './entities/places-of-world.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PlacesOfWorldService {
  constructor(
    @InjectRepository(PlacesOfWorld)
    private readonly placesOfWorldRepository: Repository<PlacesOfWorld>,
  ) {}

  async create(
    createPlacesOfWorldDto: CreatePlacesOfWorldDto,
  ): Promise<PlacesOfWorld> {
    const place = this.placesOfWorldRepository.create(createPlacesOfWorldDto);
    place.visited = false;
    return this.placesOfWorldRepository.save(place);
  }

  async findAll(): Promise<PlacesOfWorld[]> {
    return this.placesOfWorldRepository.find();
  }

  async findById(id: number): Promise<PlacesOfWorld> {
    const place = await this.placesOfWorldRepository.findOne({
      where: { id: id },
    });

    if (!place) {
      throw new NotFoundException(`Lugar con id ${id} no encontrado`);
    }

    return place;
  }

  async update(
    id: number,
    updatePlacesOfWorldDto: UpdatePlacesOfWorldDto,
  ): Promise<PlacesOfWorld> {
    const place = await this.findById(id);
    Object.assign(place, updatePlacesOfWorldDto);
    return this.placesOfWorldRepository.save(place);
  }

  async remove(id: number): Promise<void> {
    const place = await this.findById(id);
    await this.placesOfWorldRepository.remove(place);
  }
}
