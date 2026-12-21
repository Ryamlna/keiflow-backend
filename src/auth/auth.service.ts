import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const sudahAda = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (sudahAda) {
      throw new ConflictException('Email sudah terdaftar');
    }
    const passwordHash = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: { nama: dto.nama, email: dto.email, password: passwordHash },
    });

    return { id: user.id, nama: user.nama, email: user.email };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    const passwordCocok = user
      ? await bcrypt.compare(dto.password, user.password)
      : false;
    if (!user || !passwordCocok) {
      throw new UnauthorizedException('Email atau password salah');
    }

    const payload = { sub: user.id, email: user.email };
    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken,
      user: { id: user.id, nama: user.nama, email: user.email },
    };
  }
}