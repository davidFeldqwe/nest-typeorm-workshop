import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Teacher } from '../../entities/teacher.entity';
import { CreateTeacherDto } from './dto/create-teacher.dto';

/**
 * Teachers Service
 */
@Injectable()
export class TeachersService {
  constructor(
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
  ) { }

  /**
   * Find all teachers
   */
  async findAll(): Promise<Teacher[]> {
    return await this.teacherRepository.find({
      relations: ['school'],
    });
  }

  /**
   * Find a teacher by ID
   */
  async findOne(id: number): Promise<Teacher> {
    const teacher = await this.teacherRepository.findOne({
      where: { id },
      relations: ['school'],
    });
    if (!teacher) {
      throw new NotFoundException(`Teacher with ID ${id} not found`);
    }
    return teacher;
  }

  /**
   * Get all teachers in a school
   */
  async findBySchool(schoolId: number): Promise<Teacher[]> {
    return await this.teacherRepository.find({
      where: { schoolId },
      relations: ['school'],
    });
  }

  /**
   * Get teachers grouped by subject
   */
  async findBySubject(): Promise<Record<string, Teacher[]>> {
    const teachers = await this.teacherRepository.find({
      relations: ['school'],
    });

    return teachers.reduce((acc, teacher) => {
      if (!acc[teacher.subject]) {
        acc[teacher.subject] = [];
      }
      acc[teacher.subject].push(teacher);
      return acc;
    }, {} as Record<string, Teacher[]>);
  }

  /**
   * Create a new teacher
   */
  async create(createTeacherDto: CreateTeacherDto): Promise<Teacher> {
    const teacher = this.teacherRepository.create(createTeacherDto);
    return await this.teacherRepository.save(teacher);
  }

  /**
   * Update a teacher
   */
  async update(id: number, updateDto: Partial<CreateTeacherDto>): Promise<Teacher> {
    const teacher = await this.findOne(id);
    Object.assign(teacher, updateDto);
    return await this.teacherRepository.save(teacher);
  }

  /**
   * Delete a teacher
   */
  async remove(id: number): Promise<void> {
    const teacher = await this.findOne(id);
    await this.teacherRepository.remove(teacher);
  }
}

