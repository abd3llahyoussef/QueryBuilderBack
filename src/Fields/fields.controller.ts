import { Controller, Post, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from 'Guards';
import type { Request } from 'express';
import { FieldsService } from './fields.service';

@Controller('fields')
export class FieldsController {
  constructor(private fieldsService: FieldsService) {}

  @Post('create')
  @UseGuards(AuthGuard)
  async createField(@Req() req: Request) {
    return this.fieldsService.createFields(req);
  }
}
