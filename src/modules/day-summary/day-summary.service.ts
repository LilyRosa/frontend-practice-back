import { Injectable } from '@nestjs/common';
import { CreateDaySummaryDto } from './dto/create-day-summary.dto';
import { UpdateDaySummaryDto } from './dto/update-day-summary.dto';

@Injectable()
export class DaySummaryService {
  create(createDaySummaryDto: CreateDaySummaryDto) {
    return 'This action adds a new daySummary';
  }

  findAll() {
    return `This action returns all daySummary`;
  }

  findOne(id: number) {
    return `This action returns a #${id} daySummary`;
  }

  update(id: number, updateDaySummaryDto: UpdateDaySummaryDto) {
    return `This action updates a #${id} daySummary`;
  }

  remove(id: number) {
    return `This action removes a #${id} daySummary`;
  }
}
