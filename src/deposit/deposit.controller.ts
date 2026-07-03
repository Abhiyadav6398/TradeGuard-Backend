import {
  Body,
  Controller,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { DepositService } from './deposit.service';
import { JwtGuard } from '../auth/jwt/jwt.guard';
import { CreateDepositDto } from './dto/create-deposit.dto/create-deposit.dto';

@Controller('deposit')
export class DepositController {
  constructor(
    private readonly depositService: DepositService,
  ) {}

  @Post('request')
  @UseGuards(JwtGuard)
  async createDeposit(
    @Req() req,
    @Body() body: CreateDepositDto,
  ) {
    return await this.depositService.createDeposit(
      req.user,
      body.amount,
      body.paymentMethod,
      body.transactionId,
    );
  }
}