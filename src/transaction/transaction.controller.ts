import {
  Controller,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';

import { TransactionService } from './transaction.service';
import { JwtGuard } from '../auth/jwt/jwt.guard';

@Controller('transaction')
export class TransactionController {
  constructor(
    private readonly transactionService: TransactionService,
  ) {}

  @Get('history')
  @UseGuards(JwtGuard)
  async history(@Req() req) {
    return await this.transactionService.getUserTransactions(
      req.user.id,
    );
  }
}