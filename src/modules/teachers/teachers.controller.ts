import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { TeachersService } from './teachers.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { AuthGuard } from '../../common/auth.guard';

/**
 * Teachers Controller
 * 
 * Controllers handle incoming HTTP requests and return responses.
 * 
 * TODO: Implement all endpoints to call the corresponding service methods
 */
@Controller('teachers')
@UseGuards(AuthGuard)
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  /**
   * GET /teachers
   * Retrieve all teachers from the database
   */
  @Get()
  findAll(@Request() req: any) {
    // TODO: Call teachersService.findAll() and return the result
    // Hint: The service method returns Promise<Teacher[]>
    return { message: 'TODO: Implement GET /teachers endpoint' };
  }

  /**
   * POST /teachers
   * Create a new teacher
   */
  @Post()
  create(@Body() createTeacherDto: CreateTeacherDto) {
    // TODO: Call teachersService.create() with the DTO and return the result
    // Hint: The service method returns Promise<Teacher>
    return { message: 'TODO: Implement POST /teachers endpoint' };
  }
}

