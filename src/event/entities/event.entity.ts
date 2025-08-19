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
export class Event {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string; // Title of the event
  @Column()
  date: Date; // Title of the event

  @Column('text')
  description: string; // Description of the event

  @Column('timestamp')
  startTime: Date; // Event start time

  @Column('timestamp')
  endTime: Date; // Event end time

  @ManyToMany(() => Class, (classEntity) => classEntity.events)
  classes: Class[];

  @CreateDateColumn()
  createdAt: Date; // Automatically set when the event is created

  @UpdateDateColumn()
  updatedAt: Date; // Automatically updated whenever the event is updated
}
