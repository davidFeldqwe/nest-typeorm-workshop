import { IsString, IsEmail, IsNotEmpty, IsDateString, IsInt } from 'class-validator';

/**
 * Create Student DTO (Data Transfer Object)
 * 
 * DTOs define the shape of data for API requests and enable validation.
 */
export class CreateStudentDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @IsDateString()
  @IsNotEmpty()
  dateOfBirth: Date;

  @IsInt()
  @IsNotEmpty()
  classId: number;

  @IsInt()
  @IsNotEmpty()
  schoolId: number;
}

