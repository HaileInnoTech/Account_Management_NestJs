import { Module } from '@nestjs/common';
import { UsersModule } from './user/users.module';
import { AuthsModule } from './auths/auths.module';
@Module({
  imports: [UsersModule, AuthsModule],
})
export class V1Module {}
