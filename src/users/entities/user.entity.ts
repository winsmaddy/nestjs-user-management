import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  firstName?: string;

  @Column()
  lastName?: string;

  @Column()
  age?: number;

  @Column()
  gender?: string;

  @Column({ unique: true })
  email?: string;

  @Column()
  phone?: string;

  @Column()
  username?: string;

  @Column()
  birthDate?: string;

  @Column()
  image?: string;
}