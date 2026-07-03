import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

import { UserEntity } from '../user/user.entity/user.entity';
import { WalletModule } from '../wallet/wallet.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity]),

    JwtModule.register({
      secret: 'TradeGuardSecretKey',
      signOptions: {
        expiresIn: '7d',
      },
    }),

    WalletModule,
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}