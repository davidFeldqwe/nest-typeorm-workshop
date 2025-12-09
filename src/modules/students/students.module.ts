import { Module } from '@nestjs/common';
// TODO: Import TypeOrmModule from '@nestjs/typeorm'
import { StudentsController } from './students.controller';
import { StudentsService } from './students.service';
import { Student } from '../../entities/student.entity';

/**
 * Students Module
 * 
 * TODO: Uncomment TypeOrmModule.forFeature once you've added TypeORM decorators
 */
@Module({
  imports: [
    // TODO: Uncomment this once you've added TypeORM decorators to the Student entity
    // TypeOrmModule.forFeature([Student]),
  ],
  controllers: [StudentsController],
  providers: [StudentsService],
  exports: [StudentsService],
})
export class StudentsModule {}

