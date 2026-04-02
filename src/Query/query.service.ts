import { Injectable } from '@nestjs/common';
import { Query } from './query.interface';
import { PrismaService } from 'src/prisma.service';
import type { Request } from 'express';
@Injectable()
export class QueryService {
  constructor(private prisma: PrismaService) {}

  async saveQuery(req: Request): Promise<Query> {
    const { name, query, user_id, table_id } = req.body as Query;
    if (!query) {
      throw new Error('Query string is required');
    }
    try {
      const savedQuery: Query = await this.prisma.query.create({
        data: {
          name: name || 'Saved Query',
          query: query,
          user_id: user_id,
          table_id: table_id,
        },
      });
      return savedQuery;
    } catch (error: unknown) {
      throw new Error(error instanceof Error ? error.message : String(error));
    }
  }
}
