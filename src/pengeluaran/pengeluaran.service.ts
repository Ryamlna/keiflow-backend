import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreatePengeluaranDto } from './dto/create-pengeluaran.dto';
import { UpdatePengeluaranDto } from './dto/update-pengeluaran.dto';
import { Pengeluaran } from './entities/pengeluaran.entity';

@Injectable()
export class PengeluaranService {
  private daftarPengeluaran: Pengeluaran[] = [];
  private nextId = 1;

  create(createPengeluaranDto: CreatePengeluaranDto) {
    // Error Scenario 1: Cek duplikat keperluan di tanggal yang sama
    const isDuplikat = this.daftarPengeluaran.some(
      (item) =>
        item.keperluan.toLowerCase() ===
          createPengeluaranDto.keperluan.toLowerCase() &&
        item.tanggal === createPengeluaranDto.tanggal,
    );

    if (isDuplikat) {
      throw new ConflictException(
        'Pengeluaran dengan keperluan dan tanggal yang sama sudah tercatat!',
      );
    }

    const dataBaru: Pengeluaran = {
      id: this.nextId++,
      ...createPengeluaranDto,
      isPenting: createPengeluaranDto.isPenting ?? false,
    };

    this.daftarPengeluaran.push(dataBaru);
    return dataBaru;
  }

  findAll() {
    return this.daftarPengeluaran;
  }

  findOne(id: number) {
    const data = this.daftarPengeluaran.find((item) => item.id === id);
    // Error Scenario 2: Data tidak ditemukan
    if (!data) {
      throw new NotFoundException(
        `Data pengeluaran dengan ID ${id} tidak ditemukan`,
      );
    }
    return data;
  }

  update(id: number, updatePengeluaranDto: UpdatePengeluaranDto) {
    const index = this.daftarPengeluaran.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(
        `Data pengeluaran dengan ID ${id} tidak ditemukan`,
      );
    }

    this.daftarPengeluaran[index] = {
      ...this.daftarPengeluaran[index],
      ...updatePengeluaranDto,
    };

    return this.daftarPengeluaran[index];
  }

  remove(id: number) {
    const index = this.daftarPengeluaran.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(
        `Data pengeluaran dengan ID ${id} tidak ditemukan`,
      );
    }

    const terhapus = this.daftarPengeluaran.splice(index, 1);
    return {
      message: `Data pengeluaran ID ${id} berhasil dihapus`,
      data: terhapus[0],
    };
  }
}