import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToOne,
} from 'typeorm';
import { Student } from 'src/student/entities/student.entity';
import { Role } from 'src/role/entities/role.entity';
import { User } from 'src/user/entities/user.entity';

@Entity('parents')
export class Parent {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50 })
  first_name: string;

  @Column({ length: 50 })
  last_name: string;

  @Column({ unique: true, length: 100 })
  email: string;

  @Column({ length: 15, nullable: true })
  phone_number?: string;

  @Column({ length: 255, nullable: true })
  address?: string;

  @Column({ length: 255, nullable: true })
  profile_image?: string;

  @Column({ type: 'enum', enum: ['Male', 'Female', 'Other'], nullable: true })
  gender?: 'Male' | 'Female' | 'Other';

  @Column({ default: false })
  is_deleted: boolean;

  @OneToMany(() => Student, (student) => student.parent)
  students: Student[];

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;
  @OneToOne(() => User, (user) => user.student) // The reverse relation
  user: User;
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updated_at: Date;
  @ManyToOne(() => Role, (role) => role.parents)
  role: Role;
}
