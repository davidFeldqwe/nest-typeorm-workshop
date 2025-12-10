import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Import feature modules
import { ManagersModule } from './modules/managers/managers.module';
import { SchoolsModule } from './modules/schools/schools.module';
import { ClassesModule } from './modules/classes/classes.module';
import { TeachersModule } from './modules/teachers/teachers.module';
import { StudentsModule } from './modules/students/students.module';
import { CommonModule } from './common/common.module';

/**
 * App Module (Root Module)
 * 
 * This is the root module of the application. It imports:
 * - TypeOrmModule: Database connection and configuration
 * - Feature modules: All the business logic modules (managers, schools, etc.)
 * 
 * The TypeORM configuration uses autoLoadEntities: true, which automatically
 * discovers and loads all entities from the modules directory.
 */
@Module({
  imports: [
    // Configure TypeORM connection
    // autoLoadEntities: true automatically discovers entities from modules
    // synchronize: false for safety (use sync:entities script for dev)
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || 'z10mz10m',
      database: process.env.DB_DATABASE || 'school_management',

      // Automatically load entities from modules
      // This scans for files matching the pattern: **/*.entity.ts
      autoLoadEntities: true,

      // NEVER use synchronize: true in production!
      // It can cause data loss. Use migrations instead.
      synchronize: false,

      // Enable logging in development
      logging: process.env.NODE_ENV === 'development',
    }),

    // Import all feature modules
    CommonModule,
    ManagersModule,
    SchoolsModule,
    ClassesModule,
    TeachersModule,
    StudentsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
