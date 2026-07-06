import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { JwtGuard } from '../auth/jwt/jwt.guard';

@Controller('wallet')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Get('balance')
  @UseGuards(JwtGuard)
  async getBalance(@Req() req) {
    return await this.walletService.getBalance(req.user.id);
  }
}