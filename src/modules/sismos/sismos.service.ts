import { Injectable } from '@nestjs/common';
import axios from 'axios';

import { SismoApiDto } from './dto/sismo-api.dto.js';

export interface SismosResult {
  data: SismoApiDto[];
  fallback: boolean;
}

@Injectable()
export class SismosService {
  private readonly url = 'https://api.gael.cloud/general/public/sismos';

  async getSismos(): Promise<SismosResult> {
    try {
      const respuesta = await axios.get<SismoApiDto[]>(this.url, {
        timeout: 5000,
      });

      if (!Array.isArray(respuesta.data)) {
        return { data: [], fallback: true };
      }

      return { data: respuesta.data, fallback: false };
    } catch {
      return { data: [], fallback: true };
    }
  }
}
