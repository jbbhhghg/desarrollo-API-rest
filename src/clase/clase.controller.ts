import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ClaseService } from './clase.service';
import { CreateClaseDto } from './dto/create-clase.dto';
import { UpdateClaseDto } from './dto/update-clase.dto';

@Controller('clase')
export class ClaseController {
  constructor(private readonly claseService: ClaseService) {}

  @Post()
  create(@Body() createClaseDto: CreateClaseDto) {
return `crear clase`  }

  @Get()
  findAll() {
return `buscar todas las clases`  }

  @Get(':id')
  findOne(@Param('id') id: string) {
return `buscar una clase por id ${id}`  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateClaseDto: UpdateClaseDto) {
return `modificar una clase por id ${id}`
}

  @Delete(':id')
  remove(@Param('id') id: string) {
return `eliminar una clase por id ${id}`
}
}
