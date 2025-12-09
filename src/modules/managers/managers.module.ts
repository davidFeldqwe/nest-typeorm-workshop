import { Module } from '@nestjs/common';
// TODO: Import TypeOrmModule from '@nestjs/typeorm'
import { ManagersController } from './managers.controller';
import { ManagersService } from './managers.service';
import { Manager } from '../../entities/manager.entity';

/**
 * Managers Module
 * 
 * TODO: Uncomment TypeOrmModule.forFeature once you've added TypeORM decorators
 */
@Module({
  imports: [
    // TODO: Uncomment this once you've added TypeORM decorators to the Manager entity
    // TypeOrmModule.forFeature([Manager]),
  ],
  controllers: [ManagersController],
  providers: [ManagersService],
  exports: [ManagersService],
})
export class ManagersModule {}

