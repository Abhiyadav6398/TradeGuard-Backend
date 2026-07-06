import {
  Controller,
  Get,
  Post,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { AdminService } from './admin.service';

@Controller('admin')
export class AdminController {
  constructor(
    private readonly adminService: AdminService,
  ) {}

  // =======================
  // Deposit APIs
  // =======================

  @Get('deposits')
  async getAllDeposits() {
    return await this.adminService.getAllDeposits();
  }

  @Post('deposit/approve/:id')
  async approveDeposit(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return await this.adminService.approveDeposit(id);
  }

  // =======================
  // Withdraw APIs
  // =======================

  @Get('withdraws')
  async getAllWithdraws() {
    return await this.adminService.getAllWithdraws();
  }

  @Post('withdraw/approve/:id')
  async approveWithdraw(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return await this.adminService.approveWithdraw(id);
  }

  @Post('withdraw/reject/:id')
  async rejectWithdraw(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return await this.adminService.rejectWithdraw(id);
  }
}