import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePengeluaranDto } from './dto/create-pengeluaran.dto.js';
import { UpdatePengeluaranDto } from './dto/update-pengeluaran.dto.js';

@Injectable()
export class PengeluaranService {
  constructor(private prisma: PrismaService) {}

  async create(createPengeluaranDto: CreatePengeluaranDto) {
    // Error Scenario 1: Cek duplikat keperluan di tanggal yang sama
    const duplikat = await this.prisma.pengeluaran.findFirst({
      where: {
        keperluan: { equals: createPengeluaranDto.keperluan, mode: 'insensitive' },
        tanggal: createPengeluaranDto.tanggal,
      },
    });

    if (duplikat) {
      throw new ConflictException(
        'Pengeluaran dengan keperluan dan tanggal yang sama sudah tercatat!',
      );
    }

    return this.prisma.pengeluaran.create({
      data: {
        ...createPengeluaranDto,
        isPenting: createPengeluaranDto.isPenting ?? false,
      },
    });
  }

  findAll() {
    return this.prisma.pengeluaran.findMany({ orderBy: { id: 'asc' } });
  }

  async findOne(id: number) {
    // Kalau ID bukan angka (misal "abc"), anggap tidak ditemukan
    const data = Number.isInteger(id)
      ? await this.prisma.pengeluaran.findUnique({ where: { id } })
      : null;

    // Error Scenario 2: Data tidak ditemukan
    if (!data) {
      throw new NotFoundException(
        `Data pengeluaran dengan ID ${id} tidak ditemukan`,
      );
    }
    return data;
  }

  async update(id: number, updatePengeluaranDto: UpdatePengeluaranDto) {
    await this.findOne(id); // sekalian cek datanya ada atau tidak
    return this.prisma.pengeluaran.update({
      where: { id },
      data: updatePengeluaranDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    const terhapus = await this.prisma.pengeluaran.delete({ where: { id } });
    return {
      message: `Data pengeluaran ID ${id} berhasil dihapus`,
      data: terhapus,
    };
  }
}