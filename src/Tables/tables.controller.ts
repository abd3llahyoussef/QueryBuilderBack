import { Controller, Post, Req, UseGuards, Get } from '@nestjs/common';
import { TablesService } from './tables.service';
import { Table } from './tables.interace';
import type { Request } from 'express';
import { AuthGuard } from 'Guards';
import { Fields } from 'src/Fields/fields.interace';

@Controller('tables')
export class TablesController {
  constructor(private tableService: TablesService) {}

  //create Table
  @Post('create')
  @UseGuards(AuthGuard)
  async createTable(@Req() req: Request): Promise<Table> {
    return this.tableService.createTable(req);
  }

  //get all tables with its fields
  @Get('getAll')
  @UseGuards(AuthGuard)
  async getAllTables(@Req() req: Request): Promise<Table[] | Fields[]> {
    return this.tableService.getAllTables(req);
  }
}
