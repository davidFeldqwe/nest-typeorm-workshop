import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentsController } from './students.controller';
import { StudentsService } from './students.service';
import { Student } from '../../entities/student.entity';
import { Class } from '../../entities/class.entity';
import { Manager } from '../../entities/manager.entity';
import { CommonModule } from '../../common/common.module';

/**
 * Students Module
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([Student, Class, Manager]),
    CommonModule,
  ],
  controllers: [StudentsController],
  providers: [StudentsService],
  exports: [StudentsService],
})
export class StudentsModule {}

