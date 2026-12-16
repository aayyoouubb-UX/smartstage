import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CreateStageDto, UpdateStageDto } from './stage.dto';
import { StagesService } from './stages.service';

@Controller('stages')
export class StagesController {
  constructor(private readonly stages: StagesService) {}

  @Get() findAll() { return this.stages.findAll(); }

  @Get('ville/:ville') findByVille(@Param('ville') ville: string) { return this.stages.findByVille(ville); }

  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.stages.findOne(id); }

  @Post() create(@Body() dto: CreateStageDto) { return this.stages.create(dto); }

  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateStageDto) {
    return this.stages.update(id, dto);
  }

  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.stages.remove(id); }
}
