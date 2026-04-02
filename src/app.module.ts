import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma.service';
import { JwtService } from '@nestjs/jwt';
import { TablesModule } from './Tables/tables.module';
import { userModule } from './User/user.module';
import { FieldsModule } from './Fields/fields.module';
import { GroqModule } from './Groq/groq.module';
import { QueryModule } from './Query/query.module';
@Module({
  imports: [TablesModule, userModule, FieldsModule, GroqModule, QueryModule],
  controllers: [AppController],
  providers: [AppService, PrismaService, JwtService],
})
export class AppModule {}
