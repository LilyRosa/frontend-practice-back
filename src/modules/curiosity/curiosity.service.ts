import { Injectable } from '@nestjs/common';
import { CreateCuriosityDto } from './dto/create-curiosity.dto';
import { UpdateCuriosityDto } from './dto/update-curiosity.dto';

@Injectable()
export class CuriosityService {
  create(createCuriosityDto: CreateCuriosityDto) {
    return 'This action adds a new curiosity';
  }

  findAll() {
    return `This action returns all curiosity`;
  }

  findOne(id: number) {
    return `This action returns a #${id} curiosity`;
  }

  update(id: number, updateCuriosityDto: UpdateCuriosityDto) {
    return `This action updates a #${id} curiosity`;
  }

  remove(id: number) {
    return `This action removes a #${id} curiosity`;
  }
}
