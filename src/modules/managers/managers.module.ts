import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ManagersController } from './managers.controller';
import { ManagersService } from './managers.service';
import { Manager } from '../../entities/manager.entity';
import { CommonModule } from '../../common/common.module';

/**
 * Managers Module
 */
@Module({
  imports: [TypeOrmModule.forFeature([Manager]), CommonModule],
  controllers: [ManagersController],
  providers: [ManagersService],
  exports: [ManagersService],
})
export class ManagersModule {}

