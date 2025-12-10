import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { School } from '../../entities/school.entity';
import { CreateSchoolDto } from './dto/create-school.dto';

/**
 * Schools Service
 */
@Injectable()
export class SchoolsService {
  constructor(
    @InjectRepository(School)
    private readonly schoolRepository: Repository<School>,
  ) {}

  /**
   * Find all schools with manager name
   */
  async findAll(): Promise<School[]> {
    return await this.schoolRepository.find({
      relations: ['manager'],
    });
  }

  /**
   * Find a school by ID
   */
  async findOne(id: number): Promise<School> {
    const school = await this.schoolRepository.findOne({
      where: { id },
      relations: ['manager'],
    });
    if (!school) {
      throw new NotFoundException(`School with ID ${id} not found`);
    }
    return school;
  }

  /**
   * Create a new school (logged manager only)
   */
  async create(createSchoolDto: CreateSchoolDto, managerId: number): Promise<School> {
    const school = this.schoolRepository.create({
      ...createSchoolDto,
      managerId,
    });
    return await this.schoolRepository.save(school);
  }

  /**
   * Update a school (only by its manager)
   */
  async update(id: number, updateDto: Partial<CreateSchoolDto>, managerId: number): Promise<School> {
    const school = await this.findOne(id);
    
    if (school.managerId !== managerId) {
      throw new ForbiddenException('You can only update your own schools');
    }

    Object.assign(school, updateDto);
    return await this.schoolRepository.save(school);
  }

  /**
   * Delete a school (cascade delete)
   */
  async remove(id: number, managerId: number): Promise<void> {
    const school = await this.findOne(id);
    
    if (school.managerId !== managerId) {
      throw new ForbiddenException('You can only delete your own schools');
    }

    await this.schoolRepository.remove(school);
  }

  /**
   * Get school summary with statistics
   */
  async getSummary(id: number) {
    const school = await this.schoolRepository.findOne({
      where: { id },
      relations: ['manager', 'teachers', 'classes', 'classes.students'],
    });

    if (!school) {
      throw new NotFoundException(`School with ID ${id} not found`);
    }

    const classes = school.classes.map((classEntity) => ({
      grade: classEntity.grade,
      label: classEntity.name,
      studentCount: classEntity.students?.length || 0,
    }));

    return {
      schoolName: school.name,
      manager: school.manager.name,
      totalTeachers: school.teachers?.length || 0,
      totalStudents: school.classes.reduce(
        (sum, classEntity) => sum + (classEntity.students?.length || 0),
        0,
      ),
      classes,
    };
  }
}

