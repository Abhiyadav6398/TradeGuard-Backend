import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { WalletEntity } from '../../wallet/entities/wallet.entity/wallet.entity';

@Entity()
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ default: 0 })
  walletBalance: number;

  @OneToOne(() => WalletEntity, (wallet) => wallet.user)
  wallet: WalletEntity;
}