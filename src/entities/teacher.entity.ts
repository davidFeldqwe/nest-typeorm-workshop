import { BaseEntity } from '../common/base.entity';

/**
 * Teacher Entity
 * 
 * This entity represents a teacher in the system.
 * 
 * TODO: Add TypeORM decorators and relationships:
 */
export class Teacher extends BaseEntity {
  id: number;

  name: string;

  email: string;

  phoneNumber: string;

  subject: string;

  // TODO: Add relationship decorators
}

