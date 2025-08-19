import { Class } from 'src/class/entities/class.entity';
import { Period } from 'src/period/entities/period.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

@Entity()
export class Schedule {
  @PrimaryGeneratedColumn('uuid')
  id: string; // Use string for UUID

  @Column('uuid', { array: true, nullable: true })
  monday: string[]; // Array of Period ids for Monday

  @Column('uuid', { array: true, nullable: true })
  tuesday: string[]; // Array of Period ids for Tuesday

  @Column('uuid', { array: true, nullable: true })
  wednesday: string[]; // Array of Period ids for Wednesday

  @Column('uuid', { array: true, nullable: true })
  thursday: string[]; // Array of Period ids for Thursday

  @Column('uuid', { array: true, nullable: true })
  friday: string[]; // Array of Period ids for Friday

  @ManyToOne(() => Class, { nullable: false })
  class: Class; // Link to the class
}
