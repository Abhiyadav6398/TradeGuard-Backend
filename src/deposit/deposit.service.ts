import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { DepositEntity } from './entities/deposit.entity/deposit.entity';
import { UserEntity } from '../user/user.entity/user.entity';

@Injectable()
export class DepositService {
  constructor(
    @InjectRepository(DepositEntity)
    private depositRepository: Repository<DepositEntity>,

    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async createDeposit(
    jwtUser: any,
    amount: number,
    paymentMethod: string,
    transactionId: string,
  ) {
    const user = await this.userRepository.findOne({
      where: {
        id: jwtUser.id,
      },
    });

    if (!user) {
      return {
        success: false,
        message: 'User not found',
      };
    }

    const deposit = this.depositRepository.create({
      user,
      amount,
      paymentMethod,
      transactionId,
      status: 'Pending',
    });

    await this.depositRepository.save(deposit);

    return {
      success: true,
      message: 'Deposit Request Submitted Successfully',
      data: deposit,
    };
  }

  async getAllDeposits() {
    return await this.depositRepository.find({
      relations: {
        user: true,
      },
      order: {
        id: 'DESC',
      },
    });
  }
}