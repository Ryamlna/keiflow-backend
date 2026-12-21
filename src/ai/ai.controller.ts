
import {
  Body,
  Controller,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AiService } from './ai.service.js';
import { ParsePengeluaranDto } from './dto/parse-pengeluaran.dto.js';
import { AuthGuard } from '../auth/auth.guard.js';

@UseGuards(AuthGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('parse-pengeluaran')
  parsePengeluaran(@Body() dto: ParsePengeluaranDto) {
    return this.aiService.parsePengeluaran(dto.teks);
  }
}
