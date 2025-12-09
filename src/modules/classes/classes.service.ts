import { Injectable } from '@nestjs/common';
// TODO: Import InjectRepository from '@nestjs/typeorm'
// TODO: Import Repository from 'typeorm'
import { Class } from '../../entities/class.entity';
import { CreateClassDto } from './dto/create-class.dto';

/**
 * Classes Service
 * 
 * TODO: Uncomment repository injection once you've added TypeORM decorators to Class entity
 * TODO: Implement all CRUD operations using the repository
 */
@Injectable()
export class ClassesService {
  constructor(
    // TODO: Import and inject the Class repository
    // Hint: Use @InjectRepository(Class) decorator
    // Hint: Type should be Repository<Class>
  ) {}

  /**
   * Find all classes
   * 
   * TODO: Use repository.find() to get all classes from database
   * Hint: repository.find() returns Promise<Class[]>
   */
  async findAll(): Promise<Class[]> {
    // TODO: Implement this method
    throw new Error('TODO: Implement findAll() method');
  }

  /**
   * Create a new class
   * 
   * TODO: Use repository.create() and repository.save() to create a new class
   * Hint: repository.create(dto) creates an entity instance
   * Hint: repository.save(entity) saves it to the database
   */
  async create(createClassDto: CreateClassDto): Promise<Class> {
    // TODO: Implement this method
    throw new Error('TODO: Implement create() method');
  }
}

