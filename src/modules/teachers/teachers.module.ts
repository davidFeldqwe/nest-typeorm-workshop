import { Module } from '@nestjs/common';
// TODO: Import TypeOrmModule from '@nestjs/typeorm'
import { TeachersController } from './teachers.controller';
import { TeachersService } from './teachers.service';
import { Teacher } from '../../entities/teacher.entity';

/**
 * Teachers Module
 * 
 * TODO: Uncomment TypeOrmModule.forFeature once you've added TypeORM decorators
 */
@Module({
  imports: [
    // TODO: Uncomment this once you've added TypeORM decorators to the Teacher entity
    // TypeOrmModule.forFeature([Teacher]),
  ],
  controllers: [TeachersController],
  providers: [TeachersService],
  exports: [TeachersService],
})
export class TeachersModule {}

