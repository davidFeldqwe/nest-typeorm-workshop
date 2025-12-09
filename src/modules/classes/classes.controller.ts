import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ClassesService } from './classes.service';
import { CreateClassDto } from './dto/create-class.dto';
import { AuthGuard } from '../../common/auth.guard';

/**
 * Classes Controller
 * 
 * Controllers handle incoming HTTP requests and return responses.
 * 
 * TODO: Implement all endpoints to call the corresponding service methods
 */
@Controller('classes')
@UseGuards(AuthGuard)
export class ClassesController {
  constructor(private readonly classesService: ClassesService) {}

  /**
   * GET /classes
   * Retrieve all classes from the database
   */
  @Get()
  findAll(@Request() req: any) {
    // TODO: Call classesService.findAll() and return the result
    // Hint: The service method returns Promise<Class[]>
    return { message: 'TODO: Implement GET /classes endpoint' };
  }

  /**
   * POST /classes
   * Create a new class
   */
  @Post()
  create(@Body() createClassDto: CreateClassDto) {
    // TODO: Call classesService.create() with the DTO and return the result
    // Hint: The service method returns Promise<Class>
    return { message: 'TODO: Implement POST /classes endpoint' };
  }
}

