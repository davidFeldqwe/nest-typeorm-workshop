import { BaseEntity } from '../common/base.entity';

/**
 * Class Entity
 * 
 * This entity represents a class/grade in a school.
 * 
 * TODO: Add TypeORM decorators and relationships:
 */
export class Class extends BaseEntity {
  id: number;

  name: string;

  grade: string;

  maxStudents: number;

  // TODO: Add relationship decorators
}

