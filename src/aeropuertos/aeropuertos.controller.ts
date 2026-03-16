import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { Aeropuerto } from './models/aeropuerto';
import { AeropuertoDto } from './dto/aeropuerto.dto';
import { AeropuertosService } from './aeropuertos.service';

@Controller('aeropuertos')
export class AeropuertosController {
    constructor(private productoService: AeropuertosService) {
    
    }

    @Get()
    getAll(): Aeropuerto[] {
        return this.productoService.getAllAeropuertos();
    }

    @Get(':id')
    getOne(@Param('id') id: number): Aeropuerto {
        return this.productoService.getAeropuertoById(id);
    }

    @Post()
    create(@Body() nuevoAeropuerto: AeropuertoDto): Aeropuerto {
        return this.productoService.createAeropuerto(nuevoAeropuerto);
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() aeropuertoActualizado: AeropuertoDto): Aeropuerto {
        return this.productoService.updateAeropuerto(id, aeropuertoActualizado);
    }

    @Delete(':id')
    delete(@Param('id') id: number): void {
        this.productoService.deleteAeropuerto(id);
    }
}
