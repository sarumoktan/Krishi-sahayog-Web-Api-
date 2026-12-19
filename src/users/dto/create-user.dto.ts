
import {IsEmail,IsNotEmpty,IsOptional,IsString,MinLength,IsIn,IsUrl,} from 'class-validator';

// Request validation rules
export class CreateUserDto {

  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsOptional()
  @IsUrl()
  profilePicture?: string;

  @IsOptional()
  @IsString()
  @IsIn(['buyer', 'farmer', 'donor'])
  role?: string;
}
