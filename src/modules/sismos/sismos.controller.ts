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
    const data = mapper.toSismos(resultado.data);

    return { data, fallback: resultado.fallback };
  }
}
