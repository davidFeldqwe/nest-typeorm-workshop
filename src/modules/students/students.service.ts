import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository, Like } from 'typeorm';
import { Student } from '../../entities/student.entity';
import { Class } from '../../entities/class.entity';
import { CreateStudentDto } from './dto/create-student.dto';

/**
 * Students Service
 */
@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
    @InjectRepository(Class)
    private readonly classRepository: Repository<Class>,
    private readonly dataSource: DataSource,
  ) {}

  /**
   * Find all students
   */
  async findAll(): Promise<Student[]> {
    return await this.studentRepository.find({
      relations: ['class', 'school'],
    });
  }

  /**
   * Find a student by ID
   */
  async findOne(id: number): Promise<Student> {
    const student = await this.studentRepository.findOne({
      where: { id },
      relations: ['class', 'school'],
    });
    if (!student) {
      throw new NotFoundException(`Student with ID ${id} not found`);
    }
    return student;
  }

  /**
   * Get students by school
   */
  async findBySchool(schoolId: number): Promise<Student[]> {
    return await this.studentRepository.find({
      where: { schoolId },
      relations: ['class', 'school'],
    });
  }

  /**
   * Get students by class
   */
  async findByClass(classId: number): Promise<Student[]> {
    return await this.studentRepository.find({
      where: { classId },
      relations: ['class', 'school'],
    });
  }

  /**
   * Search students by name (LIKE)
   */
  async searchByName(name: string): Promise<Student[]> {
    return await this.studentRepository.find({
      where: { name: Like(`%${name}%`) },
      relations: ['class', 'school'],
    });
  }

  /**
   * Create a new student (validate class belongs to school)
   */
  async create(createStudentDto: CreateStudentDto): Promise<Student> {
    // Validate that the class belongs to the school
    const classEntity = await this.classRepository.findOne({
      where: { id: createStudentDto.classId },
    });

    if (!classEntity) {
      throw new NotFoundException(`Class with ID ${createStudentDto.classId} not found`);
    }

    if (classEntity.schoolId !== createStudentDto.schoolId) {
      throw new BadRequestException(
        'Class does not belong to the specified school',
      );
    }

    const student = this.studentRepository.create({
      ...createStudentDto,
      dateOfBirth: new Date(createStudentDto.dateOfBirth),
    });

    return await this.studentRepository.save(student);
  }

  /**
   * Move student between classes (transaction)
   */
  async moveStudent(
    studentId: number,
    newClassId: number,
    newSchoolId: number,
  ): Promise<Student> {
    return await this.dataSource.transaction(async (transactionalEntityManager) => {
      const student = await transactionalEntityManager.findOne(Student, {
        where: { id: studentId },
        relations: ['class'],
      });

      if (!student) {
        throw new NotFoundException(`Student with ID ${studentId} not found`);
      }

      // Validate that the new class belongs to the new school
      const newClass = await transactionalEntityManager.findOne(Class, {
        where: { id: newClassId },
      });

      if (!newClass) {
        throw new NotFoundException(`Class with ID ${newClassId} not found`);
      }

      if (newClass.schoolId !== newSchoolId) {
        throw new BadRequestException(
          'New class does not belong to the specified school',
        );
      }

      // Update student
      student.classId = newClassId;
      student.schoolId = newSchoolId;

      return await transactionalEntityManager.save(Student, student);
    });
  }

  /**
   * Delete a student
   */
  async remove(id: number): Promise<void> {
    const student = await this.findOne(id);
    await this.studentRepository.remove(student);
  }
}

