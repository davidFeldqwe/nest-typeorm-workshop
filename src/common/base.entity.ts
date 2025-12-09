/**
 * Base Entity
 * 
 * This abstract class provides common fields that all entities should have:
 * - createdAt: Timestamp when the record was created
 * - updatedAt: Timestamp when the record was last updated
 * 
 * All entity classes should extend this base class to inherit these fields.
 * 
 * TODO: Add TypeORM decorators to this class:
 * - @CreateDateColumn() for createdAt
 * - @UpdateDateColumn() for updatedAt
 * - @PrimaryGeneratedColumn() if you want an auto-incrementing ID
 * 
 * Example:
 * @Entity()
 * export class MyEntity extends BaseEntity {
 *   @PrimaryGeneratedColumn()
 *   id: number;
 *   
 *   // createdAt and updatedAt are inherited from BaseEntity
 * }
 */
export abstract class BaseEntity {
  /**
   * Timestamp when the record was created
   * TODO: Add @CreateDateColumn() decorator from typeorm
   */
  createdAt: Date;

  /**
   * Timestamp when the record was last updated
   * TODO: Add @UpdateDateColumn() decorator from typeorm
   */
  updatedAt: Date;
}

