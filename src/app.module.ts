import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CarsModule } from './cars/cars.module';
import { AdministradorModule } from './administrador/administrador.module';
import { ClaseModule } from './clase/clase.module';

@Module({
  imports: [CarsModule, AdministradorModule, ClaseModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
