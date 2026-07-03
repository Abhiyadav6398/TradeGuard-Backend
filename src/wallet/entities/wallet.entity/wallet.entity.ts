import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';

import { UserEntity } from '../../../user/user.entity/user.entity';

@Entity()
export class WalletEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'decimal',
    precision: 18,
    scale: 2,
    default: 0,
  })
  balance: number;

  @OneToOne(() => UserEntity, (user) => user.wallet)
  @JoinColumn()
  user: UserEntity;
}