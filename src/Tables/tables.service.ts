import { Injectable } from '@nestjs/common';
import type { Request } from 'express';
import { Table } from './tables.interace';
import { PrismaService } from 'src/prisma.service';
import { Fields } from 'src/Fields/fields.interace';

@Injectable()
export class TablesService {
  constructor(private prisma: PrismaService) {}

  //create Table
  async createTable(req: Request): Promise<Table> {
    const { name, user_id } = req.body as Table;
    if (!name || !user_id) {
      throw new Error('Missing required fields');
    }
    try {
      const newTable = await this.prisma.tables.create({
        data: {
          name,
          user_id,
        },
      });
      return newTable;
    } catch (error: unknown) {
      throw new Error(error instanceof Error ? error.message : String(error));
    }
  }

  //get all tables with its fields
  async getAllTables(req: Request): Promise<Table[] | Fields[]> {
    const { user_id } = req.body as { user_id: string };
    if (!user_id) {
      throw new Error('Missing user_id query parameter');
    }
    try {
      const tables = await this.prisma.tables.findMany({
        where: { user_id: Number(user_id) },
        include: { fields: true },
      });
      return tables;
    } catch (error: unknown) {
      throw new Error(error instanceof Error ? error.message : String(error));
    }
  }
}
