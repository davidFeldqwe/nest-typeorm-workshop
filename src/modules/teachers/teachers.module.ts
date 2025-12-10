import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TeachersController } from './teachers.controller';
import { TeachersService } from './teachers.service';
import { Teacher } from '../../entities/teacher.entity';
import { Manager } from '../../entities/manager.entity';
import { CommonModule } from '../../common/common.module';

/**
 * Teachers Module
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([Teacher, Manager]),
    CommonModule,
  ],
  controllers: [TeachersController],
  providers: [TeachersService],
  exports: [TeachersService],
})
export class TeachersModule {}

