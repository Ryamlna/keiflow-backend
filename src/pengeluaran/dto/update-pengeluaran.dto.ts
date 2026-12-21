import { PartialType } from '@nestjs/mapped-types';
import { CreatePengeluaranDto } from './create-pengeluaran.dto.js';

export class UpdatePengeluaranDto extends PartialType(CreatePengeluaranDto) {}