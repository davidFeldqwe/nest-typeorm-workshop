/**
 * Create Student DTO (Data Transfer Object)
 * 
 * DTOs define the shape of data for API requests and enable validation.
 * 
 * TODO: Add validation decorators from 'class-validator'
 * TODO: Import IsString, IsEmail, IsNotEmpty, IsDateString decorators
 */
export class CreateStudentDto {
  // TODO: Add @IsString() and @IsNotEmpty() decorators
  name: string;

  // TODO: Add @IsEmail() and @IsNotEmpty() decorators
  email: string;

  // TODO: Add @IsString() and @IsNotEmpty() decorators
  phoneNumber: string;

  // TODO: Add @IsDateString() decorator
  dateOfBirth: Date;

  // TODO: Add validation for foreign keys when implementing relationships
  // classId: number;
  // schoolId: number;
}

