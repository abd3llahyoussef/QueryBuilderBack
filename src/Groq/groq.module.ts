import { Module } from '@nestjs/common';
import { GroqController } from './groq.controller';
import { GroqService } from './groq.service';
import { JwtService } from '@nestjs/jwt';

@Module({
  controllers: [GroqController],
  providers: [GroqService, JwtService],
})
export class GroqModule {}
