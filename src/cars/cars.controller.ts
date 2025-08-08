import { Controller, Get, Post, Body, Patch, Param, Delete, Put, } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

@Controller('cars')
export class CarsController {
  constructor(private readonly carsService: CarsService) {}

  @Post()
  create(@Body() createCarDto: CreateCarDto) {
  return `Aqui se van a registrar 
          los carros`  }

  @Get()
  findAll() {
return "Aqui se van a" + 
" consultar todos los carros"}

  @Get(':id')
  findOne(@Param('id') id: string) {
return `Aqui se va a consultar carro por ${id}`}

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCarDto: UpdateCarDto) {
    return `Àqui se va actualizar
            el carro cuyo id: ${id}`
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.carsService.remove(+id);
  }
}
