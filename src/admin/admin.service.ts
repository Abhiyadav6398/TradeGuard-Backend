import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { DepositEntity } from '../deposit/entities/deposit.entity/deposit.entity';
import { WalletEntity } from '../wallet/entities/wallet.entity/wallet.entity';
import { TransactionEntity } from '../transaction/entities/transaction.entity/transaction.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(DepositEntity)
    private depositRepository: Repository<DepositEntity>,

    @InjectRepository(WalletEntity)
    private walletRepository: Repository<WalletEntity>,

    @InjectRepository(TransactionEntity)
    private transactionRepository: Repository<TransactionEntity>,
  ) {}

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

  async approveDeposit(id: number) {
    const deposit = await this.depositRepository.findOne({
      where: { id },
      relations: {
        user: true,
      },
    });

    if (!deposit) {
      return {
        success: false,
        message: 'Deposit Not Found',
      };
    }

    if (deposit.status === 'Approved') {
      return {
        success: false,
        message: 'Already Approved',
      };
    }

    let wallet = await this.walletRepository.findOne({
      where: {
        user: {
          id: deposit.user.id,
        },
      },
      relations: {
        user: true,
      },
    });

    if (!wallet) {
      wallet = this.walletRepository.create({
        user: deposit.user,
        balance: 0,
      });
    }

    wallet.balance =
      Number(wallet.balance) + Number(deposit.amount);

    await this.walletRepository.save(wallet);

    deposit.status = 'Approved';
    await this.depositRepository.save(deposit);

    const transaction = this.transactionRepository.create({
      user: deposit.user,
      type: 'Deposit',
      amount: Number(deposit.amount),
      status: 'Success',
      remark: 'Deposit Approved',
    });

    await this.transactionRepository.save(transaction);

    return {
      success: true,
      message: 'Deposit Approved Successfully',
      walletBalance: wallet.balance,
    };
  }
}