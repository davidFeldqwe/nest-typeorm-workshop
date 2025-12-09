import { Injectable } from '@nestjs/common';
// TODO: Import InjectRepository from '@nestjs/typeorm'
// TODO: Import Repository from 'typeorm'
import { Manager } from '../../entities/manager.entity';
import { CreateManagerDto } from './dto/create-manager.dto';

/**
 * Managers Service
 * 
 * Services in NestJS contain business logic and are responsible for data manipulation.
 * 
 * TODO: Uncomment repository injection once you've added TypeORM decorators to Manager entity
 * TODO: Implement all CRUD operations using the repository
 */
@Injectable()
export class ManagersService {
  constructor(
    // TODO: Import and inject the Manager repository
    // Hint: Use @InjectRepository(Manager) decorator
    // Hint: Type should be Repository<Manager>
  ) {}

  /**
   * Find all managers
   * 
   * TODO: Use repository.find() to get all managers from database
   * Hint: repository.find() returns Promise<Manager[]>
   */
  async findAll(): Promise<Manager[]> {
    // TODO: Implement this method
    throw new Error('TODO: Implement findAll() method');
  }

  /**
   * Create a new manager
   * 
   * TODO: Use repository.create() and repository.save() to create a new manager
   * Hint: repository.create(dto) creates an entity instance
   * Hint: repository.save(entity) saves it to the database
   */
  async create(createManagerDto: CreateManagerDto): Promise<Manager> {
    // TODO: Implement this method
    throw new Error('TODO: Implement create() method');
  }
}

