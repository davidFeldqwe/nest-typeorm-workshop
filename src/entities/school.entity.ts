import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { BaseEntity } from '../common/base.entity';
import { Manager } from './manager.entity';
import { Teacher } from './teacher.entity';
import { Class } from './class.entity';

/**
 * School Entity
 * 
 * This entity represents a school in the system.
 */
@Entity('schools')
export class School extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'text' })
  address: string;

  @Column({ type: 'varchar', length: 50 })
  phoneNumber: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'manager_id' })
  managerId: number;

  @ManyToOne(() => Manager, (manager) => manager.schools)
  @JoinColumn({ name: 'manager_id' })
  manager: Manager;

  @OneToMany(() => Teacher, (teacher) => teacher.school)
  teachers: Teacher[];

  @OneToMany(() => Class, (classEntity) => classEntity.school)
  classes: Class[];
}

