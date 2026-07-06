import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class Withdraw {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column('decimal')
  amount: number;

  @Column()
  paymentMethod: string;

  @Column()
  accountNumber: string;

  @Column({
    default: 'Pending',
  })
  status: string;

  @CreateDateColumn()
  createdAt: Date;
}