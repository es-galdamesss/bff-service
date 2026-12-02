import { Controller, Get } from '@nestjs/common';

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
        if (!a.Fecha) {
          return 1;
        }

        if (!b.Fecha) {
          return -1;
        }

        return b.Fecha.localeCompare(a.Fecha);
      })
      .map((sismo) => mapper.toSismo(sismo));

    return { data, fallback: resultado.fallback };
  }
}
