import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

import { DepositEntity } from '../deposit/entities/deposit.entity/deposit.entity';
import { WalletEntity } from '../wallet/entities/wallet.entity/wallet.entity';
import { UserEntity } from '../user/user.entity/user.entity';
import { TransactionEntity } from '../transaction/entities/transaction.entity/transaction.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      DepositEntity,
      WalletEntity,
      UserEntity,
      TransactionEntity,
    ]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}