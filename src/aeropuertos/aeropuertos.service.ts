import { Injectable } from '@nestjs/common';
import { Aeropuerto } from './models/aeropuerto';
import { AeropuertoDto } from './dto/aeropuerto.dto';

@Injectable()
export class AeropuertosService {
        private aeropuertos: Aeropuerto[] = [];
    private idContador: number = 1;

    createAeropuerto(nuevoAeropuerto: AeropuertoDto): Aeropuerto {
        // Crear aeropuerto
        const aeropuerto: Aeropuerto = {
            /*
            id: number;
            nombre: string;
            especialidad: string;
            correo: string;
            telefono: string;
            */
            id: this.idContador,
            nombre: nuevoAeropuerto.nombre,
            ciudad: nuevoAeropuerto.ciudad,
            pais: nuevoAeropuerto.pais,
            codigo: nuevoAeropuerto.codigo
        }

        //Agregar al final de un array
        this.aeropuertos.push(aeropuerto)

        this.idContador++;

        return aeropuerto;
    }

    getAllAeropuertos(): Aeropuerto[] {
        return this.aeropuertos;
    }

    getAeropuertoById(id: number): Aeropuerto {
        // const found = array1.find((element) => element > 10); 
        return this.aeropuertos.find((aeropuerto) => aeropuerto.id == id)!;
    }

    updateAeropuerto(id: number, aeropuerto: AeropuertoDto): Aeropuerto {
        const aeropuertoUpdate = this.getAeropuertoById(id);
        if (aeropuertoUpdate) {
            aeropuertoUpdate.nombre = aeropuerto.nombre,
            aeropuertoUpdate.ciudad = aeropuerto.ciudad,
            aeropuertoUpdate.pais = aeropuerto.pais,
            aeropuertoUpdate.codigo = aeropuerto.codigo
        }
        return aeropuertoUpdate;
    }

    deleteAeropuerto(id: number): void {
        this.aeropuertos = this.aeropuertos.filter((producto) => producto.id != id); 
    }
}
