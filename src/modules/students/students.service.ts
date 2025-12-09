import { Injectable } from '@nestjs/common';
// TODO: Import InjectRepository from '@nestjs/typeorm'
// TODO: Import Repository from 'typeorm'
import { Student } from '../../entities/student.entity';
import { CreateStudentDto } from './dto/create-student.dto';

/**
 * Students Service
 * 
 * TODO: Uncomment repository injection once you've added TypeORM decorators to Student entity
 * TODO: Implement all CRUD operations using the repository
 */
@Injectable()
export class StudentsService {
  constructor(
    // TODO: Import and inject the Student repository
    // Hint: Use @InjectRepository(Student) decorator
    // Hint: Type should be Repository<Student>
  ) {}

  /**
   * Find all students
   * 
   * TODO: Use repository.find() to get all students from database
   * Hint: repository.find() returns Promise<Student[]>
   */
  async findAll(): Promise<Student[]> {
    // TODO: Implement this method
    throw new Error('TODO: Implement findAll() method');
  }

  /**
   * Create a new student
   * 
   * TODO: Use repository.create() and repository.save() to create a new student
   * Hint: repository.create(dto) creates an entity instance
   * Hint: repository.save(entity) saves it to the database
   */
  async create(createStudentDto: CreateStudentDto): Promise<Student> {
    // TODO: Implement this method
    throw new Error('TODO: Implement create() method');
  }
}

