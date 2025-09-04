import { IsString, MinLength } from 'class-validator';

export class CreateAuthDto {
  @IsString()
  userName: string;

  @IsString()
  @MinLength(6)
  password: string;
}
