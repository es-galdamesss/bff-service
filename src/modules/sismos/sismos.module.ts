import { Module } from '@nestjs/common';

import { SismosController } from './sismos.controller.js';
import { SismosService } from './sismos.service.js';

@Module({
  controllers: [SismosController],
  providers: [SismosService],
})
export class SismosModule {}
