import { IsString, IsInt, IsNotEmpty, Min, IsOptional } from 'class-validator';

/**
 * Create Class DTO (Data Transfer Object)
 * 
 * DTOs define the shape of data for API requests and enable validation.
 */
export class CreateClassDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  grade: string;

  @IsInt()
  @Min(1)
  @IsOptional()
  maxStudents?: number;

  @IsInt()
  @IsNotEmpty()
  schoolId: number;
}

