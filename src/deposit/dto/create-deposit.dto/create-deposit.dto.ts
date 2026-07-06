import { IsNumber, IsString } from 'class-validator';

export class CreateDepositDto {
  @IsNumber()
  amount: number;

  @IsString()
  paymentMethod: string;

  @IsString()
  transactionId: string;
}