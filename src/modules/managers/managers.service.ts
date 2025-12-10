import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Manager } from '../../entities/manager.entity';
import { CreateManagerDto } from './dto/create-manager.dto';

/**
 * Managers Service
 * 
 * Services in NestJS contain business logic and are responsible for data manipulation.
 */
@Injectable()
export class ManagersService {
  constructor(
    @InjectRepository(Manager)
    private readonly managerRepository: Repository<Manager>,
  ) { }

  /**
   * Find all managers
   */
  async findAll(): Promise<Manager[]> {
    return await this.managerRepository.find();
  }

  /**
   * Find a manager by ID
   */
  async findOne(id: number): Promise<Manager | null> {
    return await this.managerRepository.findOne({ where: { id } });
  }

  /**
   * Find a manager by email
   */
  async findByEmail(email: string): Promise<Manager | null> {
    return await this.managerRepository.findOne({ where: { email } });
  }

  /**
   * Create a new manager
   */
  async create(createManagerDto: CreateManagerDto): Promise<Manager> {
    const manager = this.managerRepository.create(createManagerDto);
    return await this.managerRepository.save(manager);
  }

  /**
   * Login - returns manager ID if email exists
   */
  async login(email: string): Promise<{ managerId: number } | null> {
    const manager = await this.findByEmail(email);
    if (!manager) {
      return null;
    }
    return { managerId: manager.id };
  }
}

