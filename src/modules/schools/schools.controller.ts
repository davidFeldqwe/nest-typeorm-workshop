import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  ParseIntPipe,
} from '@nestjs/common';
import { SchoolsService } from './schools.service';
import { CreateSchoolDto } from './dto/create-school.dto';
import { AuthGuard } from '../../common/auth.guard';

/**
 * Schools Controller
 * 
 * Controllers handle incoming HTTP requests and return responses.
 */
@Controller('schools')
@UseGuards(AuthGuard)
export class SchoolsController {
  constructor(private readonly schoolsService: SchoolsService) {}

  /**
   * GET /schools
   * Retrieve all schools from the database with manager name
   */
  @Get()
  findAll(@Request() req: any) {
    return this.schoolsService.findAll();
  }

  /**
   * GET /schools/:id
   * Get a single school by ID
   */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.schoolsService.findOne(id);
  }

  /**
   * GET /schools/:id/summary
   * Get school summary with statistics
   */
  @Get(':id/summary')
  getSummary(@Param('id', ParseIntPipe) id: number) {
    return this.schoolsService.getSummary(id);
  }

  /**
   * POST /schools
   * Create a new school (logged manager only)
   */
  @Post()
  create(@Body() createSchoolDto: CreateSchoolDto, @Request() req: any) {
    return this.schoolsService.create(createSchoolDto, req.managerId);
  }

  /**
   * PATCH /schools/:id
   * Update a school
   */
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: Partial<CreateSchoolDto>,
    @Request() req: any,
  ) {
    return this.schoolsService.update(id, updateDto, req.managerId);
  }

  /**
   * DELETE /schools/:id
   * Delete a school (cascade)
   */
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    await this.schoolsService.remove(id, req.managerId);
    return { message: 'School deleted successfully' };
  }
}

