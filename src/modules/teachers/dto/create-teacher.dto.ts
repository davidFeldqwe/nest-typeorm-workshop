/**
 * Create Teacher DTO (Data Transfer Object)
 * 
 * DTOs define the shape of data for API requests and enable validation.
 * 
 * TODO: Add validation decorators from 'class-validator'
 * TODO: Import IsString, IsEmail, IsNotEmpty decorators
 */
export class CreateTeacherDto {
  // TODO: Add @IsString() and @IsNotEmpty() decorators
  name: string;

  // TODO: Add @IsEmail() and @IsNotEmpty() decorators
  email: string;

  // TODO: Add @IsString() and @IsNotEmpty() decorators
  phoneNumber: string;

  // TODO: Add @IsString() and @IsNotEmpty() decorators
  subject: string;

  // TODO: Add validation for foreign keys when implementing relationships
  // schoolId: number;
}

