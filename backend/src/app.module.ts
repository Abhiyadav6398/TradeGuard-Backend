import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { WalletModule } from './wallet/wallet.module';
import { TransactionModule } from './transaction/transaction.module';
import { DepositModule } from './deposit/deposit.module';
import { AdminModule } from './admin/admin.module';
import { WithdrawModule } from './withdraw/withdraw.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'TradeGuard@123',
      database: 'tradeguard',
      autoLoadEntities: true,
      synchronize: true,
    }),

    AuthModule,
    UserModule,
    WalletModule,
    TransactionModule,
    DepositModule,
    AdminModule,
    WithdrawModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}