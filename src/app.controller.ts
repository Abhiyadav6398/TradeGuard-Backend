import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {

  @Get()
  getHome() {
    return {
      project: "TradeGuard",
      version: "1.0.0",
      status: "Running",
      developer: "Abhishek Yadav",
      message: "Welcome to TradeGuard API 🚀"
    };
  }

}