import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AeropuertosModule } from './aeropuertos/aeropuertos.module';
import { AeropertosService } from './aeropertos/aeropertos.service';

@Module({
  imports: [AeropuertosModule],
  controllers: [AppController],
  providers: [AppService, AeropertosService],
})
export class AppModule {}
