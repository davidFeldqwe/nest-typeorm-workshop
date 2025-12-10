import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { BaseEntity } from '../common/base.entity';
import { Class } from './class.entity';
import { School } from './school.entity';

/**
 * Student Entity
 * 
 * This entity represents a student in the system.
 */
@Entity('students')
export class Student extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 50 })
  phoneNumber: string;

  @Column({ type: 'date' })
  dateOfBirth: Date;

  @Column({ name: 'class_id' })
  classId: number;

  @Column({ name: 'school_id' })
  schoolId: number;

  @ManyToOne(() => Class, (classEntity) => classEntity.students)
  @JoinColumn({ name: 'class_id' })
  class: Class;

  @ManyToOne(() => School)
  @JoinColumn({ name: 'school_id' })
  school: School;
}

