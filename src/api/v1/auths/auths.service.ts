import { Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UsersService } from '../user/users.service';

@Injectable()
export class AuthsService {
  constructor(private usersService: UsersService) {}

  validate(createAuthDto: CreateAuthDto) {
    const user = this.usersService.findOne(createAuthDto.username);
    if (user && user.password === createAuthDto.password) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }
}
