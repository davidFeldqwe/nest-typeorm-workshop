import { CreateDateColumn, UpdateDateColumn } from 'typeorm';

/**
 * Base Entity
 * 
 * This abstract class provides common fields that all entities should have:
 * - createdAt: Timestamp when the record was created
 * - updatedAt: Timestamp when the record was last updated
 * 
 * All entity classes should extend this base class to inherit these fields.
 */
export abstract class BaseEntity {
  /**
   * Timestamp when the record was created
   */
  @CreateDateColumn()
  createdAt: Date;

  /**
   * Timestamp when the record was last updated
   */
  @UpdateDateColumn()
  updatedAt: Date;
}

