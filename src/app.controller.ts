import { Controller, Get, Post, Put, Patch, Delete } from '@nestjs/common';

@Controller()
export class AppController {


//end point
//un metodo de una clase 
//que recibe una request
//y puedeenviar una respuesta
  @Get()
  getMensaje(): string {
    return "Aqui se van a consultar datos";
  }
@Post()
//despues de los dos puntos
//va el tipo de dato de retorno
//lo que va devolver la funcion
//con el return
crear(): string {
  return "Aqui se van a registrar datos datos";
}
@Put()
actualizar(): string {
  return "Aqui se van a actualizar datos";
}
@Patch()
modificar(): string {
  return "Aqui se van a modificar datos"; 
}
@Delete()
borrar(): string {
  return "Aqui se van a borrar datos";
}

}


