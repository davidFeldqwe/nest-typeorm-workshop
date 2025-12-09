import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { SchoolsService } from './schools.service';
import { CreateSchoolDto } from './dto/create-school.dto';
import { AuthGuard } from '../../common/auth.guard';

/**
 * Schools Controller
 * 
 * Controllers handle incoming HTTP requests and return responses.
 * 
 * TODO: Implement all endpoints to call the corresponding service methods
 */
@Controller('schools')
@UseGuards(AuthGuard)
export class SchoolsController {
  constructor(private readonly schoolsService: SchoolsService) {}

  /**
   * GET /schools
   * Retrieve all schools from the database
   */
  @Get()
  findAll(@Request() req: any) {
    // TODO: Call schoolsService.findAll() and return the result
    // Hint: The service method returns Promise<School[]>
    return { message: 'TODO: Implement GET /schools endpoint' };
  }

  /**
   * POST /schools
   * Create a new school
   */
  @Post()
  create(@Body() createSchoolDto: CreateSchoolDto) {
    // TODO: Call schoolsService.create() with the DTO and return the result
    // Hint: The service method returns Promise<School>
    return { message: 'TODO: Implement POST /schools endpoint' };
  }
}

