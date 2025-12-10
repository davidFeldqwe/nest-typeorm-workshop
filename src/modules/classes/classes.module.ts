import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClassesController } from './classes.controller';
import { ClassesService } from './classes.service';
import { Class } from '../../entities/class.entity';
import { School } from '../../entities/school.entity';
import { Manager } from '../../entities/manager.entity';
import { CommonModule } from '../../common/common.module';

/**
 * Classes Module
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([Class, School, Manager]),
    CommonModule,
  ],
  controllers: [ClassesController],
  providers: [ClassesService],
  exports: [ClassesService],
})
export class ClassesModule {}

