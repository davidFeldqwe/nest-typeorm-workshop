import { IsString, IsEmail, IsNotEmpty, IsInt } from 'class-validator';

/**
 * Create Teacher DTO (Data Transfer Object)
 * 
 * DTOs define the shape of data for API requests and enable validation.
 */
export class CreateTeacherDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @IsString()
  @IsNotEmpty()
  subject: string;

  @IsInt()
  @IsNotEmpty()
  schoolId: number;
}

