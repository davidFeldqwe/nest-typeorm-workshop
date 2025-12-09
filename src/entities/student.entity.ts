import { BaseEntity } from '../common/base.entity';

/**
 * Student Entity
 * 
 * This entity represents a student in the system.
 * 
 * TODO: Add TypeORM decorators and relationships:
 */
export class Student extends BaseEntity {
  id: number;

  name: string;

  email: string;

  phoneNumber: string;

  dateOfBirth: Date;

  // TODO: Add relationship decorators
}

