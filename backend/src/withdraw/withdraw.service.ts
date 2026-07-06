import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Withdraw } from './entities/withdraw.entity';
import { CreateWithdrawDto } from './dto/create-withdraw.dto';
import { UserEntity } from '../user/user.entity/user.entity';

@Injectable()
export class WithdrawService {
  constructor(
    @InjectRepository(Withdraw)
    private withdrawRepo: Repository<Withdraw>,

    @InjectRepository(UserEntity)
    private userRepo: Repository<UserEntity>,
  ) {}

  async requestWithdraw(
    dto: CreateWithdrawDto,
    userId: number,
  ) {
    const user = await this.userRepo.findOne({
      where: { id: userId },
    });

    console.log('==============================');
    console.log('USER FROM DATABASE = ', user);
    console.log('USER ID = ', userId);
    console.log('REQUEST AMOUNT = ', dto.amount);
    console.log('WALLET BALANCE = ', user?.walletBalance);
    console.log('==============================');

    if (!user) {
      throw new BadRequestException('User Not Found');
    }

    if (Number(user.walletBalance) < Number(dto.amount)) {
      throw new BadRequestException('Insufficient Wallet Balance');
    }

    const withdraw = this.withdrawRepo.create({
      userId,
      amount: dto.amount,
      paymentMethod: dto.paymentMethod,
      accountNumber: dto.accountNumber,
      status: 'Pending',
    });

    await this.withdrawRepo.save(withdraw);

    return {
      success: true,
      message: 'Withdraw Request Submitted Successfully',
      data: withdraw,
    };
  }

  async history(userId: number) {
    return this.withdrawRepo.find({
      where: { userId },
      order: {
        createdAt: 'DESC',
      },
    });
  }
}