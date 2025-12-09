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
@UseGuards(AuthGuard)
export class ManagersController {
  constructor(private readonly managersService: ManagersService) {}

  /**
   * GET /managers
   * Retrieve all managers from the database
   */
  @Get()
  findAll(@Request() req: any) {
    // TODO: Call managersService.findAll() and return the result
    // Hint: The service method returns Promise<Manager[]>
    // Hint: NestJS automatically handles Promise returns
    return { message: 'TODO: Implement GET /managers endpoint' };
  }

  /**
   * POST /managers
   * Create a new manager
   */
  @Post()
  create(@Body() createManagerDto: CreateManagerDto) {
    // TODO: Call managersService.create() with the DTO and return the result
    // Hint: The service method returns Promise<Manager>
    return { message: 'TODO: Implement POST /managers endpoint' };
  }
}

