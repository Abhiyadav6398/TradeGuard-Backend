import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { WithdrawController } from './withdraw.controller';
import { WithdrawService } from './withdraw.service';

import { Withdraw } from './entities/withdraw.entity';
import { UserEntity } from '../user/user.entity/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Withdraw,
      UserEntity,
    ]),
  ],
  controllers: [WithdrawController],
  providers: [WithdrawService],
  exports: [WithdrawService],
})
export class WithdrawModule {}