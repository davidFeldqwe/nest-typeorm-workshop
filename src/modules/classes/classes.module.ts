import { Module } from '@nestjs/common';
// TODO: Import TypeOrmModule from '@nestjs/typeorm'
import { ClassesController } from './classes.controller';
import { ClassesService } from './classes.service';
import { Class } from '../../entities/class.entity';

/**
 * Classes Module
 * 
 * TODO: Uncomment TypeOrmModule.forFeature once you've added TypeORM decorators
 */
@Module({
  imports: [
    // TODO: Uncomment this once you've added TypeORM decorators to the Class entity
    // TypeOrmModule.forFeature([Class]),
  ],
  controllers: [ClassesController],
  providers: [ClassesService],
  exports: [ClassesService],
})
export class ClassesModule {}

