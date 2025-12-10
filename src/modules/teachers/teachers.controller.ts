import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  ParseIntPipe,
} from '@nestjs/common';
import { TeachersService } from './teachers.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { AuthGuard } from '../../common/auth.guard';

/**
 * Teachers Controller
 * 
 * Controllers handle incoming HTTP requests and return responses.
 */
@Controller('teachers')
@UseGuards(AuthGuard)
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) { }

  /**
   * GET /teachers
   * Retrieve all teachers from the database
   * Query params: schoolId (optional), groupBySubject (optional)
   */
  @Get()
  findAll(@Query('schoolId') schoolId?: string, @Query('groupBySubject') groupBySubject?: string) {
    if (groupBySubject === 'true') {
      return this.teachersService.findBySubject();
    }
    if (schoolId) {
      return this.teachersService.findBySchool(parseInt(schoolId, 10));
    }
    return this.teachersService.findAll();
  }

  /**
   * GET /teachers/:id
   * Get a single teacher by ID
   */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.teachersService.findOne(id);
  }

  /**
   * POST /teachers
   * Create a new teacher
   */
  @Post()
  create(@Body() createTeacherDto: CreateTeacherDto) {
    return this.teachersService.create(createTeacherDto);
  }

  /**
   * PATCH /teachers/:id
   * Update a teacher
   */
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: Partial<CreateTeacherDto>,
  ) {
    return this.teachersService.update(id, updateDto);
  }

  /**
   * DELETE /teachers/:id
   * Delete a teacher
   */
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.teachersService.remove(id);
    return { message: 'Teacher deleted successfully' };
  }
}

