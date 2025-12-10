import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../common/base.entity';
import { School } from './school.entity';

/**
 * Manager Entity
 * 
 * This entity represents a school manager/administrator.
 */
@Entity('managers')
export class Manager extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 50 })
  phoneNumber: string;

  @OneToMany(() => School, (school) => school.manager)
  schools: School[];
}

