import { ApiProperty } from '@nestjs/swagger';
import {
  IsAlphanumeric,
  IsIn,
  IsNotEmpty,
  Length,
  Matches,
  Max,
  Min,
  MinLength,
} from 'class-validator';
import { IUser } from 'src/interfaces/iuser';

export class CreateUserDto implements Omit<IUser, 'id'> {
  @ApiProperty({
    example: 'example@gmail.com',
  })
  @IsNotEmpty({
    message: 'Email is required',
  })
  email: string;

  @ApiProperty({ example: 'a21k5mcD' })
  @MinLength(8)
  @IsNotEmpty({
    message: 'Password is required',
  })
  @ApiProperty()
  @IsAlphanumeric()
  password: string;

  @ApiProperty({
    example: 'John Doe',
  })
  @IsNotEmpty({
    message: 'Name is required',
  })
  fullName: string;

  @ApiProperty({
    example: 22,
  })
  @Min(16, { message: 'Age cannot be less than 16' })
  @Max(60, { message: 'Age cannot be more than 60' })
  @IsNotEmpty({
    message: 'Age is required',
  })
  age: number;

  @ApiProperty({
    example: '01023619301',
  })
  @Length(11, 11, { message: 'Mobile number must be 11 characters long' })
  @Matches(/^01[0-9]{9}$/, { message: 'Mobile number must start with 01' })
  @IsNotEmpty({
    message: 'Mobile number is required',
  })
  mobileNumber: string;

  @ApiProperty({
    example: 'Normal',
  })
  @IsIn(['Admin', 'Normal'], {
    message: 'Role must be either Admin or Normal',
  })
  @IsNotEmpty({ message: 'Role is required' })
  role: string;
}
export class UpdateUserDto extends CreateUserDto {}
