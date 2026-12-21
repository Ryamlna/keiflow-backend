import { Module } from '@nestjs/common';
import { PengeluaranService } from './pengeluaran.service.js';
import { PengeluaranController } from './pengeluaran.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [PengeluaranController],
  providers: [PengeluaranService],
})
export class PengeluaranModule {}