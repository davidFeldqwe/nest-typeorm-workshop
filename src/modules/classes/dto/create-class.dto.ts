/**
 * Create Class DTO (Data Transfer Object)
 * 
 * DTOs define the shape of data for API requests and enable validation.
 * 
 * TODO: Add validation decorators from 'class-validator'
 * TODO: Import IsString, IsInt, IsNotEmpty, Min decorators
 */
export class CreateClassDto {
  // TODO: Add @IsString() and @IsNotEmpty() decorators
  name: string;

  // TODO: Add @IsString() and @IsNotEmpty() decorators
  grade: string;

  // TODO: Add @IsInt() and @Min(1) decorators
  maxStudents: number;

  // TODO: Add validation for foreign keys when implementing relationships
  // schoolId: number;
  // teacherId: number;
}

