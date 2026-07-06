import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';

import { UserEntity } from '../../../user/user.entity/user.entity';

@Entity()
export class DepositEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity)
  user: UserEntity;

  @Column({
    type: 'decimal',
    precision: 18,
    scale: 2,
  })
  amount: number;

  @Column({
    default: 'Pending',
  })
  status: string;

  @Column({
    nullable: true,
  })
  paymentMethod: string;

  @Column({
    nullable: true,
  })
  transactionId: string;

  @CreateDateColumn()
  createdAt: Date;
}