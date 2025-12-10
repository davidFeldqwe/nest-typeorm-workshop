import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Request,
  ParseIntPipe,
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
    return this.classesService.findAll();
  }

  /**
   * GET /classes/:id
   * Get a single class by ID
   */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.classesService.findOne(id);
  }

  /**
   * POST /classes
   * Create a new class (within manager's school)
   */
  @Post()
  create(@Body() createClassDto: CreateClassDto, @Request() req: any) {
    return this.classesService.create(createClassDto, req.managerId);
  }

  /**
   * POST /classes/:id/move
   * Move class to another school
   */
  @Post(':id/move')
  moveClass(
    @Param('id', ParseIntPipe) classId: number,
    @Body() body: { newSchoolId: number },
    @Request() req: any,
  ) {
    return this.classesService.moveClass(classId, body.newSchoolId, req.managerId);
  }
}

