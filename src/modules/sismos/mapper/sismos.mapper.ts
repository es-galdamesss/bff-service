import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat.js';

import { SismoApiDto } from '../dto/sismo-api.dto.js';
import { SismoClientDto } from '../dto/sismo-client.dto.js';
import type { Clasificacion } from '../dto/sismo-client.dto.js';

dayjs.extend(customParseFormat);

const FORMATOS_FECHA = [
  'YYYY-MM-DD HH:mm:ss',
  'YYYY-MM-DD HH:mm:ss.SSS',
  'YYYY-MM-DDTHH:mm:ss',
  'YYYY-MM-DD',
];

export class SismosMapper {
  public toSismos(sismosApi: SismoApiDto[]): SismoClientDto[] {
    return [...sismosApi]
      .sort((a, b) => {
        const fechaA = this.parseFecha(a?.Fecha);
        const fechaB = this.parseFecha(b?.Fecha);

        if (!fechaA && !fechaB) {
          return 0;
        }

        if (!fechaA) {
          return 1;
        }

        if (!fechaB) {
          return -1;
        }

        return fechaB.valueOf() - fechaA.valueOf();
      })
      .map((sismo) => this.toSismo(sismo));
  }

  public toSismo(sismoApi: SismoApiDto): SismoClientDto {
    const sismo = new SismoClientDto();
    const fecha = this.parseFecha(sismoApi?.Fecha);
    const magnitud = this.toNumero(sismoApi?.Magnitud);
    const profundidad = this.toNumero(sismoApi?.Profundidad);

    if (fecha) {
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

  private parseFecha(valor?: string): dayjs.Dayjs | null {
    if (typeof valor !== 'string' || valor.trim() === '') {
      return null;
    }

    const fecha = dayjs(valor.trim(), FORMATOS_FECHA, true);
    return fecha.isValid() ? fecha : null;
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
