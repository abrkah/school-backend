import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
} from 'typeorm';
import { Class } from 'src/class/entities/class.entity';
import { User } from 'src/user/entities/user.entity';
import { v4 as uuidv4 } from 'uuid';
@Entity()
export class Announcement {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('text')
  description: string; // Description of the announcement

  @Column('date')
  date: Date; // Date of the announcement

  // Class associated with the announcement
  @ManyToOne(() => User, (user) => user.createdby, { nullable: false })
  created_by: User; // User who created the announcement

  @ManyToOne(() => User, (user) => user.updatedby, { nullable: false })
  updated_by: User;
  @CreateDateColumn()
  createdAt: Date; // Automatically set when the announcement is created
  @ManyToMany(() => Class, (classEntity) => classEntity.announcements)
  classes: Class[];
  @UpdateDateColumn()
  updatedAt: Date; // Automatically updated whenever the announcement is updated
}
