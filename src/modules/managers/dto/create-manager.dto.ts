import { IsString, IsEmail, IsNotEmpty } from 'class-validator';

/**
 * Create Manager DTO (Data Transfer Object)
 * 
 * DTOs define the shape of data for API requests and enable validation.
 */
export class CreateManagerDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;
}

