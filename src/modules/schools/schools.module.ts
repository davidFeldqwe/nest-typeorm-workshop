import { Module } from '@nestjs/common';
// TODO: Import TypeOrmModule from '@nestjs/typeorm'
import { SchoolsController } from './schools.controller';
import { SchoolsService } from './schools.service';
import { School } from '../../entities/school.entity';

/**
 * Schools Module
 * 
 * TODO: Uncomment TypeOrmModule.forFeature once you've added TypeORM decorators
 */
@Module({
  imports: [
    // TODO: Uncomment this once you've added TypeORM decorators to the School entity
    // TypeOrmModule.forFeature([School]),
  ],
  controllers: [SchoolsController],
  providers: [SchoolsService],
  exports: [SchoolsService],
})
export class SchoolsModule {}

