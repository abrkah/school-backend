import { Class } from 'src/class/entities/class.entity';
import { User } from 'src/user/entities/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
@Entity()
export class Period {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  @Column()
  startTime: string; // Start time of the period (e.g., "09:00 AM")

  @Column()
  endTime: string; // End time of the period (e.g., "10:00 AM")

  @ManyToOne(() => Class, { nullable: false })
  class: Class; // The class for this period

  @ManyToOne(() => User, { nullable: false })
  student: User; // The student attending this period

  @ManyToOne(() => User, { nullable: false })
  teacher: User; // The teacher teaching this period
}
