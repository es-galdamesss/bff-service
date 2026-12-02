import { Controller, Get } from '@nestjs/common';
import dayjs from 'dayjs';

import { SismoClientDto } from './dto/sismo-client.dto.js';
import { SismosMapper } from './mapper/sismos.mapper.js';
import { SismosService } from './sismos.service.js';

export interface SismosResponse {
  data: SismoClientDto[];
  fallback: boolean;
}

@Controller('api/sismos')
export class SismosController {
  constructor(private readonly sismosService: SismosService) {}

  @Get()
  async getSismos(): Promise<SismosResponse> {
    const resultado = await this.sismosService.getSismos();
    const mapper = new SismosMapper();
    const data = [...resultado.data]
      .sort((a, b) => {
        const fechaA = a.Fecha ? dayjs(a.Fecha.replace(' ', 'T')) : null;
        const fechaB = b.Fecha ? dayjs(b.Fecha.replace(' ', 'T')) : null;

        if (!fechaA || !fechaA.isValid()) {
          return 1;
        }

        if (!fechaB || !fechaB.isValid()) {
          return -1;
        }

        return fechaB.valueOf() - fechaA.valueOf();
      })
      .map((sismo) => mapper.toSismo(sismo));

    return { data, fallback: resultado.fallback };
  }
}
