import { Injectable } from '@nestjs/common';
import { CreateGoodBadDto } from './dto/create-good-bad.dto';
import { UpdateGoodBadDto } from './dto/update-good-bad.dto';

@Injectable()
export class GoodBadService {
  create(createGoodBadDto: CreateGoodBadDto) {
    return 'This action adds a new goodBad';
  }

  findAll() {
    return `This action returns all goodBad`;
  }

  findOne(id: number) {
    return `This action returns a #${id} goodBad`;
  }

  update(id: number, updateGoodBadDto: UpdateGoodBadDto) {
    return `This action updates a #${id} goodBad`;
  }

  remove(id: number) {
    return `This action removes a #${id} goodBad`;
  }
}
