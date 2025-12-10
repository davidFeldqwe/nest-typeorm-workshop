import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

/**
 * Create School DTO (Data Transfer Object)
 * 
 * DTOs define the shape of data for API requests and enable validation.
 */
export class CreateSchoolDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @IsString()
  @IsOptional()
  description?: string;
}

