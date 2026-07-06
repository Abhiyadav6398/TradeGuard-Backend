import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

import { DepositEntity } from '../deposit/entities/deposit.entity/deposit.entity';
import { WalletEntity } from '../wallet/entities/wallet.entity/wallet.entity';
import { UserEntity } from '../user/user.entity/user.entity';
import { TransactionEntity } from '../transaction/entities/transaction.entity/transaction.entity';
import { Withdraw } from '../withdraw/entities/withdraw.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      DepositEntity,
      WalletEntity,
      UserEntity,
      TransactionEntity,
      Withdraw,
    ]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}