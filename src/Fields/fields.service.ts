import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import type { Request } from 'express';
import { Fields } from './fields.interace';
@Injectable()
export class FieldsService {
  constructor(private prisma: PrismaService) {}

  //create fields for tables
  async createFields(req: Request) {
    const { name, type, table_id } = req.body as Fields;
    if (!name || !type || !table_id) {
      throw new Error('Missing required fields');
    }
    try {
      const newField = await this.prisma.fields.create({
        data: {
          name,
          type,
          table_id,
        },
      });
      return newField;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Error creating fields');
    }
  }
}
