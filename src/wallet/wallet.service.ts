import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { WalletEntity } from './entities/wallet.entity/wallet.entity';
import { UserEntity } from '../user/user.entity/user.entity';

@Injectable()
export class WalletService {
  constructor(
    @InjectRepository(WalletEntity)
    private walletRepository: Repository<WalletEntity>,
  ) {}

  async createWallet(user: UserEntity) {
    const wallet = this.walletRepository.create({
      user,
      balance: 0,
    });

    return await this.walletRepository.save(wallet);
  }

  async getWallet(user: UserEntity) {
    return await this.walletRepository.findOne({
      where: {
        user: {
          id: user.id,
        },
      },
      relations: {
        user: true,
      },
    });
  }

  async getBalance(userId: number) {
    const wallet = await this.walletRepository.findOne({
      where: {
        user: {
          id: userId,
        },
      },
      relations: {
        user: true,
      },
    });

    if (!wallet) {
      return {
        success: false,
        message: 'Wallet not found',
      };
    }

    return {
      success: true,
      balance: Number(wallet.balance),
    };
  }
}