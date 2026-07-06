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
}