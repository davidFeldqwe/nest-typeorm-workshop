import { Injectable } from '@nestjs/common';
// TODO: Import InjectRepository from '@nestjs/typeorm'
// TODO: Import Repository from 'typeorm'
import { Teacher } from '../../entities/teacher.entity';
import { CreateTeacherDto } from './dto/create-teacher.dto';

/**
 * Teachers Service
 * 
 * TODO: Uncomment repository injection once you've added TypeORM decorators to Teacher entity
 * TODO: Implement all CRUD operations using the repository
 */
@Injectable()
export class TeachersService {
  constructor(
    // TODO: Import and inject the Teacher repository
    // Hint: Use @InjectRepository(Teacher) decorator
    // Hint: Type should be Repository<Teacher>
  ) {}

  /**
   * Find all teachers
   * 
   * TODO: Use repository.find() to get all teachers from database
   * Hint: repository.find() returns Promise<Teacher[]>
   */
  async findAll(): Promise<Teacher[]> {
    // TODO: Implement this method
    throw new Error('TODO: Implement findAll() method');
  }

  /**
   * Create a new teacher
   * 
   * TODO: Use repository.create() and repository.save() to create a new teacher
   * Hint: repository.create(dto) creates an entity instance
   * Hint: repository.save(entity) saves it to the database
   */
  async create(createTeacherDto: CreateTeacherDto): Promise<Teacher> {
    // TODO: Implement this method
    throw new Error('TODO: Implement create() method');
  }
}

