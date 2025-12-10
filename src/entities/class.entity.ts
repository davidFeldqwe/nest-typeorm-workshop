import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { BaseEntity } from '../common/base.entity';
import { School } from './school.entity';
import { Student } from './student.entity';

/**
 * Class Entity
 * 
 * This entity represents a class/grade in a school.
 */
@Entity('classes')
export class Class extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 10 })
  grade: string;

  @Column({ type: 'int', default: 30 })
  maxStudents: number;

  @Column({ name: 'school_id' })
  schoolId: number;

  @ManyToOne(() => School, (school) => school.classes)
  @JoinColumn({ name: 'school_id' })
  school: School;

  @OneToMany(() => Student, (student) => student.class)
  students: Student[];
}

