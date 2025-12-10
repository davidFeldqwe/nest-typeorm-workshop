import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Class } from '../../entities/class.entity';
import { School } from '../../entities/school.entity';
import { CreateClassDto } from './dto/create-class.dto';

/**
 * Classes Service
 */
@Injectable()
export class ClassesService {
  constructor(
    @InjectRepository(Class)
    private readonly classRepository: Repository<Class>,
    @InjectRepository(School)
    private readonly schoolRepository: Repository<School>,
    private readonly dataSource: DataSource,
  ) {}

  /**
   * Find all classes
   */
  async findAll(): Promise<Class[]> {
    return await this.classRepository.find({
      relations: ['school'],
    });
  }

  /**
   * Find a class by ID
   */
  async findOne(id: number): Promise<Class> {
    const classEntity = await this.classRepository.findOne({
      where: { id },
      relations: ['school'],
    });
    if (!classEntity) {
      throw new NotFoundException(`Class with ID ${id} not found`);
    }
    return classEntity;
  }

  /**
   * Create a new class (within manager's school)
   */
  async create(createClassDto: CreateClassDto, managerId: number): Promise<Class> {
    // Verify the school belongs to the manager
    const school = await this.schoolRepository.findOne({
      where: { id: createClassDto.schoolId },
    });

    if (!school) {
      throw new NotFoundException(`School with ID ${createClassDto.schoolId} not found`);
    }

    if (school.managerId !== managerId) {
      throw new ForbiddenException('You can only create classes in your own schools');
    }

    const classEntity = this.classRepository.create({
      name: createClassDto.name,
      grade: createClassDto.grade,
      maxStudents: createClassDto.maxStudents || 30,
      schoolId: createClassDto.schoolId,
    });

    return await this.classRepository.save(classEntity);
  }

  /**
   * Move class to another school (transaction)
   */
  async moveClass(classId: number, newSchoolId: number, managerId: number): Promise<Class> {
    return await this.dataSource.transaction(async (transactionalEntityManager) => {
      const classEntity = await transactionalEntityManager.findOne(Class, {
        where: { id: classId },
        relations: ['school'],
      });

      if (!classEntity) {
        throw new NotFoundException(`Class with ID ${classId} not found`);
      }

      // Verify old school belongs to manager
      if (classEntity.school.managerId !== managerId) {
        throw new ForbiddenException('You can only move classes from your own schools');
      }

      // Verify new school belongs to manager
      const newSchool = await transactionalEntityManager.findOne(School, {
        where: { id: newSchoolId },
      });

      if (!newSchool) {
        throw new NotFoundException(`School with ID ${newSchoolId} not found`);
      }

      if (newSchool.managerId !== managerId) {
        throw new ForbiddenException('You can only move classes to your own schools');
      }

      // Update class school
      classEntity.schoolId = newSchoolId;
      return await transactionalEntityManager.save(Class, classEntity);
    });
  }
}

