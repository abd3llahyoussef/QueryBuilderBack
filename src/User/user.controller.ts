import { Controller, Post, Req, Res } from '@nestjs/common';
import { UserService } from './user.service';
import type { Request, Response } from 'express';

@Controller('user')
export class userController {
  constructor(private readonly UserService: UserService) {}

  @Post('register')
  register(@Req() req: Request) {
    return this.UserService.register(req);
  }

  @Post('login')
  async login(@Req() req: Request, @Res() res: Response) {
    return this.UserService.login(req, res);
  }
}
