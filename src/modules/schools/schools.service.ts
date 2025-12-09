import { Injectable } from '@nestjs/common';
// TODO: Import InjectRepository from '@nestjs/typeorm'
// TODO: Import Repository from 'typeorm'
import { School } from '../../entities/school.entity';
import { CreateSchoolDto } from './dto/create-school.dto';

/**
 * Schools Service
 * 
 * TODO: Uncomment repository injection once you've added TypeORM decorators to School entity
 * TODO: Implement all CRUD operations using the repository
 */
@Injectable()
export class SchoolsService {
  constructor(
    // TODO: Import and inject the School repository
    // Hint: Use @InjectRepository(School) decorator
    // Hint: Type should be Repository<School>
  ) {}

  /**
   * Find all schools
   * 
   * TODO: Use repository.find() to get all schools from database
   * Hint: repository.find() returns Promise<School[]>
   */
  async findAll(): Promise<School[]> {
    // TODO: Implement this method
    throw new Error('TODO: Implement findAll() method');
  }

  /**
   * Create a new school
   * 
   * TODO: Use repository.create() and repository.save() to create a new school
   * Hint: repository.create(dto) creates an entity instance
   * Hint: repository.save(entity) saves it to the database
   */
  async create(createSchoolDto: CreateSchoolDto): Promise<School> {
    // TODO: Implement this method
    throw new Error('TODO: Implement create() method');
  }
}

