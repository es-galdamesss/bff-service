import dayjs from 'dayjs';

import { SismoApiDto } from '../dto/sismo-api.dto.js';
import { SismoClientDto } from '../dto/sismo-client.dto.js';
import type { Clasificacion } from '../dto/sismo-client.dto.js';

export class SismosMapper {
  public toSismo(sismoApi: SismoApiDto): SismoClientDto {
    const sismo = new SismoClientDto();
    const fecha = sismoApi?.Fecha
      ? dayjs(sismoApi.Fecha.replace(' ', 'T'))
      : null;
    const magnitud = this.toNumero(sismoApi?.Magnitud);
    const profundidad = this.toNumero(sismoApi?.Profundidad);

    if (fecha && fecha.isValid()) {
      sismo.fecha = fecha.format('DD-MM-YYYY');
      sismo.hora = fecha.format('HH:mm');
    } else {
      sismo.fecha = '';
      sismo.hora = '';
    }

    sismo.magnitud = magnitud;
    sismo.profundidad = profundidad;
    sismo.ubicacion = sismoApi?.RefGeografica ?? '';
    sismo.clasificacion = this.clasificar(magnitud);

    return sismo;
  }

  private toNumero(valor?: string): number | null {
    if (!valor || valor.trim() === '') {
      return null;
    }

    const numero = Number(valor);
    return Number.isFinite(numero) ? numero : null;
  }

  private clasificar(magnitud: number | null): Clasificacion | null {
    if (magnitud === null) {
      return null;
    }

    if (magnitud < 4.0) {
      return 'Leve';
    }

    if (magnitud <= 5.5) {
      return 'Moderado';
    }

    return 'Fuerte';
  }
}
