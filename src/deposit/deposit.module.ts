import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DepositController } from './deposit.controller';
import { DepositService } from './deposit.service';

import { DepositEntity } from './entities/deposit.entity/deposit.entity';
import { UserEntity } from '../user/user.entity/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      DepositEntity,
      UserEntity,
    ]),
  ],
  controllers: [DepositController],
  providers: [DepositService],
  exports: [DepositService],
})
export class DepositModule {}