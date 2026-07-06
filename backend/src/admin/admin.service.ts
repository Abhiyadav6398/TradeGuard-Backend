import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DepositEntity } from '../deposit/entities/deposit.entity/deposit.entity';
import { WalletEntity } from '../wallet/entities/wallet.entity/wallet.entity';
import { TransactionEntity } from '../transaction/entities/transaction.entity/transaction.entity';
import { Withdraw } from '../withdraw/entities/withdraw.entity';
import { UserEntity } from '../user/user.entity/user.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(DepositEntity)
    private depositRepository: Repository<DepositEntity>,
    @InjectRepository(WalletEntity)
    private walletRepository: Repository<WalletEntity>,
    @InjectRepository(TransactionEntity)
    private transactionRepository: Repository<TransactionEntity>,
    @InjectRepository(Withdraw)
    private withdrawRepository: Repository<Withdraw>,
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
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

  deposit.user.walletBalance =
    Number(deposit.user.walletBalance) + Number(deposit.amount);

  await this.userRepository.save(deposit.user);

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
    walletBalance: deposit.user.walletBalance,
  };
}

  async getAllWithdraws() {
    return this.withdrawRepository.find({ order: { id: 'DESC' } });
  }

  async approveWithdraw(id: number) {
    const withdraw = await this.withdrawRepository.findOne({ where: { id } });
    if (!withdraw) return { success:false, message:'Withdraw Request Not Found' };

    const user = await this.userRepository.findOne({
      where:{ id: withdraw.userId },
      relations:{ wallet:true }
    });

    if (!user) return { success:false, message:'User Not Found' };
    if (Number(user.walletBalance) < Number(withdraw.amount))
      return { success:false, message:'Insufficient Wallet Balance' };

    user.walletBalance = Number(user.walletBalance) - Number(withdraw.amount);
    await this.userRepository.save(user);

    if(user.wallet){
      user.wallet.balance = Number(user.wallet.balance) - Number(withdraw.amount);
      await this.walletRepository.save(user.wallet);
    }

    withdraw.status='Approved';
    await this.withdrawRepository.save(withdraw);

    await this.transactionRepository.save(
      this.transactionRepository.create({
        user,
        type:'Withdraw',
        amount:Number(withdraw.amount),
        status:'Success',
        remark:'Withdraw Approved'
      })
    );

    return { success:true, message:'Withdraw Approved Successfully', walletBalance:user.walletBalance };
  }

  async rejectWithdraw(id:number){
    const withdraw = await this.withdrawRepository.findOne({ where:{id}});
    if(!withdraw) return { success:false, message:'Withdraw Request Not Found'};
    withdraw.status='Rejected';
    await this.withdrawRepository.save(withdraw);
    return { success:true, message:'Withdraw Rejected Successfully'};
  }
}
