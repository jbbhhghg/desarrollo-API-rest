import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AdministradorService } from './administrador.service';
import { CreateAdministradorDto } from './dto/create-administrador.dto';
import { UpdateAdministradorDto } from './dto/update-administrador.dto';

@Controller('administrador')
export class AdministradorController {
  constructor(private readonly administradorService: AdministradorService) {}

  @Post()
  create(@Body() createAdministradorDto: CreateAdministradorDto) {
return `Crear administrador`}

  @Get()
  findAll() {
return `Buscar todos los administradores`  }

  @Get(':id')
  findOne(@Param('id') id: string) {
return `Buscar administrador por ${id}`  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAdministradorDto: UpdateAdministradorDto) {
return `modificar administrador por ${id}`  }
  // update(@Param('id') id: string, @Body() updateAdministradorDto: UpdateAdministradorDto) {
  @Delete(':id')
  remove(@Param('id') id: string) {
return `Eliminar administrador por ${id}`}
 @Get(':id')
  find(@Param('id') id: string) {
return `Buscar fecha creacion administrador por ${id}`  }

}
