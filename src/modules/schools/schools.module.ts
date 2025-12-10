import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SchoolsController } from './schools.controller';
import { SchoolsService } from './schools.service';
import { School } from '../../entities/school.entity';
import { Manager } from '../../entities/manager.entity';
import { CommonModule } from '../../common/common.module';

/**
 * Schools Module
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([School, Manager]),
    CommonModule,
  ],
  controllers: [SchoolsController],
  providers: [SchoolsService],
  exports: [SchoolsService],
})
export class SchoolsModule {}

