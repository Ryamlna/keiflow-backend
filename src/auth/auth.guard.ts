import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context
      .switchToHttp()
      .getRequest<Request & { user?: object }>();

    const [tipe, token] = request.headers.authorization?.split(' ') ?? [];
    if (tipe !== 'Bearer' || !token) {
      throw new UnauthorizedException('Token tidak ditemukan');
    }

    try {
      request.user = await this.jwtService.verifyAsync(token);
    } catch {
      throw new UnauthorizedException('Token tidak valid atau sudah kadaluarsa');
    }
    return true;
  }
}