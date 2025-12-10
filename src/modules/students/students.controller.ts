import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  ParseIntPipe,
} from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { AuthGuard } from '../../common/auth.guard';

/**
 * Students Controller
 * 
 * Controllers handle incoming HTTP requests and return responses.
 */
@Controller('students')
@UseGuards(AuthGuard)
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  /**
   * GET /students
   * Retrieve all students from the database
   * Query params: schoolId, classId, search (name)
   */
  @Get()
  findAll(
    @Query('schoolId') schoolId?: string,
    @Query('classId') classId?: string,
    @Query('search') search?: string,
  ) {
    if (search) {
      return this.studentsService.searchByName(search);
    }
    if (schoolId) {
      return this.studentsService.findBySchool(parseInt(schoolId, 10));
    }
    if (classId) {
      return this.studentsService.findByClass(parseInt(classId, 10));
    }
    return this.studentsService.findAll();
  }

  /**
   * GET /students/:id
   * Get a single student by ID
   */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.findOne(id);
  }

  /**
   * POST /students
   * Create a new student (validate class belongs to school)
   */
  @Post()
  create(@Body() createStudentDto: CreateStudentDto) {
    return this.studentsService.create(createStudentDto);
  }

  /**
   * POST /students/:id/move
   * Move student between classes
   */
  @Post(':id/move')
  moveStudent(
    @Param('id', ParseIntPipe) studentId: number,
    @Body() body: { newClassId: number; newSchoolId: number },
  ) {
    return this.studentsService.moveStudent(
      studentId,
      body.newClassId,
      body.newSchoolId,
    );
  }

  /**
   * DELETE /students/:id
   * Delete a student
   */
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.studentsService.remove(id);
    return { message: 'Student deleted successfully' };
  }
}

