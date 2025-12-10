import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Manager } from '../entities/manager.entity';
import { AuthGuard } from './auth.guard';

/**
 * Common Module
 * 
 * Provides shared services and guards that need access to repositories.
 */
@Module({
  imports: [TypeOrmModule.forFeature([Manager])],
  providers: [AuthGuard],
  exports: [AuthGuard, TypeOrmModule],
})
export class CommonModule {}
