
import {
  Body,
  Controller,
  Post,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { AiService } from './ai.service';
import { ParsePengeluaranDto } from './dto/parse-pengeluaran.dto';
import { AuthGuard } from '../auth/auth.guard';

@UseGuards(AuthGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('parse-pengeluaran')
  parsePengeluaran(@Body() dto: ParsePengeluaranDto) {
    return this.aiService.parsePengeluaran(dto.teks);
  }
}
