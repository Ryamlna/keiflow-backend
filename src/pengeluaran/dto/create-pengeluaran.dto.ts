import {
  IsString,
  IsNumber,
  IsDateString,
  IsIn,
  IsBoolean,
  IsOptional,
  MinLength,
} from 'class-validator';

export class CreatePengeluaranDto {
  @IsString()
  @MinLength(3, { message: 'Keperluan minimal 3 karakter' })
  keperluan: string;

  @IsNumber({}, { message: 'Jumlah harus berupa angka' })
  jumlah: number;

  @IsDateString({}, { message: 'Format tanggal harus YYYY-MM-DD' })
  tanggal: string;

  @IsIn(['Makan', 'Transport', 'Belanja', 'Tagihan', 'Lainnya'], {
    message: 'Kategori tidak valid',
  })
  kategori: string;

  @IsBoolean()
  @IsOptional()
  isPenting?: boolean;
}