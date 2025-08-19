import { User } from 'src/user/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
@Entity()
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  content: string; // The actual message content

  @ManyToOne(() => User, { nullable: false })
  sender: User; // The sender (User)

  @ManyToOne(() => User, { nullable: false })
  recipient: User;

  @CreateDateColumn()
  sentAt: Date; // Timestamp when the message was sent

  @UpdateDateColumn()
  updatedAt: Date; // Timestamp when the message was last updated
}
