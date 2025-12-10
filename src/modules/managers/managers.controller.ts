import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ManagersService } from './managers.service';
import { CreateManagerDto } from './dto/create-manager.dto';
import { AuthGuard } from '../../common/auth.guard';

/**
 * Managers Controller
 * 
 * Controllers handle incoming HTTP requests and return responses.
 * 
 * TODO: Implement all endpoints to call the corresponding service methods
 */
@Controller('managers')
export class ManagersController {
  constructor(private readonly managersService: ManagersService) {}

  /**
   * GET /managers
   * Retrieve all managers from the database
   */
  @Get()
  @UseGuards(AuthGuard)
  findAll(@Request() req: any) {
    return this.managersService.findAll();
  }

  /**
   * POST /managers
   * Create a new manager (no auth required)
   */
  @Post()
  create(@Body() createManagerDto: CreateManagerDto) {
    return this.managersService.create(createManagerDto);
  }

  /**
   * POST /managers/login
   * Login - returns managerId (no auth required)
   */
  @Post('login')
  async login(@Body() body: { email: string }) {
    const result = await this.managersService.login(body.email);
    if (!result) {
      return { error: 'Manager not found' };
    }
    return result;
  }
}

