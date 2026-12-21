import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { PengeluaranService } from './pengeluaran.service.js';
import { CreatePengeluaranDto } from './dto/create-pengeluaran.dto.js';
import { UpdatePengeluaranDto } from './dto/update-pengeluaran.dto.js';
import { AuthGuard } from '../auth/auth.guard.js';

@UseGuards(AuthGuard)
@Controller('pengeluaran')
export class PengeluaranController {
  constructor(private readonly pengeluaranService: PengeluaranService) {}

  @Post()
  create(@Body() createPengeluaranDto: CreatePengeluaranDto) {
    return this.pengeluaranService.create(createPengeluaranDto);
  }

  @Get()
  findAll() {
    return this.pengeluaranService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pengeluaranService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePengeluaranDto: UpdatePengeluaranDto,
  ) {
    return this.pengeluaranService.update(+id, updatePengeluaranDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.pengeluaranService.remove(+id);
  }
}