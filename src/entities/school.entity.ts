import { BaseEntity } from '../common/base.entity';

/**
 * School Entity
 * 
 * This entity represents a school in the system.
 * 
 * TODO: Add TypeORM decorators to this class:
 */
export class School extends BaseEntity {
  id: number;

  name: string;

  address: string;

  phoneNumber: string;

  description: string;

  // TODO: Add relationship decorators

}

