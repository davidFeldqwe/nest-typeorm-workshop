import { BaseEntity } from '../common/base.entity';

/**
 * Manager Entity
 * 
 * This entity represents a school manager/administrator.
 * 
 * TODO: Add TypeORM decorators to this class:
 */
export class Manager extends BaseEntity {
  id: number;

  name: string;

  email: string;

  phoneNumber: string;

  // TODO: Add relationship decorators

}

