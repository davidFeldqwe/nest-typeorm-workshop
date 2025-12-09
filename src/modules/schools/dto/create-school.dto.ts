/**
 * Create School DTO (Data Transfer Object)
 * 
 * DTOs define the shape of data for API requests and enable validation.
 * 
 * TODO: Add validation decorators from 'class-validator'
 * TODO: Import IsString, IsNotEmpty decorators
 */
export class CreateSchoolDto {
  // TODO: Add @IsString() and @IsNotEmpty() decorators
  name: string;

  // TODO: Add @IsString() and @IsNotEmpty() decorators
  address: string;

  // TODO: Add @IsString() and @IsNotEmpty() decorators
  phoneNumber: string;

  // TODO: Add @IsString() decorator (optional field, no @IsNotEmpty())
  description?: string;
}

