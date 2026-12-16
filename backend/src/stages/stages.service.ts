import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStageDto, UpdateStageDto } from './stage.dto';

@Injectable()
export class StagesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.stage.findMany({ orderBy: { id: 'asc' } });
  }

  findByVille(ville: string) {
    return this.prisma.stage.findMany({ where: { ville } });
  }

  async findOne(id: number) {
    const stage = await this.prisma.stage.findUnique({ where: { id } });
    if (!stage) throw new NotFoundException(`Offre ${id} introuvable`);
    return stage;
  }

  create(data: CreateStageDto) {
    return this.prisma.stage.create({ data });
  }

  async update(id: number, data: UpdateStageDto) {
    await this.findOne(id);
    return this.prisma.stage.update({ where: { id }, data });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.stage.delete({ where: { id } });
  }
}
