import { Controller, Post, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from './../../Guards/auth.guard';
import type { Request } from 'express';
import { QueryService } from './query.service';

@Controller('')
export class QueryController {
  constructor(private QueryService: QueryService) {}

  @Post()
  @UseGuards(AuthGuard)
  async saveQuery(@Req() req: Request) {
    return await this.QueryService.saveQuery(req);
  }
}
