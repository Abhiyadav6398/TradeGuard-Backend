import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';

import { WithdrawService } from './withdraw.service';
import { JwtGuard } from '../auth/jwt/jwt.guard';
import { CreateWithdrawDto } from './dto/create-withdraw.dto';

@Controller('withdraw')
export class WithdrawController {
  constructor(
    private readonly withdrawService: WithdrawService,
  ) {}

  @UseGuards(JwtGuard)
  @Post('request')
  requestWithdraw(
    @Body() dto: CreateWithdrawDto,
    @Req() req,
  ) {
    return this.withdrawService.requestWithdraw(
      dto,
      req.user.id,
    );
  }

  @UseGuards(JwtGuard)
  @Get('history')
  history(@Req() req) {
    return this.withdrawService.history(req.user.id);
  }
}