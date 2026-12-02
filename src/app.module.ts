import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { SismosModule } from './modules/sismos/sismos.module.js';

@Module({
  imports: [SismosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
