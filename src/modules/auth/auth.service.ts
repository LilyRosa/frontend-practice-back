import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from '../user/entities/user.entity';

@Injectable()
export default class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly jwtService: JwtService,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async login(username: string, password: string) {
    const user = await this.userRepository.findOne({
      where: { username },
    });

    if (!user || !(await user.validatePassword(password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      username: user.username,
      userId: user.id,
    };

    const accessToken = this.jwtService.sign(payload);

    // 🔑 Usar 'user.id' en el logger también
    this.logger.log(`Authenticated User ${user.id}`);

    return { accessToken };
  }

  async register(username: string, password: string) {
    const existing = await this.userRepository.findOne({
      where: { username },
    });

    if (existing) {
      throw new ConflictException('El nombre de usuario ya existe');
    }

    const user = this.userRepository.create({ username, password });
    await this.userRepository.save(user);

    this.logger.log(`Registered User ${user.id}`);

    return { message: 'Usuario registrado correctamente' };
  }
}
