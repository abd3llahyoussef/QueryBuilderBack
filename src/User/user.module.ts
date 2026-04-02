import { Module } from '@nestjs/common';
import { userController } from './user.controller';
import { UserService } from './user.service';
import { PrismaService } from 'src/prisma.service';
import { JwtService } from '@nestjs/jwt';
@Module({
  imports: [],
  controllers: [userController],
  providers: [UserService, PrismaService, JwtService],
})
export class userModule {}
