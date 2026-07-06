import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { UserEntity } from '../user/user.entity/user.entity';
import { WalletService } from '../wallet/wallet.service';

import { RegisterDto } from './dto/register.dto/register.dto';
import { LoginDto } from './dto/login.dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,

    private jwtService: JwtService,

    private walletService: WalletService,
  ) {}

  async register(registerDto: RegisterDto) {
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    const user = this.userRepository.create({
      name: registerDto.name,
      email: registerDto.email,
      password: hashedPassword,
      walletBalance: 0,
    });

    const savedUser = await this.userRepository.save(user);

    await this.walletService.createWallet(savedUser);

    return {
      success: true,
      message: 'User Registered Successfully',
      data: {
        id: savedUser.id,
        name: savedUser.name,
        email: savedUser.email,
        walletBalance: savedUser.walletBalance,
      },
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.userRepository.findOne({
      where: {
        email: loginDto.email,
      },
    });

    if (!user) {
      throw new UnauthorizedException(
        'Invalid Email or Password',
      );
    }

    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException(
        'Invalid Email or Password',
      );
    }

    const token = this.jwtService.sign({
      id: user.id,
      email: user.email,
      role: 'user',
    });

    return {
      success: true,
      message: 'Login Successful',
      token,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        walletBalance: user.walletBalance,
      },
    };
  }

  async adminLogin(loginDto: LoginDto) {
    const ADMIN_EMAIL = 'admin@tradeguard.com';
    const ADMIN_PASSWORD = 'TradeGuard@123';

    if (
      loginDto.email !== ADMIN_EMAIL ||
      loginDto.password !== ADMIN_PASSWORD
    ) {
      throw new UnauthorizedException(
        'Invalid Admin Credentials',
      );
    }

    const token = this.jwtService.sign({
      email: ADMIN_EMAIL,
      role: 'admin',
    });

    return {
      success: true,
      message: 'Admin Login Successful',
      token,
    };
  }
}