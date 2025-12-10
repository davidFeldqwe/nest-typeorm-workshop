import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Request } from 'express';
import { Manager } from '../entities/manager.entity';

/**
 * Auth Guard
 * 
 * Guards determine whether a request should be handled by the route handler.
 * 
 * This guard:
 * 1. Checks for the 'x-manager-id' header in the request
 * 2. Validates that the manager exists in the database
 * 3. Attaches the manager ID to the request object as req.managerId
 * 4. Throws UnauthorizedException if header is missing or manager doesn't exist
 */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    @InjectRepository(Manager)
    private readonly managerRepository: Repository<Manager>,
  ) {}

  /**
   * This method is called by NestJS to determine if the route should be accessible.
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const managerId = request.headers['x-manager-id'] as string;

    if (!managerId) {
      throw new UnauthorizedException('x-manager-id header is required');
    }

    const manager = await this.managerRepository.findOne({
      where: { id: parseInt(managerId, 10) },
    });

    if (!manager) {
      throw new UnauthorizedException('Manager not found');
    }

    // Attach manager ID to request object
    (request as any).managerId = parseInt(managerId, 10);
    return true;
  }
}

