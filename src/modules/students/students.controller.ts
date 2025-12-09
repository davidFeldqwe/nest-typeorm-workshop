import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { AuthGuard } from '../../common/auth.guard';

/**
 * Students Controller
 * 
 * Controllers handle incoming HTTP requests and return responses.
 * 
 * TODO: Implement all endpoints to call the corresponding service methods
 */
@Controller('students')
@UseGuards(AuthGuard)
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  /**
   * GET /students
   * Retrieve all students from the database
   */
  @Get()
  findAll(@Request() req: any) {
    // TODO: Call studentsService.findAll() and return the result
    // Hint: The service method returns Promise<Student[]>
    return { message: 'TODO: Implement GET /students endpoint' };
  }

  /**
   * POST /students
   * Create a new student
   */
  @Post()
  create(@Body() createStudentDto: CreateStudentDto) {
    // TODO: Call studentsService.create() with the DTO and return the result
    // Hint: The service method returns Promise<Student>
    return { message: 'TODO: Implement POST /students endpoint' };
  }
}

