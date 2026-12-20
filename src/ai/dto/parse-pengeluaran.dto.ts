import { IsString, IsNotEmpty, MaxLength, MinLength } from 'class-validator';
import { Transform } from 'class-transformer';

export class ParsePengeluaranDto {
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty({ message: 'Teks pengeluaran wajib diisi' })
  @MinLength(3, { message: 'Teks minimal 3 karakter' })
  @MaxLength(300, { message: 'Teks maksimal 300 karakter' })
  teks: string;
}
